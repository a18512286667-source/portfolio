export default function Footer() {
  return (
    <footer className="border-t border-line mt-24">
      <div className="mx-auto max-w-5xl px-5 py-10 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-muted">
        <p>© 2026 Jing&apos;s Lab</p>
        <p className="tracking-widest">Build · Learn · Share</p>
        <a href="/rss.xml" className="hover:text-foreground transition-colors">
          RSS 订阅
        </a>
      </div>
    </footer>
  );
}
