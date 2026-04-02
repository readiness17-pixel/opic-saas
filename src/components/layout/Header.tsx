import Link from "next/link";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-white/80 backdrop-blur-sm">
      <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-4">
        <Link href="/" className="text-lg font-bold text-primary">
          OPIc AI Coach
        </Link>
        <nav className="flex items-center gap-4 text-sm">
          <Link
            href="/survey"
            className="text-text-light hover:text-text transition-colors"
          >
            모의고사
          </Link>
          <Link
            href="/guide"
            className="text-text-light hover:text-text transition-colors"
          >
            학습가이드
          </Link>
          <Link
            href="/model-answers"
            className="text-text-light hover:text-text transition-colors"
          >
            모범답안
          </Link>
          <Link
            href="/dashboard"
            className="text-text-light hover:text-text transition-colors"
          >
            대시보드
          </Link>
        </nav>
      </div>
    </header>
  );
}
