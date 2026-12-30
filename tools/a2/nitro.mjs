// 정적 화면 주소 연결과 옛 주소 넘김. vite.config.ts 의 nitro() 에 펼쳐 넣는다.
const PAGES = ["103b", "commercial", "compare", "complex", "cost", "directions", "information", "location", "media", "officetel", "premium", "project", "unit", "view"];
const MOVED = {
  "/overview": "/project",
  "/plans": "/unit",
  "/contact": "/directions",
  "/news": "/media",
  "/video": "/media",
  "/changeinfo": "/information",
  "/docspecial": "/information",
  "/docnormal": "/information",
  "/brand": "/premium"
};
export const a2Nitro = {
  routeRules: Object.fromEntries(Object.entries(MOVED).map(([from, to]) => [from, { redirect: { to, status: 308 } }])),
  vercel: { config: { version: 3, overrides: Object.fromEntries([["index.html", { path: "" }], ...PAGES.map((p) => [`${p}/index.html`, { path: p }])]) } },
};
