import './Maps.css';

export default function Maps() {
  const locations = [
    {
      name: "Ben's Independent Grocer",
      district: "Solaris Dutamas, KL",
      desc: "A premium aesthetic grocery spot with student-friendly pricing. Perfect for sourcing high-quality ingredients for your next student masterpiece.",
      img: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEg2uSjKVqZe8gZZ_bVklKZMYzN2QIFxdqHglirmQJ3Czsx-l2IZHLNOc0jZJix6-Ue9bQ5-pOkPcrheZeurkvcmZMJalvts-hRqu6U9J1y2x-Hhit32X1hiBVaZyijFIITBdqQdOnWvUn0/s1600/DSC_1247.JPG",
      link: "https://maps.google.com"
    },
    {
      name: "Village Grocer",
      district: "Bangsar, KL",
      desc: "A top choice for students needing fresh, high-quality ingredients in the heart of the vibrant and accessible Bangsar neighborhood.",
      img: "https://villagegrocer.com.my/wp-content/uploads/2020/07/VG-Core-Values-min.jpg",
      link: "https://maps.google.com"
    },
    {
      name: "Jaya Grocer",
      district: "Kampung Datuk Keramat, KL",
      desc: "Strategically located near the city center, offering quick and easy access for busy urban students to shop for daily grocery essentials.",
      img: "https://www.qmayfoodasia.com/wp-content/uploads/2024/02/2-1.jpg",
      link: "https://maps.google.com"
    }
  ];

  return (
    <div className="maps-container">
      {/* BACKGROUND DECOR */}
      <div className="absolute top-[10%] left-[5%] w-32 h-32 rounded-full bg-brand-pink/30 blur-2xl -z-10 animate-bubble"></div>
      <div className="absolute top-[40%] right-[5%] w-48 h-48 rounded-full bg-brand-muted/20 blur-3xl -z-10 animate-bubble" style={{ animationDelay: '2s' }}></div>

      <header className="maps-hero">
        <div className="maps-hero-content">
          <span className="hero-sub">Where to Shop —</span>
          <h1 className="hero-title">Grocery Guide</h1>
          
          <p className="maps-description">
            This guide is specifically curated to help students navigate the best local markets in Malaysia. 
            Finding fresh, high-quality, and affordable ingredients is the foundation of every great meal. 
            Our mission is to ensure your dorm kitchen is always stocked with the finest produce without breaking the bank.
          </p>

          <div className="maps-purpose-grid">
            <div className="purpose-item">✿ Fresh Produce</div>
            <div className="purpose-item">✧ Student Budget</div>
            <div className="purpose-item">✿ Local Gems</div>
            <div className="purpose-item">✧ Easy Access</div>
          </div>

          <div className="scroll-indicator">
            <div className="line"></div>
            <span>Discover Locations</span>
          </div>
        </div>
      </header>

      <section className="maps-section">
        <div className="maps-grid">
          {locations.map((loc, index) => (
            <div key={index} className="map-card group">
              <div className="map-image-frame">
                <img src={loc.img} alt={loc.name} className="transition-transform duration-1000 group-hover:scale-110" />
              </div>
              <div className="map-content">
                <span className="map-district">{loc.district}</span>
                <h3>{loc.name}</h3>
                <p className="text-sm text-brand-ink/60 font-medium leading-relaxed mb-6">{loc.desc}</p>
                <a href={loc.link} target="_blank" rel="noreferrer" className="btn-map-link">
                  Open in Google Maps
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}