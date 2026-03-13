export default function Footer() {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="w-full py-8 mt-20 border-t border-white/10 glass-panel border-x-0 border-b-0 rounded-b-none text-center">
      <div className="max-w-5xl mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-slate-400 text-sm">
          © {currentYear} Shreyash Balapure. All rights reserved.
        </p>
        
        <div className="flex items-center gap-4 text-slate-400">
          <a href="https://github.com/shreyashbalapure" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">
             GitHub
          </a>
          <a href="https://linkedin.com/in/shreyashbalapure" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">
            LinkedIn
          </a>
          <a href="mailto:shreyashbalapure7@gmail.com" className="hover:text-primary transition-colors">
             Email
          </a>
        </div>
      </div>
    </footer>
  );
}
