/**
 * The `aria-current` of a link to `linkAddress` while `shownAddress` is on
 * screen: `page` on that very page, `true` on a page one level under it, when
 * the link's page has such pages. The query string and fragment do not count.
 */
export function currentPageMark(
  shownAddress: string,
  linkAddress: string,
  hasPagesUnder: boolean,
): 'page' | 'true' | null {
  const [path] = shownAddress.split(/[?#]/);
  if (path === linkAddress) return 'page';
  const under = `${linkAddress}/`;
  const isUnder =
    path.startsWith(under) && !path.slice(under.length).includes('/');
  return hasPagesUnder && isUnder ? 'true' : null;
}
