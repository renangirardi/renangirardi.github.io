import {
  addressInLanguage,
  englishAddressOf,
} from '../page-language/page-language';

export interface RouteEntry {
  path?: string;
  children?: unknown;
  loadChildren?: unknown;
  redirectTo?: unknown;
}

const PROJECT_PAGE_PATHS = [
  'projects/:route',
  addressInLanguage('/projects/:route', 'pt-BR').slice(1),
];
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

/**
 * Pages that one language has and the other lacks. Forwards of old addresses
 * are left out: they exist in English only.
 */
export function listMissingAddresses(
  routes: readonly RouteEntry[],
  projectRoutes: readonly string[],
): string[] {
  const pages = routes.filter((route) => !('redirectTo' in route));
  const addresses = listPageAddresses(pages, projectRoutes);
  if (pages.some((route) => route.path === '')) addresses.push('/');
  const expected = addresses.flatMap((address) => {
    const english = englishAddressOf(address);
    return [english, addressInLanguage(english, 'pt-BR')];
  });
  return [...new Set(expected)].filter(
    (address) => !addresses.includes(address),
  );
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
  // `**` shows the not-found page, served by the host's 404.html.
  if (path === '' || path === '**') return [];
  if (path !== undefined && PROJECT_PAGE_PATHS.includes(path)) {
    return addressesOfProjects(path, projectRoutes);
  }
  if (!path?.split('/').every(isSafeSegment)) {
    throw new Error(`Cannot guess the addresses of route "${path}".`);
  }
  return [`/${path}`];
}

function addressesOfProjects(
  path: string,
  projectRoutes: readonly string[],
): string[] {
  return projectRoutes.map((route, index) => {
    if (!isSafeSegment(route) || projectRoutes.indexOf(route) !== index) {
      throw new Error(`Invalid or repeated project route "${route}".`);
    }
    return `/${path.replace(':route', route)}`;
  });
}

// "index" would be written over the parent folder's own page.
function isSafeSegment(segment: string): boolean {
  return SEGMENT.test(segment) && segment !== 'index';
}
