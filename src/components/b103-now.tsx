/* 작업지시서 35: /103b 맨 위 「지금 안내」(103㎡B 선착순 분양). 글자는 src/b103-now/b103-now.html */
import { fc } from "@/ark1226/state";
import fragment from "@/b103-now/b103-now.html?raw";

export function B103Now() {
  return <div suppressHydrationWarning dangerouslySetInnerHTML={{ __html: fragment.replace(/(data-fc="now">)[^<]*/, (_m, a: string) => a + fc()) }} />;
}
