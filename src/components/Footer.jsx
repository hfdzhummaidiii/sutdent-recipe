export default function Footer() {
  return (
    <footer className="bg-brand-pink/40 pt-32 pb-10 px-8 border-t border-brand-pink flex flex-col items-center text-center">
      <div className="mb-20">
        <h2 className="font-serif text-7xl md:text-9xl italic text-brand-rose leading-none">Stay Hungry.</h2>
        <p className="text-[11px] font-bold uppercase tracking-[0.4em] text-brand-ink/40 mt-6 italic">Follow our daily pink journal</p>
      </div>
      
      <div className="w-full max-w-lg flex flex-col sm:flex-row gap-6 border-b-2 border-brand-rose/40 pb-6 mb-20">
        <input 
          type="email" 
          placeholder="YOUR EMAIL ADDRESS" 
          className="bg-transparent flex-grow outline-none font-bold text-xs tracking-[0.2em] placeholder:text-brand-rose/50 uppercase text-brand-ink" 
        />
        <button className="font-bold text-xs text-brand-rose tracking-widest uppercase hover:text-brand-ink transition-colors">Join Now</button>
      </div>

      <div className="w-full pt-10 border-t border-brand-rose/20 flex flex-col gap-2">
        <p className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-brand-ink/50">Created by Amni Syazwani</p>
        <p className="text-[9px] font-bold uppercase tracking-[0.1em] text-brand-ink/30 italic">For Education Purpose Only</p>
        <p className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-brand-ink/50 mt-2">© 2026 Student Recipe</p>
      </div>
    </footer>
  );
}