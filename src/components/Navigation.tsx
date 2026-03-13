import Link from 'next/link';

export default function Navigation() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 md:px-12 glass-panel m-4 rounded-full max-w-5xl mx-auto">
      <Link href="/" className="text-xl font-bold tracking-tighter text-white">
        Shreyash<span className="text-primary">.</span>
      </Link>
      
      <div className="hidden md:flex items-center gap-8 text-sm font-medium">
        <Link href="#about" className="text-slate-300 hover:text-white transition-colors">
          About
        </Link>
        <Link href="#projects" className="text-slate-300 hover:text-white transition-colors">
          Projects
        </Link>
        <Link href="#contact" className="text-slate-300 hover:text-white transition-colors">
          Contact
        </Link>
      </div>
      
      <Link 
        href="#contact" 
        className="px-5 py-2 text-sm font-medium text-white bg-primary hover:bg-primary-hover rounded-full transition-all shadow-[0_0_15px_rgba(59,130,246,0.5)] hover:shadow-[0_0_25px_rgba(59,130,246,0.7)]"
      >
        Hire Me
      </Link>
    </nav>
  );
}
