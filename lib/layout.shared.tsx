import type { BaseLayoutProps } from "fumadocs-ui/layouts/shared"

export function baseOptions(): BaseLayoutProps {
  return {
    nav: {
      title: (
        <span className="inline-flex items-center gap-2 font-[family-name:var(--font-display)] font-bold uppercase tracking-[0.16em]">
          <img
            alt=""
            aria-hidden="true"
            className="size-6 object-contain drop-shadow-[0_0_10px_color-mix(in_oklch,var(--primary)_52%,transparent)]"
            src="/gamecn/icons/gamecn-logo.png"
          />
          GameCN
        </span>
      ),
    },
    links: [
      {
        text: "Registry",
        url: "/registry.json",
      },
      {
        text: "GitHub",
        url: "https://github.com",
        external: true,
      },
    ],
  }
}
