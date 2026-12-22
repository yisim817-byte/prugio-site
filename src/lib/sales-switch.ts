/* ARK-1222-WEBFIX 3절 스위치(의존성 없는 한 줄). PM이 「전 타입」이라고 하면 true 로 바꾼다.
   화면(src/lib/sales-state.ts) · 서버 미들웨어(server/middleware/00-seo-host.ts) · 정적 스크립트(<html data-apt-all>)가 모두 이 값을 쓴다. */
export const APT_ALL_TYPES_NOW = false;
