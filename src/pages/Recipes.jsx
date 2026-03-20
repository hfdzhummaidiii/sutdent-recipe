import { motion } from 'framer-motion';
import './Recipes.css';

export default function Recipes() {
  const recipeItems = [
    { 
      title: 'Fried Rice', 
      time: '15 MIN', 
      cost: '$2.00', 
      desc: 'The quintessential student meal. Simple, savory, and satisfyingly fast. It\'s the perfect dish for busy weeknights when time is short and hunger is high. With endless customization options, from veggies to proteins, you can make this Fried Rice a new culinary adventure every single time.', 
      img: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?q=80&w=800&auto=format' 
    },
    { 
      title: 'Fried Noodle', 
      time: '10 MIN', 
      cost: '$1.50', 
      desc: 'Upgraded with soft-boiled eggs and green onions for that premium college gourmet feel. Our Fried Instant Noodles take the humble ramen packet to a whole new level. Say goodbye to plain meals and hello to a burst of flavors. It\'s quick, budget-friendly, and incredibly delicious.', 
      img: 'https://images.unsplash.com/photo-1552611052-33e04de081de?q=80&w=800&auto=format' 
    },
    { 
      title: 'Fried Chicken', 
      time: '25 MIN', 
      cost: '$4.00', 
      desc: 'Crispy skin, juicy meat. A comfort classic for those long exam weeks and shared dinners. This simple yet flavor-packed Fried Chicken is the perfect dish to impress your friends without breaking a sweat in the kitchen. The secret lies in the marinade, ensuring every bite is full of goodness.', 
      img: 'https://images.unsplash.com/photo-1562967914-608f82629710?q=80&w=800&auto=format' 
    },
    { 
      title: 'Egg Sandwich', 
      time: '08 MIN', 
      cost: '$1.00', 
      desc: 'Creamy filling with a hint of black pepper on perfectly toasted bread. It\'s a quick morning fix for late starts and busy schedules. With its protein-packed egg filling, this sandwich keeps you full and energized throughout the day. It\'s the epitome of a simple yet satisfying meal.', 
      img: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?q=80&w=800&auto=format' 
    },
    { 
      title: 'Simple Pasta', 
      time: '15 MIN', 
      cost: '$3.00', 
      desc: 'Al dente pasta tossed in fresh olive oil, garlic, and cherry tomatoes. Minimal effort, maximum flavor. This Simple Pasta is your go-to dish for a sophisticated meal on a student budget. It\'s versatile, quick to prepare, and a guaranteed crowd-pleaser for any occasion.', 
      img: 'https://images.unsplash.com/photo-1551183053-bf91a1d81141?q=80&w=800&auto=format' 
    }
  ];

  return (
    <motion.div 
      className="recipes-container"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8 }}
    >
      {/* BACKGROUND DECOR */}
      <div className="absolute top-[20%] left-[5%] w-32 h-32 rounded-full bg-brand-pink/30 blur-2xl -z-10 animate-bubble"></div>
      <div className="absolute top-[60%] right-[10%] w-48 h-48 rounded-full bg-brand-muted/20 blur-3xl -z-10 animate-bubble" style={{ animationDelay: '2s' }}></div>

      <header className="recipes-hero">
        <motion.div 
          className="hero-content-wrap"
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <span className="hero-sub">Welcome to Student Recipe —</span>
          <h1 className="hero-title">My recipes</h1>
          <p className="hero-description">
            A curated collection of soul-soothing dishes made for college survival. 
            Because being on a budget shouldn't mean compromising on taste.
          </p>

          <div className="hero-features-grid">
            {['Pocket Friendly', 'Quick & Easy', 'Aesthetic Vibes'].map((feature, i) => (
              <motion.div 
                key={i}
                className="feature-item"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 + (i * 0.1) }}
              >
                <span className="feature-icon">{i % 2 === 0 ? '✿' : '✧'}</span>
                <h4>{feature}</h4>
                <p>Designed specifically for the modern student lifestyle.</p>
              </motion.div>
            ))}
          </div>

          <div className="scroll-hint">
            <div className="scroll-line"></div>
            <span>Scroll to Explore</span>
          </div>
        </motion.div>
      </header>

      <section className="recipes-list">
        {recipeItems.map((item, index) => (
          <motion.div 
            key={index} 
            className="recipe-row"
            initial={{ opacity: 0, y: 100 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <div className="recipe-image-side">
              <div className="recipe-image-frame shadow-2xl shadow-brand-rose/5">
                <img src={item.img} alt={item.title} />
              </div>
              <div className="image-tag">SELECTED RECIPE — 0{index+1}</div>
            </div>
            
            <div className="recipe-text-side">
              <div className="recipe-index-wrap">
                <span className="recipe-index">0{index + 1}</span>
                <span className="text-[10px] font-extrabold uppercase tracking-[0.3em] text-brand-rose">Chapter One</span>
              </div>
              <motion.h3
                initial={{ x: index % 2 === 0 ? 20 : -20, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
              >
                {item.title}
              </motion.h3>
              <p className="recipe-desc-long">{item.desc}</p>
              
              <div className="recipe-info-extended">
                <div className="info-item">
                  <span className="info-label">Prep time</span>
                  <span className="info-value">{item.time}</span>
                </div>
                <div className="info-item">
                  <span className="info-label">Budget</span>
                  <span className="info-value">{item.cost}</span>
                </div>
                <div className="info-item">
                  <span className="info-label">Difficulty</span>
                  <span className="info-value italic font-serif text-lg">Easy</span>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </section>
    </motion.div>
  );
}