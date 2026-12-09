/**
 * True when the current path is this nav destination or a nested drill-down.
 * Exact match covers list routes; a trailing slash prefix covers detail URLs.
 * @param pathname - `location.pathname` from the router.
 * @param to - Destinations `to` from the menu item.
 * @returns Whether the item should show as the active route.
 */
export function isNavItemActive(pathname: string, to: string): boolean {
  if (pathname === to) {
    return true
  }
  return pathname.startsWith(`${to}/`)
}
