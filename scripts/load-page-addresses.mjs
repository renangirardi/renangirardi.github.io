// The page addresses of the site, read from the route table and the content, for
// the scripts that write the page files and check them.
import { loadTypeScript, refuseImport } from "./load-typescript.mjs";

export const pageLanguage = loadTypeScript(
  "src/app/core/utils/page-language/page-language.ts",
);

// For the files that need the real rule of languages, and nothing else.
export function requirePageLanguage(otherwise = refuseImport) {
  return (name) =>
    name.endsWith("/page-language") ? pageLanguage : otherwise(name);
}

export function loadPageAddresses() {
  const { listPageAddresses, listMissingAddresses } = loadTypeScript(
    "src/app/core/utils/list-page-addresses/list-page-addresses.ts",
    requirePageLanguage(),
  );
  const { PORTFOLIO } = loadTypeScript("src/app/core/content/portfolio.ts");
  // Other imports are stubbed, so their values are undefined. The listing needs
  // only each path and which keys a route has.
  const { routes } = loadTypeScript(
    "src/app/app.routes.ts",
    requirePageLanguage(() => ({})),
  );
  const projectRoutes = PORTFOLIO.map((project) => project.route);
  return {
    addresses: listPageAddresses(routes, projectRoutes),
    missing: listMissingAddresses(routes, projectRoutes),
  };
}
