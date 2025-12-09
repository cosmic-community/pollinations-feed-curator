import Link from 'next/link';

export default function Header() {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-800 bg-slate-950/80 backdrop-blur supports-[backdrop-filter]:bg-slate-950/60">
      <div className="container flex h-16 items-center mx-auto px-4">
        <Link href="/" className="mr-6 flex items-center space-x-2">
          <span className="text-xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
            Feed Curator
          </span>
        </Link>
        <nav className="flex items-center space-x-6 text-sm font-medium">
          <Link href="/feed" className="transition-colors hover:text-white text-slate-400">
            Live Feed
          </Link>
          <a 
            href="https://pollinations.ai" 
            target="_blank" 
            rel="noreferrer"
            className="transition-colors hover:text-white text-slate-400"
          >
            Pollinations API
          </a>
        </nav>
      </div>
    </header>
  );
}