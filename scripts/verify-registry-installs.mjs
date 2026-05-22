import { spawn } from "node:child_process"
import { createReadStream } from "node:fs"
import { mkdir, mkdtemp, readFile, rm, stat, writeFile } from "node:fs/promises"
import { createServer } from "node:http"
import { tmpdir } from "node:os"
import path from "node:path"
import { fileURLToPath } from "node:url"

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")
const registryPath = path.join(root, "registry.json")
const publicDir = path.join(root, "public")
const registry = JSON.parse(await readFile(registryPath, "utf8"))
const args = new Set(process.argv.slice(2))
const keepTemp = args.has("--keep")
const skipBuild = args.has("--skip-build")
const itemArg = process.argv.find((arg) => arg.startsWith("--items="))
const selectedNames = itemArg
  ? itemArg.replace("--items=", "").split(",").map((name) => name.trim()).filter(Boolean)
  : registry.items.map((item) => item.name)

if (!selectedNames.length) {
  throw new Error("No registry items selected.")
}

function run(command, commandArgs, options = {}) {
  return new Promise((resolve, reject) => {
    const child = spawn(command, commandArgs, {
      cwd: root,
      env: process.env,
      stdio: "inherit",
      ...options,
    })

    child.on("error", reject)
    child.on("exit", (code) => {
      if (code === 0) {
        resolve()
        return
      }

      reject(new Error(`${command} ${commandArgs.join(" ")} exited with ${code}`))
    })
  })
}

async function createStaticServer() {
  const server = createServer(async (request, response) => {
    try {
      const url = new URL(request.url ?? "/", "http://127.0.0.1")
      const normalizedPath = path.normalize(decodeURIComponent(url.pathname)).replace(/^(\.\.[/\\])+/, "")
      const filePath = path.join(publicDir, normalizedPath)
      const publicRoot = `${publicDir}${path.sep}`

      if (!filePath.startsWith(publicRoot)) {
        response.writeHead(403)
        response.end("Forbidden")
        return
      }

      const fileStat = await stat(filePath)
      if (!fileStat.isFile()) {
        response.writeHead(404)
        response.end("Not found")
        return
      }

      response.writeHead(200, {
        "content-type": filePath.endsWith(".json")
          ? "application/json"
          : "application/octet-stream",
      })
      createReadStream(filePath).pipe(response)
    } catch {
      response.writeHead(404)
      response.end("Not found")
    }
  })

  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve))
  const address = server.address()

  if (!address || typeof address === "string") {
    throw new Error("Could not allocate local registry server port.")
  }

  return {
    origin: `http://127.0.0.1:${address.port}`,
    close: () => new Promise((resolve) => server.close(resolve)),
  }
}

async function createTempApp(origin) {
  const dir = await mkdtemp(path.join(tmpdir(), "gamecn-registry-"))
  await mkdir(path.join(dir, "app"), { recursive: true })

  await writeFile(
    path.join(dir, "package.json"),
    JSON.stringify(
      {
        private: true,
        scripts: {
          typecheck: "tsc --noEmit",
        },
        dependencies: {
          "@types/react": "^19.0.0",
          "@types/react-dom": "^19.0.0",
          react: "^19.2.6",
          "react-dom": "^19.2.6",
          typescript: "^5.8.3",
        },
      },
      null,
      2,
    ),
  )

  await writeFile(
    path.join(dir, "components.json"),
    JSON.stringify(
      {
        $schema: "https://ui.shadcn.com/schema.json",
        style: "new-york",
        rsc: true,
        tsx: true,
        tailwind: {
          config: "",
          css: "app/globals.css",
          baseColor: "neutral",
          cssVariables: true,
        },
        aliases: {
          components: "@/components",
          utils: "@/lib/utils",
          ui: "@/components/ui",
          lib: "@/lib",
          hooks: "@/hooks",
        },
        registries: {
          "@gamecn": `${origin}/r/{name}.json`,
        },
      },
      null,
      2,
    ),
  )

  await writeFile(path.join(dir, "app/globals.css"), '@import "tailwindcss";\n')
  await writeFile(
    path.join(dir, "tsconfig.json"),
    JSON.stringify(
      {
        compilerOptions: {
          target: "ES2022",
          lib: ["dom", "dom.iterable", "es2022"],
          allowJs: true,
          skipLibCheck: true,
          strict: true,
          noEmit: true,
          esModuleInterop: true,
          module: "esnext",
          moduleResolution: "bundler",
          resolveJsonModule: true,
          isolatedModules: true,
          jsx: "react-jsx",
          baseUrl: ".",
          paths: {
            "@/*": ["./*"],
          },
        },
        include: ["**/*.ts", "**/*.tsx"],
        exclude: ["node_modules"],
      },
      null,
      2,
    ),
  )

  return dir
}

function expectedAssets(names) {
  const nameSet = new Set(names)
  const assets = new Set()

  for (const item of registry.items) {
    if (!nameSet.has(item.name)) continue

    for (const file of item.files ?? []) {
      if (
        file.target?.startsWith("public/gamecn/icons/") ||
        file.target?.startsWith("public/gamecn/themes/")
      ) {
        assets.add(file.target)
      }
    }
  }

  return [...assets].sort()
}

if (!skipBuild) {
  await run("npm", ["run", "registry:build"])
}

const server = await createStaticServer()
const tempApp = await createTempApp(server.origin)

try {
  console.log(`Verifying ${selectedNames.length} registry item(s) through ${server.origin}`)
  await run(
    "npx",
    [
      "shadcn@latest",
      "add",
      "--yes",
      "--overwrite",
      "--cwd",
      tempApp,
      ...selectedNames.map((name) => `@gamecn/${name}`),
    ],
    { cwd: tempApp },
  )

  await run("npx", ["tsc", "--noEmit"], { cwd: tempApp })

  for (const asset of expectedAssets(selectedNames)) {
    await stat(path.join(tempApp, asset))
  }

  console.log(`Verified registry install in ${tempApp}`)
} finally {
  await server.close()

  if (!keepTemp) {
    await rm(tempApp, { force: true, recursive: true })
  } else {
    console.log(`Kept temp app at ${tempApp}`)
  }
}
