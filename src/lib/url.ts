export function withBase(path = ""): string {
  const base = (import.meta.env.BASE_URL || "/").replace(/\/+$/, "");
  const clean = path.trim();
  if (!clean) return base ? `${base}/` : "/";
  if (clean.startsWith("#")) return `${base}/${clean}`;
  if (/^(https?:|mailto:|tel:)/i.test(clean)) return clean;
  return `${base}/${clean.replace(/^\/+/, "")}`;
}

export function formatIST(date: Date, dateStyle: "medium" | "long" = "medium"): string {
  return new Intl.DateTimeFormat("en-IN", {
    dateStyle,
    timeStyle: "short",
    timeZone: "Asia/Kolkata"
  }).format(date);
}
