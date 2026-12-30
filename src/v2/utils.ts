/** Public files are referenced as "./x" in data; v2 lives one folder deeper, so resolve from the base URL. */
export function asset(path: string): string {
  return import.meta.env.BASE_URL + path.replace(/^\.\//, "");
}
