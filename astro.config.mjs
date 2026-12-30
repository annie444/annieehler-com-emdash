import cloudflare from "@astrojs/cloudflare";
import react from "@astrojs/react";
import { d1, r2 } from "@emdash-cms/cloudflare";
import { defineConfig, fontProviders } from "astro/config";
import emdash from "emdash/astro";
import { Features } from "lightningcss";
import tailwindcss from "@tailwindcss/vite";

import icon from "astro-icon";

export default defineConfig({
    output: "server",
    adapter: cloudflare(),
    site: "https://annieehler.com",
    image: {
        layout: "constrained",
        responsiveStyles: true,
    },
    vite: {
        css: {
            // Keep light-dark() native so the footer theme switcher works in
            // production. For older browsers, Lightning CSS otherwise rewrites
            // it into variables that follow only prefers-color-scheme, which the
            // :root.light / :root.dark color-scheme rules in global.css can't
            // reach.
            lightningcss: { exclude: Features.LightDark },
        },
        plugins: [tailwindcss()],
    },
    integrations: [
        react(),
        emdash({
            database: d1({ binding: "DB", session: "auto", coalesce: true }),
            storage: r2({ binding: "MEDIA" }),
        }),
        icon({ include: { ph: ["command"] } }),
    ],
    fonts: [
        {
            provider: fontProviders.local(),
            name: "ChiKareGo2",
            cssVariable: "--font-chi-astro",
            options: {
                variants: [
                    {
                        src: ["./src/assets/fonts/ChiKareGo2.ttf"],
                        weight: 400,
                        style: "normal",
                    },
                ],
            },
            fallbacks: ["JetBrains Mono", "monospace"],
        },
        {
            provider: fontProviders.google(),
            name: "JetBrains Mono",
            cssVariable: "--font-jetbrains-astro",
            weights: ["100 800"],
            styles: ["normal", "italic"],
            fallbacks: ["monospace"],
        },
        {
            provider: fontProviders.google(),
            name: "SUSE",
            cssVariable: "--font-suse-astro",
            weights: ["100 900"],
            styles: ["normal", "italic"],
            fallbacks: ["sans-serif"],
        },
    ],
    devToolbar: { enabled: false },
});
