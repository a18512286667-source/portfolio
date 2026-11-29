import Link from "next/link";

export default function NotFound() {
  return (
    <div className="px-5 pt-[clamp(80px,14vw,160px)] pb-[clamp(96px,14vw,180px)] text-center">
      <p className="text-[clamp(96px,18vw,180px)] font-semibold leading-none tracking-[-.05em] text-gradient">404</p>
      <h1 className="mt-6 text-[32px] sm:text-[40px] font-semibold tracking-[-.025em]">找不到这个页面。</h1>
      <p className="mx-auto mt-3 max-w-[440px] text-[19px] text-muted">它可能已被移除，或者链接有误。</p>
      <div className="mt-9 flex flex-wrap items-center justify-center gap-x-6 gap-y-4">
        <Link href="/" className="btn-primary">返回首页</Link>
        <Link href="/blog/" className="link-more text-[17px]">看看博客</Link>
      </div>
    </div>
  );
}
