// Zaštita šifrom (HTTP Basic Auth). Šifra se čita iz varijable okruženja SITE_PASSWORD
// koju postavljate u Netlify postavkama; nije upisana u kod.
export default async (request, context) => {
  const password = Netlify.env.get("SITE_PASSWORD");
  if (!password) {
    return new Response("SITE_PASSWORD nije postavljen u Netlify postavkama.", { status: 500 });
  }

  const header = request.headers.get("authorization") || "";
  if (header.startsWith("Basic ")) {
    try {
      const bytes = Uint8Array.from(atob(header.slice(6)), c => c.charCodeAt(0));
      const decoded = new TextDecoder().decode(bytes);
      const given = decoded.slice(decoded.indexOf(":") + 1); // korisničko ime se ignorira
      if (sameText(given, password)) return context.next();
    } catch {}
  }

  return new Response("Potrebna je šifra.", {
    status: 401,
    headers: { "WWW-Authenticate": 'Basic realm="Udzbenik", charset="UTF-8"' },
  });
};

// Poređenje koje ne curi informaciju o tome koliko je slova tačno.
function sameText(a, b) {
  const x = new TextEncoder().encode(a), y = new TextEncoder().encode(b);
  let diff = x.length ^ y.length;
  for (let i = 0; i < Math.max(x.length, y.length); i++) diff |= (x[i] ?? 0) ^ (y[i] ?? 0);
  return diff === 0;
}

export const config = { path: "/*" };
