import defaultMdxComponents from "fumadocs-ui/mdx"
import type { MDXComponents } from "mdx/types"

import {
  BlockDoc,
  ComponentDoc,
  ComponentIndex,
  InstallCommand,
} from "@/components/docs/component-doc"
import { CodeFrame, ColorTokenGrid, CommandFrame } from "@/components/docs/code-frame"
import { ThemeGallery } from "@/components/docs/theme-controls"

export function getMDXComponents(components?: MDXComponents) {
  return {
    ...defaultMdxComponents,
    ComponentDoc,
    BlockDoc,
    ComponentIndex,
    InstallCommand,
    CodeFrame,
    CommandFrame,
    ColorTokenGrid,
    ThemeGallery,
    ...components,
  } satisfies MDXComponents
}

export const useMDXComponents = getMDXComponents

declare global {
  type MDXProvidedComponents = ReturnType<typeof getMDXComponents>
}
