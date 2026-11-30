const files = import.meta.glob("../assets/{img,logos,certs,brand}/*", {
  eager: true,
  query: "?url",
  import: "default",
}) as Record<string, string>;

const map: Record<string, string> = {};
for (const k in files) {
  map[k.replace("../assets/", "")] = files[k];
}

/** asset("img/history.jpg") */
export function asset(path: string): string {
  const v = map[path];
  if (!v) console.warn("missing asset", path);
  return v ?? "";
}

export const brand = {
  icon: (c: "blue" | "white" | "yellow" | "navy" = "blue") => asset(`brand/icon-${c}.svg`),
  wordmark: (c: "blue" | "white" | "yellow" | "navy" = "blue") => asset(`brand/wordmark-${c}.svg`),
  logoEn: (c: "blue" | "white" | "yellow" | "navy" = "blue") => asset(`brand/logo-en-${c}.svg`),
  logoAr: (c: "blue" | "white" | "yellow" | "navy" = "blue") => asset(`brand/logo-ar-${c}.svg`),
};
