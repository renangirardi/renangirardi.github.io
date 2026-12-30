export interface RouteEntry {
  path?: string;
  children?: unknown;
  loadChildren?: unknown;
}

const PROJECT_PAGE_PATH = 'portfolio/portfolio-item/:route';
const SEGMENT = /^[a-z0-9-]+$/;

/**
 * Addresses, other than `/`, that need their own file on a static host.
 * Throws on anything whose addresses cannot be listed, so none is left out.
 */
export function listPageAddresses(
  routes: readonly RouteEntry[],
  projectRoutes: readonly string[],
): string[] {
  return routes.flatMap((route) => addressesOfRoute(route, projectRoutes));
}

function addressesOfRoute(
  route: RouteEntry,
  projectRoutes: readonly string[],
): string[] {
  const { path } = route;
  // By key, not value: the build reads every imported value as undefined.
  if ('children' in route || 'loadChildren' in route) {
    throw new Error(`Cannot list the addresses nested under route "${path}".`);
  }
  if (path === '') return [];
  if (path === PROJECT_PAGE_PATH) return addressesOfProjects(projectRoutes);
  if (!path?.split('/').every(isSafeSegment)) {
    throw new Error(`Cannot guess the addresses of route "${path}".`);
  }
  return [`/${path}`];
}

function addressesOfProjects(projectRoutes: readonly string[]): string[] {
  return projectRoutes.map((route, index) => {
    if (!isSafeSegment(route) || projectRoutes.indexOf(route) !== index) {
      throw new Error(`Invalid or repeated project route "${route}".`);
    }
    return `/${PROJECT_PAGE_PATH.replace(':route', route)}`;
  });
}

// "index" would be written over the parent folder's own page.
function isSafeSegment(segment: string): boolean {
  return SEGMENT.test(segment) && segment !== 'index';
}
