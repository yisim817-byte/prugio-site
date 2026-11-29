/* 작업지시서 35: /103b 맨 위 「지금 안내」(103㎡B 지금 계약). 글자는 src/b103-now/b103-now.html */
import fragment from "@/b103-now/b103-now.html?raw";

export function B103Now() {
  return <div suppressHydrationWarning dangerouslySetInnerHTML={{ __html: fragment }} />;
}
