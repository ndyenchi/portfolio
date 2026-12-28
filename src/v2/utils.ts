/** Public files are referenced as "./x" in data; v2 lives one folder deeper, so resolve from the base URL. */
export function asset(path: string): string {
  return import.meta.env.BASE_URL + path.replace(/^\.\//, "");
}

export function formatDate(value: string): string {
  if (value.toLowerCase() === "present") return "Present";

  const [year, month] = value.split("-");
  return new Date(Number(year), Number(month) - 1).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
  });
}
