import type { APIRoute } from "astro";

// Replaces EmDash's list for the Pages collection, which has /home instead of
// / and leaves out /blog. EmDash still serves /sitemap.xml and the posts list.
// Built from the files in src/pages/, minus [dynamic] routes, _private files,
// error pages and the /home redirect.
const PATHS = Object.keys(import.meta.glob("./**/*.astro"))
	.filter((file) => !/\[|\/_|\/(404|500|home)\.astro$/.test(file))
	.map((file) => file.replace(/^\.|(\/index)?\.astro$/g, "") || "/");

export const GET: APIRoute = ({ site, url }) => {
	const urls = PATHS.map(
		(path) =>
			`  <url><loc>${new URL(path, site ?? url.origin).href}</loc></url>`,
	).join("\n");

	return new Response(
		`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`,
		{
			headers: {
				"Content-Type": "application/xml; charset=utf-8",
				"Cache-Control": "public, max-age=3600",
			},
		},
	);
};
