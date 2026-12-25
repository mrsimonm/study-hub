/* Generated from hub-kit/shell, edit there (then run: node ~/Projects/hub-kit/tools/build.js all). */
// Study Hub offline support: caches the hub shell and every subject listed in subjects.json.
// Bump V when you change root shell files or switcher.js. Content files (json, md, js, html)
// are fetched fresh when online and served from cache when offline.
const V = "study-hub-e9fd0617";
const SHELL = [
  "./", "./index.html", "./switcher.js", "./manifest.webmanifest",
  "./lib/firebase-config.js", "./lib/firebase-sync.js", "./lib/cat.js", "./lib/stats.js", "./lib/focus.js",
  "./lib/exp.js", "./lib/exp-look.css",
  "./icon-192.png", "./icon-512.png", "./icon-maskable-512.png",
  /* HUB:BEGIN */
  "./bio/", "./bio/index.html", "./bio/app.js", "./bio/lib/cat.js",
  "./bio/lib/equations.js", "./bio/lib/exammode.js", "./bio/lib/firebase-config.js", "./bio/lib/firebase-sync.js",
  "./bio/lib/focus.js", "./bio/lib/lecture-lib.js", "./bio/lib/mathx.js", "./bio/lib/slides.js",
  "./bio/lib/stats.js", "./bio/lib/wordhelp.js", "./bio/lib/words.js", "./bio/courses/bio/course.json",
  "./bio/courses/bio/exammode/index.json", "./bio/courses/bio/exammode/u01.json", "./bio/courses/bio/exammode/u02.json", "./bio/courses/bio/exammode/u03.json",
  "./bio/courses/bio/exammode/u04.json", "./bio/courses/bio/exammode/u05.json", "./bio/courses/bio/exammode/u06.json", "./bio/courses/bio/exammode/u07.json",
  "./bio/courses/bio/exammode/u08.json", "./bio/courses/bio/exammode/u09.json", "./bio/courses/bio/exammode/u10.json", "./bio/courses/bio/exammode/u11.json",
  "./bio/courses/bio/exammode/u12.json",
  "./eco/", "./eco/index.html", "./eco/app.js", "./eco/lib/cat.js",
  "./eco/lib/exammode.js", "./eco/lib/firebase-config.js", "./eco/lib/firebase-sync.js", "./eco/lib/focus.js",
  "./eco/lib/lecture-lib.js", "./eco/lib/path.js", "./eco/lib/stats.js", "./eco/lib/tickall.js",
  "./eco/lib/wordhelp.js", "./eco/lib/words.js", "./eco/courses/eco/course.json", "./eco/courses/eco/exammode/index.json",
  "./eco/courses/eco/exammode/u01.json", "./eco/courses/eco/exammode/u02.json", "./eco/courses/eco/exammode/u03.json", "./eco/courses/eco/exammode/u04.json",
  "./eco/courses/eco/exammode/u05.json", "./eco/courses/eco/exammode/u06.json", "./eco/courses/eco/exammode/u07.json", "./eco/courses/eco/exammode/u08.json",
  "./eco/courses/eco/exammode/u09.json", "./eco/courses/eco/exammode/u10.json", "./eco/courses/eco/exammode/u11.json", "./eco/courses/eco/exammode/u12.json",
  "./geo/", "./geo/index.html", "./geo/app.js", "./geo/lib/cat.js",
  "./geo/lib/exammode.js", "./geo/lib/firebase-config.js", "./geo/lib/firebase-sync.js", "./geo/lib/focus.js",
  "./geo/lib/lecture-lib.js", "./geo/lib/slides.js", "./geo/lib/stats.js", "./geo/lib/wordhelp.js",
  "./geo/lib/words.js", "./geo/courses/geology/course.json", "./geo/topics/t1.js", "./geo/topics/t2.js",
  "./geo/topics/t3.js", "./geo/topics/t4.js", "./geo/topics/t5.js", "./geo/topics/t6.js",
  "./geo/courses/geology/exammode/index.json", "./geo/courses/geology/exammode/u01.json", "./geo/courses/geology/exammode/u02.json", "./geo/courses/geology/exammode/u03.json",
  "./geo/courses/geology/exammode/u04.json", "./geo/courses/geology/exammode/u05.json", "./geo/courses/geology/exammode/u06.json", "./geo/courses/geology/exammode/u07.json",
  "./geo/courses/geology/exammode/u08.json", "./geo/courses/geology/exammode/u09.json", "./geo/courses/geology/exammode/u10.json", "./geo/courses/geology/exammode/u11.json",
  "./zoo/", "./zoo/index.html", "./zoo/app.js", "./zoo/lib/cat.js",
  "./zoo/lib/exammode.js", "./zoo/lib/firebase-config.js", "./zoo/lib/firebase-sync.js", "./zoo/lib/focus.js",
  "./zoo/lib/lecture-lib.js", "./zoo/lib/path.js", "./zoo/lib/stats.js", "./zoo/lib/tickall.js",
  "./zoo/lib/wordhelp.js", "./zoo/courses/zoo/course.json", "./zoo/courses/zoo/exammode/index.json", "./zoo/courses/zoo/exammode/u01.json",
  "./zoo/courses/zoo/exammode/u02.json", "./zoo/courses/zoo/exammode/u03.json", "./zoo/courses/zoo/exammode/u04.json", "./zoo/courses/zoo/exammode/u05.json",
  "./zoo/courses/zoo/exammode/u06.json", "./zoo/courses/zoo/exammode/u07.json", "./zoo/courses/zoo/exammode/u08.json", "./zoo/courses/zoo/exammode/u09.json",
  "./zoo/courses/zoo/exammode/u10.json", "./zoo/courses/zoo/exammode/u11.json", "./zoo/courses/zoo/exammode/u12.json"
  /* HUB:END */
];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(V).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys()
      .then((ks) => Promise.all(ks.filter((k) => k.startsWith("study-hub-") && k !== V).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

function navFallback(pathname) {
  /* HUB:BEGIN */
  if (/\/bio(\/|$)/.test(pathname)) return caches.match("./bio/index.html");
  if (/\/eco(\/|$)/.test(pathname)) return caches.match("./eco/index.html");
  if (/\/geo(\/|$)/.test(pathname)) return caches.match("./geo/index.html");
  if (/\/zoo(\/|$)/.test(pathname)) return caches.match("./zoo/index.html");
  /* HUB:END */
  return caches.match("./index.html");
}

self.addEventListener("fetch", (e) => {
  const r = e.request;
  if (r.method !== "GET") return;
  const u = new URL(r.url);
  const same = u.origin === location.origin;
  const fonts = u.hostname === "fonts.googleapis.com" || u.hostname === "fonts.gstatic.com";
  const fbSdk = u.hostname === "www.gstatic.com" && u.pathname.startsWith("/firebasejs/10.14.1/");
  const cdn = u.hostname === "cdnjs.cloudflare.com" && (
    u.pathname.startsWith("/ajax/libs/pdf.js/3.11.174/") ||
    u.pathname.startsWith("/ajax/libs/KaTeX/0.16.9/")
  );
  if (!same && !fonts && !fbSdk && !cdn) return;
  const put = (res) => {
    if (res.ok || res.type === "opaque") {
      const cp = res.clone();
      caches.open(V).then((c) => c.put(r, cp));
    }
    return res;
  };
  if (fonts || fbSdk || cdn || /\.(png|jpg|woff2?)$/.test(u.pathname)) {
    e.respondWith(caches.match(r).then((m) => m || fetch(r).then(put)));
    return;
  }
  e.respondWith(
    fetch(r, { cache: "no-cache" })
      .then(put)
      .catch(() => caches.match(r, { ignoreSearch: r.mode === "navigate" }).then((m) => m || (r.mode === "navigate" ? navFallback(u.pathname) : Response.error())))
  );
});
