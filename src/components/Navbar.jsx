import { Link, NavLink } from 'react-router-dom';

export default function Navbar() {
  return (
    <nav className="fixed top-6 left-1/2 -translate-x-1/2 z-50 w-[92%] max-w-4xl">
      <div className="bg-white/80 backdrop-blur-xl border border-white shadow-2xl shadow-brand-rose/10 px-8 py-4 rounded-[2.5rem] flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group cursor-pointer">
          <div className="w-9 h-9 bg-brand-pink rounded-full flex items-center justify-center text-brand-ink font-bold group-hover:bg-brand-rose group-hover:text-white transition-all duration-500 shadow-sm">S</div>
          <span className="font-bold tracking-tighter text-lg italic">Student<span className="text-brand-rose">Recipe.</span></span>
        </Link>
        
        <div className="hidden md:flex items-center gap-8">
          {[
            { name: 'Home', path: '/' },
            { name: 'Recipes', path: '/recipes' },
            { name: 'Maps', path: '/maps' },
            { name: 'Info', path: '/info' },
            { name: 'About', path: '/about' }
          ].map((item) => (
            <NavLink 
              key={item.name} 
              to={item.path} 
              className={({ isActive }) => 
                `text-[10px] font-extrabold uppercase tracking-[0.2em] transition-colors relative ${isActive ? 'text-brand-rose' : 'text-brand-ink/60 hover:text-brand-rose'}`
              }
            >
              {item.name}
            </NavLink>
          ))}
        </div>

        <button className="bg-brand-ink text-white px-7 py-2.5 rounded-full text-[10px] font-bold uppercase tracking-widest hover:bg-brand-rose transition-all shadow-lg">
          Search
        </button>
      </div>
    </nav>
  );
}