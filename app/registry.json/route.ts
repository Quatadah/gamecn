import registry from "@/registry.json"

export function GET() {
  return Response.json(registry, {
    headers: {
      "Cache-Control": "public, max-age=300, s-maxage=3600",
    },
  })
}
