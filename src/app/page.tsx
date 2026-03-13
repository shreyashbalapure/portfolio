import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <>
      <Navigation />
      
      <main className="flex-1 w-full max-w-5xl mx-auto px-6 md:px-12 flex flex-col pt-32 gap-32 pb-20">
        
        {/* --- HERO SECTION --- */}
        <section className="min-h-[70vh] flex flex-col justify-center items-start gap-6 relative">
          <div className="absolute top-0 right-0 w-72 h-72 bg-primary/20 rounded-full blur-[100px] pointer-events-none" />
          <div className="absolute bottom-10 left-10 w-64 h-64 bg-secondary/20 rounded-full blur-[100px] pointer-events-none" />
          
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-sm font-medium text-slate-300">
            <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
            Software Developer based in Pune
          </div>
          
          <h1 className="text-5xl sm:text-7xl font-bold tracking-tight text-white max-w-3xl leading-[1.1]">
            Hi, I'm <br className="hidden sm:block" /> 
            <span className="text-gradient">Shreyash Balapure</span>
          </h1>
          
          <p className="text-lg md:text-xl text-slate-400 max-w-2xl leading-relaxed mt-2">
            A results-driven Software Developer with over 2 years of experience in full-stack web development using React.js, Next.js, .NET, and SQL. I am passionate about developing scalable, high-quality software solutions.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 mt-8 w-full sm:w-auto">
             <a 
              href="#projects" 
              className="px-8 py-3.5 flex items-center justify-center text-base font-semibold text-white bg-primary hover:bg-primary-hover rounded-xl transition-all shadow-[0_0_20px_rgba(59,130,246,0.5)] hover:shadow-[0_0_30px_rgba(59,130,246,0.8)] hover:-translate-y-1"
            >
              View My Work
            </a>
            <a 
              href="#about" 
              className="px-8 py-3.5 flex items-center justify-center text-base font-medium text-white glass-card rounded-xl hover:-translate-y-1"
            >
              More About Me
            </a>
          </div>
        </section>

        {/* --- ABOUT SECTION --- */}
        <section id="about" className="scroll-mt-32">
           <h2 className="text-3xl font-bold mb-10 inline-block relative group">
             About Me
             <div className="absolute -bottom-2 left-0 w-1/2 h-1 bg-gradient-to-r from-primary to-transparent rounded-full transition-all group-hover:w-full" />
           </h2>
           
           <div className="grid md:grid-cols-2 gap-12 items-center">
             <div className="glass-panel p-8 md:p-10 relative overflow-hidden group">
               <div className="absolute -right-6 -top-6 w-32 h-32 bg-secondary/20 rounded-full blur-[50px] group-hover:bg-secondary/40 transition-colors duration-500" />
               <p className="text-slate-300 text-lg leading-relaxed relative z-10 mb-6">
                 I am a results-driven Software Developer currently working at Baxture Technologies in Pune. I have hands-on experience building scalable applications, RESTful APIs, and implementing security protocols using JWT.
               </p>
               <p className="text-slate-300 text-lg leading-relaxed relative z-10">
                 My main focus lies in bridging the gap between front-end interfaces and robust back-end systems using modern frameworks and clean coding practices, while working closely with clients in Agile environments.
               </p>
             </div>
             
             <div className="flex flex-col gap-6">
               <div className="glass-card p-6 border-l-4 border-l-primary">
                 <h3 className="text-xl font-bold text-white mb-2">Frontend</h3>
                 <p className="text-slate-400">React.js, Next.js, Angular, JavaScript, TypeScript, Tailwind CSS, Bootstrap</p>
               </div>
               <div className="glass-card p-6 border-l-4 border-l-secondary">
                 <h3 className="text-xl font-bold text-white mb-2">Backend & Tools</h3>
                 <p className="text-slate-400">.NET Core, Node.js, RESTful APIs, Prisma, Git, Vercel, Postman</p>
               </div>
               <div className="glass-card p-6 border-l-4 border-l-accent">
                 <h3 className="text-xl font-bold text-white mb-2">Databases</h3>
                 <p className="text-slate-400">MSSQL, PostgreSQL, NoSQL</p>
               </div>
             </div>
           </div>
        </section>

        {/* --- PROJECTS SECTION --- */}
        <section id="projects" className="scroll-mt-32">
          <div className="flex items-center justify-between mb-10">
            <h2 className="text-3xl font-bold inline-block relative group">
              Featured Projects
              <div className="absolute -bottom-2 left-0 w-1/2 h-1 bg-gradient-to-r from-secondary to-transparent rounded-full transition-all group-hover:w-full" />
            </h2>
            <a href="#" className="hidden sm:flex items-center gap-2 text-primary hover:text-primary-hover font-medium transition-colors">
              View all <span aria-hidden="true">&rarr;</span>
            </a>
          </div>

          <div className="grid sm:grid-cols-2 gap-8">
            {/* Project 1 */}
            <div className="glass-card overflow-hidden group">
              <div className="aspect-video bg-gradient-to-br from-slate-800 to-slate-900 relative overflow-hidden">
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center opacity-40 group-hover:opacity-60 transition-opacity duration-500 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 to-transparent" />
                <div className="absolute bottom-4 left-4 flex gap-2">
                  <span className="px-2 py-1 text-xs font-medium bg-primary/20 text-primary-300 rounded backdrop-blur-md border border-primary/20">Angular</span>
                  <span className="px-2 py-1 text-xs font-medium bg-secondary/20 text-secondary-300 rounded backdrop-blur-md border border-secondary/20">.NET Core</span>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-primary transition-colors">DocumentCapture</h3>
                <p className="text-slate-400 mb-6 line-clamp-2">A digital document signing platform with Dropbox Signature API integration and secure role-based access.</p>
                <div className="flex gap-4">
                  <a href="#" className="text-sm font-medium text-slate-400 hover:text-white transition-colors">Enterprise Tool</a>
                </div>
              </div>
            </div>

            {/* Project 2 */}
            <div className="glass-card overflow-hidden group">
               <div className="aspect-video bg-gradient-to-br from-slate-800 to-slate-900 relative overflow-hidden">
                 <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2015&auto=format&fit=crop')] bg-cover bg-center opacity-40 group-hover:opacity-60 transition-opacity duration-500 group-hover:scale-105" />
                 <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 to-transparent" />
                 <div className="absolute bottom-4 left-4 flex gap-2">
                   <span className="px-2 py-1 text-xs font-medium bg-accent/20 text-emerald-300 rounded backdrop-blur-md border border-accent/20">Next.js</span>
                   <span className="px-2 py-1 text-xs font-medium bg-blue-500/20 text-blue-300 rounded backdrop-blur-md border border-blue-500/20">PostgreSQL</span>
                 </div>
               </div>
               <div className="p-6">
                 <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-accent transition-colors">Ticketing System</h3>
                 <p className="text-slate-400 mb-6 line-clamp-2">A scalable issue tracking system featuring role-based access control, Prisma ORM, and integrated ShadCN UI.</p>
                 <div className="flex gap-4">
                   <a href="#" className="text-sm font-medium text-slate-400 hover:text-white transition-colors">Internal tool</a>
                 </div>
               </div>
            </div>
          </div>
          <a href="#" className="sm:hidden mt-8 flex items-center justify-center gap-2 text-primary font-medium">
             View all projects <span aria-hidden="true">&rarr;</span>
          </a>
        </section>

        {/* --- CONTACT SECTION --- */}
        <section id="contact" className="scroll-mt-32">
          <div className="glass-panel p-8 md:p-16 text-center relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-secondary/10" />
            
            <div className="relative z-10 max-w-2xl mx-auto">
              <h2 className="text-3xl md:text-5xl font-bold mb-6 text-white">Let's work together</h2>
              <p className="text-lg text-slate-400 mb-10">
                I'm currently looking for new opportunities. Whether you have a question, a project idea, or just want to say hi, I'll try my best to get back to you!
              </p>
              
              <a 
                href="mailto:shreyashbalapure7@gmail.com" 
                className="inline-flex items-center justify-center px-8 py-4 text-lg font-semibold text-white bg-primary hover:bg-primary-hover rounded-xl transition-all shadow-[0_0_20px_rgba(59,130,246,0.5)] hover:shadow-[0_0_30px_rgba(59,130,246,0.8)] hover:-translate-y-1"
              >
                Say Hello
              </a>
            </div>
          </div>
        </section>

      </main>
      
      <Footer />
    </>
  );
}
