export function formatDate(date: string): string {
  const [y, m, d] = date.split("-");
  return `${y}年${parseInt(m)}月${parseInt(d)}日`;
}
