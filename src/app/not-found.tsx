import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-5xl px-5 pt-28 pb-32 text-center">
      <p className="text-8xl font-bold text-primary/30 mb-4">404</p>
      <h1 className="text-2xl font-bold mb-4">页面不存在</h1>
      <p className="text-muted mb-8">
        你访问的页面可能已被移除，或者链接有误。
      </p>
      <Link
        href="/"
        className="px-6 py-2.5 rounded-full bg-primary text-white text-sm font-medium hover:opacity-90 transition-opacity"
      >
        返回首页
      </Link>
    </div>
  );
}
