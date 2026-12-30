/* ARK-1230-STAFF-A2 · 접수 · 약관 · 행사 화면의 겉모습. 정적 화면(public/*.html)과 같은 머리 · 바닥 · 하단바를 쓴다. 폼은 건드리지 않는다. */
import { useEffect } from "react";
import { A2_CLASS, A2_FOOTER, A2_HEADER, A2_VERSION } from "./chrome";

export function A2Shell({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    document.documentElement.classList.add("js");
    for (const [src, type] of [["/app.js", "module"], ["/a2/a2.js", ""]] as const) {
      if (document.querySelector(`script[data-a2="${src}"]`)) continue;
      const s = document.createElement("script");
      s.src = `${src}?v=${A2_VERSION}`;
      if (type) s.type = type;
      s.dataset.a2 = src;
      document.body.appendChild(s);
    }
  }, []);
  return (
    <div className={`${A2_CLASS} a2-form`} data-a2-shell>
      <link rel="stylesheet" href={`/a2/a2.css?v=${A2_VERSION}`} precedence="a2" />
      <div className="a2-top" dangerouslySetInnerHTML={{ __html: A2_HEADER }} />
      {children}
      <div dangerouslySetInnerHTML={{ __html: A2_FOOTER }} />
    </div>
  );
}
