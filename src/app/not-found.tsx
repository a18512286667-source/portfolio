import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-[980px] px-5 pt-[clamp(72px,12vw,140px)] pb-[clamp(96px,14vw,180px)]">
      <p className="text-[15px] text-muted">404</p>
      <h1 className="mt-2 text-[clamp(36px,5vw,56px)] font-semibold tracking-[-.03em]">没有这个页面</h1>
      <p className="mt-4 text-[17px] sm:text-[19px] text-muted">可能是链接写错了，或者文章已经删掉了。</p>
      <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
        <Link href="/" className="btn-primary">回首页</Link>
        <Link href="/blog/" className="link-more text-[17px]">看博客</Link>
      </div>
    </div>
  );
}
