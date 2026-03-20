import './Info.css';

export default function Info() {
  return (
    <div className="info-page-wrapper">
      
      <div className="absolute top-[10%] left-[-5%] w-64 h-64 rounded-full bg-brand-pink/20 blur-[100px] -z-10 animate-bubble"></div>
      <div className="absolute bottom-[-5%] right-[-5%] w-80 h-80 rounded-full bg-brand-muted/20 blur-[120px] -z-10 animate-bubble" style={{ animationDelay: '2s' }}></div>

      <div className="info-split-content">
        
        
        <div className="info-title-side relative">
          <div className="ornament-onepage ✿" style={{ top: '-40px', left: '0' }}>✿</div>
          <span className="text-[10px] font-black uppercase tracking-[0.5em] text-brand-rose/60 mb-4 block">Public Announcement</span>
          <h1>
            Announcement <br />
            <span>↴ Important Notes</span>
          </h1>
        </div>

        
        <div className="info-box-side relative">
          <div className="ornament-onepage ✧" style={{ bottom: '-30px', right: '20px' }}>✧</div>
          
          <div className="reminder-card-onepage">
            <span className="header">REMINDER</span>
            <p className="body-text">
              Cooking as a student may seem simple, but it still requires responsibility and good habits. 
              Even when preparing easy meals, we should always pay attention to cleanliness and safety in the kitchen. 
              Keeping our cooking area clean and organized can help prevent accidents and make the cooking process more enjoyable. 
              Before we start cooking, it is important to prepare all the ingredients and tools that we need. 
              Proper preparation can save time and help us avoid mistakes while cooking. 
              As the saying goes, practice makes perfect. By cooking regularly and trying new recipes, 
              students can improve their skills and become more confident in the kitchen. 
              Being patient, careful, and creative will make cooking both fun and rewarding.
            </p>
            <div className="footer-note">
              Simple recipes are not only easy to prepare, but they also bring comfort and satisfaction to students.
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}