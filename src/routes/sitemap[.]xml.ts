import { createFileRoute } from "@tanstack/react-router";
import { getRouterInstance } from "@tanstack/react-start";
import {
  isSitemapRouteIncluded,
  sitemapPathForLocation,
  sitemapStaticPaths,
  sitemapXML,
  type SitemapEntry,
} from "@/lib/sitemap";
import { languages, pageKeys, slugs } from "@/lib/nour-content";

const BASE_URL = "https://www.halalservices.es";

export const Route = createFileRoute("/sitemap.xml")({
  staticData: { sitemap: false },
  server: {
    handlers: {
      GET: async () => {
        const router = await getRouterInstance();
        const entries: SitemapEntry[] = sitemapStaticPaths(router).map((path) => ({ path }));

        if (isSitemapRouteIncluded(router.routesById["/$lang/"])) {
          for (const lang of languages) {
            const location = router.buildLocation({
              to: "/$lang",
              params: { lang },
              search: () => ({}),
              hash: "",
            });
            const path = sitemapPathForLocation(router, location, "/$lang/");
            if (path) entries.push({ path });
          }
        }

        if (isSitemapRouteIncluded(router.routesById["/$lang/$slug"])) {
          for (const lang of languages) {
            for (const key of pageKeys) {
              const location = router.buildLocation({
                to: "/$lang/$slug",
                params: { lang, slug: slugs[lang][key] },
                search: () => ({}),
                hash: "",
              });
              const path = sitemapPathForLocation(router, location, "/$lang/$slug");
              if (path) entries.push({ path });
            }
          }
        }

        if (entries.length === 0) {
          return new Response(
            'No pages are included in this sitemap. Check route decisions and ancestor exclusions.',
            { status: 404, headers: { "Cache-Control": "no-store" } },
          );
        }
        return new Response(sitemapXML(BASE_URL, entries), {
          headers: { "Content-Type": "application/xml", "Cache-Control": "public, max-age=3600" },
        });
      },
    },
  },
});