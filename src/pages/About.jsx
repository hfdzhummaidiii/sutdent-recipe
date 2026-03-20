import './About.css';
import amniPhoto from '../assets/amni.jpeg'; 

export default function About() {
  return (
    <div className="about-container">
      <div className="absolute top-[10%] left-[-5%] w-72 h-72 rounded-full bg-brand-pink/20 blur-[120px] -z-10 animate-bubble"></div>
      <div className="absolute top-[40%] right-[-5%] w-80 h-80 rounded-full bg-brand-muted/20 blur-[150px] -z-10 animate-bubble" style={{ animationDelay: '3s' }}></div>
      
      
      <div className="floatie ✿" style={{ top: '15%', left: '10%', fontSize: '2rem', opacity: '0.2' }}>✿</div>
      <div className="floatie ✧" style={{ top: '35%', right: '15%', fontSize: '3rem', opacity: '0.3' }}>✧</div>
      <div className="floatie ✿" style={{ bottom: '10%', left: '20%', fontSize: '1.5rem', opacity: '0.1' }}>✿</div>
      <div className="floatie ✧" style={{ bottom: '25%', right: '35%', fontSize: '2rem', opacity: '0.2' }}>✧</div>

      <div className="about-editorial-wrap h-screen">
        
        <div className="about-split-view">
          
         
          <div className="about-photo-side-gila relative">
            
            <div className="photo-frame-group">
              
              <div className="photo-mat"></div>
              
              
              <div className="sticker-top-r">Hi! ✿✧✿</div>
              
              
              <div className="doodle-heart">♥</div>

              
              <div className="main-photo-frame">
                <img 
                  src={amniPhoto} 
                  alt="Amni Syazwani" 
                />
              </div>
            </div>
            
          </div>

         
          <div className="about-text-side-gila">
            
            <div className="about-luxury-title">
              <span className="top">The Creator Portrait</span>
              <h1>
                Meet <br />
                <span className="script">Amni Syazwani</span>
              </h1>
            </div>

            <p className="bio-gila">
              As a student, I enjoy exploring simple and creative recipes that are easy to prepare and budget-friendly. 
              I also like trying different cooking ideas and learning new skills in the kitchen through my daily experiences. 
              Through these activities, I have gained useful knowledge and tips that help make cooking easier and more enjoyable. 
              Because of that, I would like to share some student-friendly recipes that I have tried and experienced. 
              I hope these recipes can give a little inspiration and help other students prepare delicious meals in a simple way.
            </p>

            <div className="about-contact-luxury">
              <h4>Let's connect</h4>
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-brand-ink/40 mb-5">Have any questions? Feel free to reach out. ↴</p>
              
              <div className="contact-row">
                <span>Name:</span> <span>AMNI SYAZWANI</span>
              </div>
              <div className="contact-row">
                <span>Email:</span> <span>amnisyazwani58@gmail.com</span>
              </div>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}