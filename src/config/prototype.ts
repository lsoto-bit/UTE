/** En esta fase solo implementamos la Home; el resto de rutas quedan deshabilitadas. */
export const PROTOTYPE_HOME_ONLY = true;

export function hrefOrPlaceholder(path: string): string {
  if (!PROTOTYPE_HOME_ONLY) return path;
  if (
    path === "/" ||
    path.startsWith("/design-system") ||
    path.startsWith("/test/")
  ) {
    return path;
  }
  return "#proximamente";
}