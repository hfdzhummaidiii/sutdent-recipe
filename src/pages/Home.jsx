export default function Home() {
  return (
    <main className="min-h-screen selection:bg-brand-pink selection:text-brand-ink">
      
      
      <section className="relative h-screen w-full flex items-center px-8 overflow-hidden">
        <div className="absolute top-[-10%] right-[-5%] w-[600px] h-[600px] bg-brand-pink/30 blur-[120px] rounded-full -z-10"></div>
        <div className="absolute bottom-[-10%] left-[-5%] w-[500px] h-[500px] bg-brand-muted/20 blur-[100px] rounded-full -z-10"></div>

        <div className="absolute top-[15%] left-[8%] w-24 h-24 rounded-full bg-brand-pink/40 border border-white/50 blur-[2px] animate-bubble"></div>
        <div className="absolute top-[65%] left-[45%] w-12 h-12 rounded-full bg-brand-rose/20 border border-white/50 animate-bubble" style={{ animationDelay: '2s' }}></div>
        <div className="absolute top-[40%] right-[10%] w-32 h-32 rounded-full bg-brand-muted/30 border border-white/50 blur-[1px] animate-bubble" style={{ animationDelay: '4s' }}></div>
        <div className="absolute bottom-[20%] right-[40%] w-16 h-16 rounded-full bg-brand-pink/30 border border-white/50 animate-bubble" style={{ animationDelay: '1s' }}></div>

        <div className="max-w-7xl mx-auto w-full flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          <div className="w-full lg:w-3/5 pt-10 lg:pt-0 z-10">
            <p className="text-xs md:text-sm font-extrabold uppercase tracking-[0.4em] text-brand-rose mb-5">
               Welcome to Student Recipe —
            </p>
            
            <h1 className="font-serif text-6xl md:text-[7rem] lg:text-[8rem] leading-[0.85] text-brand-ink mb-8 italic">
              Soft Living, <br />
              <span className="not-italic text-brand-rose">Tiny Budget.</span>
            </h1>
            
            <p className="text-brand-ink/80 text-base md:text-lg mb-12 max-w-lg font-semibold leading-relaxed">
              Curating aesthetic and delicious recipes for the modern student. Who says you can't have a five-star meal in a dorm room?
            </p>
            
            <div className="flex flex-wrap items-center gap-8">
              <button className="bg-brand-ink text-white px-12 py-4 rounded-full font-bold uppercase tracking-widest shadow-2xl hover:bg-brand-rose transition-all text-xs">
                Start Browsing
              </button>
              <div className="flex flex-col border-l-2 border-brand-pink pl-6">
                <span className="font-serif text-3xl italic text-brand-rose leading-none">5,000+</span>
                <span className="text-[10px] font-bold uppercase tracking-[0.1em] text-brand-ink/50 mt-1">Active Students</span>
              </div>
            </div>
          </div>

          <div className="w-full lg:w-2/5 relative flex justify-center mt-12 lg:mt-0 z-10">
            <div className="relative w-[280px] h-[360px] md:w-[400px] md:h-[500px] lg:w-[440px] lg:h-[540px]">
              <div className="absolute inset-0 bg-brand-pink blob-shape rotate-12 -z-10 opacity-70 scale-105 animate-pulse"></div>
              <div className="absolute inset-4 bg-white/40 blob-shape -rotate-6 -z-10 backdrop-blur-md"></div>
              
              <img 
                src="https://images.unsplash.com/photo-1547592166-23ac45744acd?q=80&w=800&auto=format&fit=crop" 
                className="w-full h-full object-cover blob-shape shadow-[0_40px_80px_-15px_rgba(200,144,144,0.4)]"
                alt="Cooking"
              />

              <div className="absolute -bottom-8 -left-8 bg-white p-6 rounded-[2.5rem] shadow-2xl border border-brand-pink/20 max-w-[170px] transform -rotate-6">
                <p className="font-serif text-3xl text-brand-rose italic leading-none">Weekly <br /> <span className="text-brand-ink">Special.</span></p>
              </div>
            </div>
          </div>
        </div>
      </section>

    
      <section className="bg-brand-pink py-16 px-8 relative z-20 border-y border-brand-rose/20">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12 text-center md:text-left">
          <div className="flex flex-col md:border-r border-brand-rose/30 md:pr-12">
            <span className="font-serif text-3xl italic text-brand-rose mb-2">01.</span>
            <h3 className="text-[11px] font-black uppercase tracking-[0.3em] text-brand-ink mb-3">Quick Preparation</h3>
            <p className="text-sm text-brand-ink/60 font-medium leading-relaxed">Optimize your time with our 15-minute meal plans designed for a busy academic life.</p>
          </div>
          <div className="flex flex-col md:border-r border-brand-rose/30 md:pr-12">
            <span className="font-serif text-3xl italic text-brand-rose mb-2">02.</span>
            <h3 className="text-[11px] font-black uppercase tracking-[0.3em] text-brand-ink mb-3">Budget Optimized</h3>
            <p className="text-sm text-brand-ink/60 font-medium leading-relaxed">Delicious flavors shouldn't break the bank. We focus on ingredients under $5.</p>
          </div>
          <div className="flex flex-col">
            <span className="font-serif text-3xl italic text-brand-rose mb-2">03.</span>
            <h3 className="text-[11px] font-black uppercase tracking-[0.3em] text-brand-ink mb-3">Aesthetic Results</h3>
            <p className="text-sm text-brand-ink/60 font-medium leading-relaxed">Turn your dorm desk into a 5-star restaurant with our food styling and plating tips.</p>
          </div>
        </div>
      </section>

      
      <section className="py-32 px-8 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-24 border-b-2 border-brand-pink/30 pb-10">
          <div>
            <h2 className="font-serif text-6xl md:text-7xl text-brand-ink italic leading-none">Editor's Choice</h2>
            <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-brand-ink/40 mt-4">The Pink Collection — Vol 01</p>
          </div>
          <button className="text-xs font-bold uppercase tracking-widest text-brand-rose border-b-2 border-brand-rose pb-1 hover:text-brand-ink transition-colors">View All Recipes</button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-16 lg:gap-20">
          {[
            { title: 'Fried Rice', price: '$2.00', tag: 'MAINS', img: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?q=80&w=600&auto=format' },
            { title: 'Fried Noodle', price: '$1.50', tag: 'MAINS', img: 'https://images.unsplash.com/photo-1552611052-33e04de081de?q=80&w=600&auto=format' },
            { title: 'Egg Sandwich', price: '$1.00', tag: 'SNACKS', img: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?q=80&w=600&auto=format' }
          ].map((item, i) => (
            <div key={i} className="group cursor-pointer">
              <div className="relative aspect-[4/5] rounded-[3.5rem] overflow-hidden mb-8 bg-brand-pink transition-all duration-700 group-hover:shadow-[0_40px_60px_-20px_rgba(200,144,144,0.4)]">
                <img 
                  src={item.img} 
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" 
                  alt={item.title}
                />
                <div className="absolute top-8 right-8 bg-white px-5 py-2 rounded-full text-xs font-bold shadow-xl text-brand-ink border border-brand-pink/20">
                  {item.price}
                </div>
              </div>
              <div className="px-4">
                <p className="text-brand-rose text-[10px] font-bold tracking-[0.2em] uppercase mb-2">{item.tag}</p>
                <h4 className="font-serif text-4xl group-hover:text-brand-rose transition-colors italic leading-none">{item.title}</h4>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}