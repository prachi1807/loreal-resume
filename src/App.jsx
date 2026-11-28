import React, { useState, useEffect, useRef } from 'react';
import { X, Sparkles, Snowflake, Volume2, VolumeX } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function App() {
  const [isRevealed, setIsRevealed] = useState(false);
  const [selectedBox, setSelectedBox] = useState(null);
  const [showCoverText, setShowCoverText] = useState(true);
  
  const [isPlaying, setIsPlaying] = useState(true);
  const [snowflakes, setSnowflakes] = useState([]);
  const audioRef = useRef(null);

  // Festive Box Decorations (Santas, Trees, Mistletoes, etc.)
  const holidayEmojis = ['🎄', '🎅', '🦌', '⛄', '🎁', '🔔', '🌿', '🛷', '🤶', '🌟', '🎄', '🎁'];

  useEffect(() => {
    // Generate a heavier, more dynamic snowfall
    const flakes = Array.from({ length: 50 }).map((_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 5,
      duration: Math.random() * 4 + 4, // 4 to 8 seconds fall time for a more visible blizzard
      size: Math.random() * 16 + 10, // 10px to 26px
      opacity: Math.random() * 0.5 + 0.3,
    }));
    setSnowflakes(flakes);

    if (audioRef.current) {
      audioRef.current.play().catch(() => {
        setIsPlaying(false);
      });
    }
  }, []);

  const boxes = [
    { id: 1, day: '01', gridClass: 'col-start-1 col-span-2 row-start-1 row-span-2', title: 'Coastal Roots & Calculated Chaos', text: 'Born in South Goa but raised in the Mumbai hustle, I’m a coastal soul fueled entirely by vada pav. As the designated eldest daughter, I am a walking paradox: a little clumsy, yet terrifyingly organized. I carry the weight of the world like there’s a trophy at the finish line, but I’m a total softie at heart. My family is my universe. My ideal Friday night? Staying in, cooking a feast, or aggressively scrolling Zomato for 45 minutes to find the perfect meal. I’ve always had massive wanderlust, and I\'m finally packing for my first independent trip across Europe. If you interview me, there is a 100% chance I will tell you all about it.' },
    { id: 2, day: '02', gridClass: 'col-start-3 col-span-1 row-start-1 row-span-1', title: 'From Codebases to Cardboard Boxes', text: 'I have a confession: every winter, I fall down a massive rabbit hole of beauty advent calendar unboxing videos. It is a total obsession. But recently, my background hijacked the experience. After spending three years as a software engineer architecting backend systems for platforms like Tira, Jiomart and Fynd Platform; I decided to look under the hood. I realized these calendars aren\'t just cute holiday gifts; they are a terrifying, beautiful supply chain masterpiece of global sourcing and precision kitting. That fascination is exactly why I built this. I decided to pack my life story, my career pivot, and my obsession with physical logistics into these 12 virtual boxes.' },
    { id: 3, day: '03', gridClass: 'col-start-4 col-span-1 row-start-1 row-span-1', title: 'The Stage, The Mat & The Court', text: 'My life before engineering was a masterclass in extracurriculars. First public speech at age six? Done. Starring as a grandma in the school play at ten? Nailed it. I briefly attempted Bharatnatyam before realizing I preferred combat, swapping the ghungroos for a Taekwondo uniform. I gave it 4.5 years, becoming a state-level Blue-1 belt before serious academics forced me off the mat. But my body refused to quit. I pivoted to district-level swimming until JEE prep took over, found my rhythm in the gym six years ago, and recently took up volleyball at SPJIMR - where I am now the vice-captain. Whether it’s the mat, the gym, or the court, discipline is just how I operate.' },
    { id: 4, day: '04', gridClass: 'col-start-5 col-span-1 row-start-1 row-span-1', title: 'Engineering by Genetics & Curiosity', text: 'I blame my electrical engineer dad for my natural pull toward the field, but the exact major was my own doing. After surviving JEE prep on a steady diet of Math and Chemistry, I pivoted to Computer Engineering at Atharva College of Engineering in Mumbai. I looked at computers as fascinating magic boxes, and I simply couldn\'t resist the urge to tear them apart and see how the trick was done. That deep-rooted curiosity carried me through four years of engineering, right up to graduating 3rd in my batch.' },
    { id: 5, day: '05', gridClass: 'col-start-3 col-span-1 row-start-2 row-span-1', title: 'My First Job: The Beauty Backend', text: 'My official first job out of college was Backend Engineer, which is just a fancy way of saying I was the bouncer for the digital beauty supply chain. At Fynd, I built the architecture that powered platforms like Tira. While customers were obsessing over the front-end aesthetics, I was in the backend ensuring the unified payment engines didn\'t collapse during a midnight flash sale. I spent three years making sure the digital cart worked flawlessly. I already know how to orchestrate the software; now I am ready to orchestrate the warehouses.'},
    { id: 6, day: '06', gridClass: 'col-start-4 col-span-2 row-start-2 row-span-1', title: 'The Quarter-Life Pivot', text: 'I loved deconstructing the magic box, and for three years at Fynd, I had a blast building backend systems for millions of users. But eventually, I looked up from my dual monitors and realized something crucial: I didn\'t just want to write the code; I wanted to dictate the business logic behind it. Why are we building this? How does it fit into the physical supply chain? To answer that, I had to zoom out. So, I traded my comfortable developer salary and IDE for case studies, chaos, and an MBA at SPJIMR.'  },
    { id: 7, day: '07', gridClass: 'col-start-1 col-span-1 row-start-3 row-span-2', title: 'The Triplets: My Strengths', text: 'If you look under the hood of how I operate, you will find three core engines: communication, empathy, and absolute ownership. I pride myself on speaking clearly and cutting through the noise, whether I am talking to a developer or a board member. I treat people as my greatest asset, actively putting myself in their shoes to build genuine trust. But most importantly, I take end-to-end ownership. I don’t just submit my deliverables and log off; I bring the whole team together, align the moving parts, and ruthlessly drive the project across the finish line.' },
    { id: 8, day: '08', gridClass: 'col-start-2 col-span-1 row-start-3 row-span-1', title: 'Scope for Improvement', text: 'For a long time, my biggest weakness was being dangerously over-optimistic about my own bandwidth. Because I love taking ownership, I found it incredibly difficult to say "no" to new responsibilities or aggressive deadlines. I would blindly agree to help, only to realize later that I hadn\'t properly calculated the effort involved. I’ve had to actively rewire this habit. Now, before I commit, I hit pause. I audit my current plate, assess the actual logistical effort required, and make a calculated decision. I’ve realized that to consistently deliver flawless work, you have to be fiercely protective of your capacity.' },
    { id: 9, day: '09', gridClass: 'col-start-2 col-span-1 row-start-4 row-span-1', title: 'The Anatomy of Beauty', text: 'If you ask me to define beauty, my answer has nothing to do with a mirror. Beauty is confidence. It is the aura of someone who carries themselves with absolute certainty. There is nothing more magnetic than a person who can walk into a room, command attention effortlessly, and still treat every single person they interact with with genuine humility and warmth. It is the rare ability to own your space without ever being rude about it.' },
    { id: 10, day: '10', gridClass: 'col-start-3 col-span-2 row-start-3 row-span-2', title: 'The Holy Grail: Kérastase', text: 'Back in 2021, the Kérastase Genesis Anti-Hair Fall Daily Scalp Serum rescued me from severe hair fall and became my ultimate holy grail. But what made me a true loyalist was learning about the brand\'s history as a pioneer in scalp care. I relate to Kérastase the most because they don\'t just sell aesthetics; they sell science-backed efficacy. They are one of the rare brands that genuinely deliver on every single claim they make. I respect a brand that takes its formulas - and its consumers\' trust - that seriously.' },
    { id: 11, day: '11', gridClass: 'col-start-5 col-span-1 row-start-3 row-span-1', title: 'The Full-Stack Fit', text: 'We have almost reached the final box, so here is the ultimate pitch: I am the perfect fit because I don\'t just think in terms of traditional logistics; I think in systems. I bring the analytical rigor of a backend software engineer, the strategic execution of an SPJIMR MBA, and a genuine obsession with the beauty industry. I know how to handle complex data, build scalable workflows, and can take end-to-end ownership of a product\'s journey from the warehouse to the consumer\'s hands. I built this calendar to prove that I don\'t just want a job at L\'Oréal - I want to orchestrate the magic behind your supply chain' },
    { id: 12, day: '12', gridClass: 'col-start-5 col-span-1 row-start-4 row-span-1', title: 'The L\'Oréal Bet', text: 'I’ve unpacked everything about myself in the last 11 boxes, but my L\'Oréal chapter is currently unwritten. It’s an empty box waiting for you to take a bet on me. I have the tech background, the MBA strategy, and the absolute drive to execute flawlessly. Give me an interview opportunity, and I promise I will not let you down. Let’s build something great.' }
  ];

  const toggleMusic = () => {
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }
    setIsPlaying(!isPlaying);
  };

  const handleReveal = () => {
    if (!isPlaying && audioRef.current) {
      audioRef.current.play()
        .then(() => setIsPlaying(true))
        .catch((err) => console.log("Audio still blocked:", err));
    }
    setShowCoverText(false);
    setTimeout(() => setIsRevealed(true), 400); 
  };

  const handleReset = () => {
    setIsRevealed(false);
    setTimeout(() => setShowCoverText(true), 1000); 
  };

  const handleBoxClick = (e, box) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (rect.left + rect.width / 2) / window.innerWidth;
    const y = (rect.top + rect.height / 2) / window.innerHeight;
    
    setSelectedBox(box);
    
    try {
      confetti({
        particleCount: 150,
        spread: 80,
        origin: { x, y },
        colors: ['#D4AF37', '#FFFFFF', '#8C1C2A', '#0F5132'] // Added a festive green to the confetti
      });
    } catch (err) {}
  };

  return (
    // Added a rich radial gradient for a more magical background instead of flat color
    <div className="relative w-screen h-screen overflow-hidden bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#5e121b] to-[#2a060a] text-gray-900 font-sans select-none">
      
      <audio ref={audioRef} src="/music.mp3" autoPlay loop />

      {/* SNOWFALL CSS INJECTION */}
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes snowfall {
          0% { transform: translateY(-10vh) translateX(0) rotate(0deg); opacity: 0; }
          10% { opacity: 1; }
          90% { opacity: 1; }
          100% { transform: translateY(110vh) translateX(30px) rotate(360deg); opacity: 0; }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
      `}} />

      {/* MUSIC TOGGLE BUTTON */}
      <button 
        onClick={toggleMusic}
        className="absolute bottom-6 right-6 z-50 bg-[#8C1C2A]/90 backdrop-blur-md px-5 py-3 rounded-full text-xs font-bold tracking-widest uppercase text-[#D4AF37] shadow-[0_0_15px_rgba(212,175,55,0.3)] border border-[#D4AF37]/50 transition-all duration-300 hover:bg-white hover:text-[#8C1C2A] flex items-center gap-2 hover:scale-105"
      >
        {isPlaying ? <Volume2 size={18} /> : <VolumeX size={18} />}
        {isPlaying ? 'Music On' : 'Music Off'}
      </button>

      {/* BACKGROUND CALENDAR GRID */}
      <div className="absolute inset-0 p-4 md:p-8 grid grid-cols-5 grid-rows-4 gap-[6px] h-full w-full">
        {boxes.map((box, index) => (
          <div 
            key={box.id}
            onClick={(e) => handleBoxClick(e, box)}
            className={`relative bg-[#fdfbf7] flex flex-col items-center justify-center cursor-pointer group transition-all duration-500 hover:bg-[#8C1C2A] overflow-hidden shadow-lg hover:shadow-2xl hover:-translate-y-1 ${box.gridClass}`}
          >
            {/* Drawer Pull */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-10 h-3 bg-[#3A0A10] rounded-b-full opacity-40 group-hover:bg-[#D4AF37] group-hover:opacity-100 transition-all duration-300"></div>
            
            {/* Festive border inlay */}
            <div className="absolute inset-2 border-2 border-dashed border-[#D4AF37]/20 group-hover:border-[#D4AF37]/80 group-hover:border-solid pointer-events-none transition-all duration-500 rounded-sm"></div>
            
            {/* CHRISTMAS FUN: Random holiday emojis in the top left corner */}
            <span className="absolute top-3 left-3 text-2xl md:text-3xl opacity-60 group-hover:opacity-100 group-hover:scale-125 group-hover:rotate-12 transition-all duration-300 drop-shadow-md">
              {holidayEmojis[index % holidayEmojis.length]}
            </span>

            <span className={`font-serif font-bold text-[#8C1C2A] group-hover:text-white transition-colors drop-shadow-sm z-10 ${box.gridClass.includes('span-2') ? 'text-7xl' : 'text-5xl'}`}>
              {box.day}
            </span>

            {/* Extra Sparkle on large boxes */}
            {box.gridClass.includes('span-2') && (
              <Sparkles className="absolute bottom-4 right-4 text-[#D4AF37]/40 w-8 h-8 group-hover:text-[#D4AF37] animate-pulse transition-colors" />
            )}
          </div>
        ))}
      </div>

      {/* CLOSE BUTTON */}
      <button 
        onClick={handleReset}
        className={`absolute top-6 left-6 z-50 bg-white/95 backdrop-blur px-6 py-3 rounded-full text-xs font-bold tracking-widest uppercase text-[#8C1C2A] shadow-xl border border-[#D4AF37] transition-all duration-700 hover:bg-[#8C1C2A] hover:text-white hover:scale-105 ${isRevealed ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-10 pointer-events-none'}`}
      >
        ← Close Calendar
      </button>

      {/* FIXED: DYNAMIC SNOWFLAKES (z-[45] ensures it renders ON TOP of the red doors but behind modals) */}
      <div className={`absolute inset-0 z-[45] pointer-events-none transition-opacity duration-1000 ${showCoverText ? 'opacity-100' : 'opacity-0'}`}>
        {snowflakes.map((flake) => (
          <div
            key={flake.id}
            // CHANGED: text-white is now text-white/30 and drop-shadow is much softer
            className="absolute top-[-10vh] pointer-events-none text-white/30 drop-shadow-[0_0_2px_rgba(255,255,255,0.3)]"
            style={{
              left: `${flake.left}vw`,
              animation: `snowfall ${flake.duration}s linear ${flake.delay}s infinite`,
              opacity: flake.opacity,
            }}
          >
            <Snowflake size={flake.size} />
          </div>
        ))}
      </div>

      {/* COVER TEXT AND ABOUT SECTIONS */}
      <div 
        className={`absolute inset-0 z-40 flex flex-col items-center justify-center transition-opacity duration-700 ${showCoverText ? 'opacity-100' : 'opacity-0'}`}
        style={{ pointerEvents: showCoverText ? 'auto' : 'none' }}
      >
        <div className="flex items-center gap-3 mb-6 text-[#D4AF37] animate-[float_4s_ease-in-out_infinite]">
          <span className="text-2xl">✨</span>
          <h2 className="tracking-[0.35em] text-sm font-bold uppercase drop-shadow-md">Holiday Exclusive</h2>
          <span className="text-2xl">✨</span>
        </div>
        
        <h1 className="text-7xl md:text-8xl lg:text-9xl font-serif text-white font-bold mb-4 tracking-tight drop-shadow-[0_5px_15px_rgba(0,0,0,0.4)] text-center">
          Prachi <span className="text-[#D4AF37] italic font-light mx-2">x</span> L'Oréal
        </h1>
        
        <p className="text-[#D4AF37] font-serif text-3xl md:text-4xl mb-12 tracking-wide text-center drop-shadow-md">
          2026 Hiring Advent Calendar
        </p>

        {/* About Sections Side by Side */}
        <div className="flex flex-col md:flex-row gap-8 mb-12 px-8 w-full max-w-5xl">
          <div className="flex-1 bg-[#8C1C2A]/85 backdrop-blur-md border-2 border-[#D4AF37]/60 rounded-xl p-8 shadow-[0_0_30px_rgba(140,28,42,0.6)] text-center relative overflow-hidden">
            <span className="absolute -top-4 -right-4 text-6xl opacity-20">🎁</span>
            <h3 className="text-[#D4AF37] font-serif text-2xl font-bold mb-4 relative z-10">Welcome to my Calendar</h3>
            <p className="text-white/95 text-base leading-relaxed relative z-10">
              This advent calendar ties together my life story outside of what I'd generally mention on LinkedIn or maybe say in my TMAY. This is a much more detailed version and you are in for an absolute treat.
            </p>
          </div>
          
          <div className="flex-1 bg-[#8C1C2A]/85 backdrop-blur-md border-2 border-[#D4AF37]/60 rounded-xl p-8 shadow-[0_0_30px_rgba(140,28,42,0.6)] text-center relative overflow-hidden">
             <span className="absolute -bottom-4 -left-4 text-6xl opacity-20">🎄</span>
            <h3 className="text-[#D4AF37] font-serif text-2xl font-bold mb-4 relative z-10">How to Unbox</h3>
            <p className="text-white/95 text-base leading-relaxed relative z-10">
              I have meticulously planned this delivery. For the best experience, it is highly advisable to open the boxes in chronological order. Sit back, start with the box numbered 1, and let me surprise you.
            </p>
          </div>
        </div>

        <button 
          onClick={handleReveal}
          className="bg-gradient-to-r from-[#D4AF37] to-[#F3E5AB] text-[#8C1C2A] px-12 py-5 rounded-full font-bold tracking-[0.2em] text-sm uppercase hover:scale-110 transition-all duration-300 shadow-[0_0_40px_rgba(212,175,55,0.6)] flex items-center gap-3 border-2 border-white/20"
        >
          <span className="text-2xl">🦌</span>Unbox The Magic <span className="text-2xl">🎅</span>
        </button>

        {/* FOOTER DISCLAIMER */}
        <div className="absolute bottom-10 text-white/50 text-[10px] md:text-xs font-light tracking-widest text-center px-4 w-full pointer-events-none uppercase">
          Original concept and storyboarding done by Prachi Chodankar. Developed with help from Gemini.
        </div>

      </div>

      {/* SEAMLESS SPLIT DOORS */}
      <div className="absolute inset-0 flex z-30" style={{ pointerEvents: 'none' }}>
        <div className={`relative w-1/2 h-full bg-[#8C1C2A] shadow-[20px_0_50px_rgba(0,0,0,0.5)] transition-transform duration-1000 ease-in-out ${isRevealed ? '-translate-x-full' : 'translate-x-0'}`}>
          <div className="absolute top-6 left-6 bottom-6 right-0 border-t-2 border-l-2 border-b-2 border-[#D4AF37]/60 pointer-events-none"></div>
        </div>
        <div className={`relative w-1/2 h-full bg-[#8C1C2A] shadow-[-20px_0_50px_rgba(0,0,0,0.5)] transition-transform duration-1000 ease-in-out ${isRevealed ? 'translate-x-full' : 'translate-x-0'}`}>
          <div className="absolute top-6 left-0 bottom-6 right-6 border-t-2 border-r-2 border-b-2 border-[#D4AF37]/60 pointer-events-none"></div>
        </div>
      </div>

      {/* BOX OPEN MODAL */}
      {selectedBox && (
        <div className="absolute inset-0 z-[60] flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm transition-all duration-300">
          <div className="bg-white w-full max-w-6xl max-h-[90vh] overflow-y-auto rounded-xl shadow-2xl border-4 border-[#D4AF37] flex flex-col md:flex-row relative animate-in zoom-in-95 duration-300">

            <button 
              onClick={() => setSelectedBox(null)}
              className="absolute top-4 right-4 text-gray-400 hover:text-[#8C1C2A] z-10 bg-white/80 rounded-full p-1 transition-colors"
            >
              <X size={24} />
            </button>

            {/* PRODUCT IMAGE SIDE */}
            <div className="w-full md:w-1/2 bg-[#FFFDF8] p-6 lg:p-10 flex flex-col items-center justify-center border-b md:border-b-0 md:border-r border-[#E8E6E1] relative">
              
              {/* Added a subtle festive background watermark to the image side */}
              <Snowflake className="absolute top-10 left-10 text-[#D4AF37]/5" size={120} />
              
              <img 
                src={`/images/${selectedBox.id}.png`}
                alt={selectedBox.title}
                className="max-h-[70vh] w-auto max-w-full shadow-2xl bg-white rounded-xl p-3 md:p-4 hover:scale-[1.02] transition-transform mx-auto relative z-10"
                onError={(e) => {
                  e.target.src = 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=400';
                }}
              />
            </div>

            {/* STORY SIDE */}
            <div className="w-full md:w-1/2 p-12 flex flex-col justify-center bg-[#8C1C2A] relative overflow-hidden">
              {/* Giant faint number in the background for design flair */}
              <span className="absolute -bottom-10 -right-10 text-[250px] font-serif text-white/5 font-bold pointer-events-none">
                {selectedBox.day}
              </span>

              <div className="flex items-center gap-4 mb-4 relative z-10">
                <span className="text-6xl font-serif text-[#D4AF37]">{selectedBox.day}</span>
                <div className="h-[2px] flex-grow bg-gradient-to-r from-[#D4AF37]/80 to-transparent"></div>
              </div>
              <h3 className="text-3xl font-serif text-white mb-6 leading-tight relative z-10 drop-shadow-md">{selectedBox.title}</h3>
              <p className="text-white/95 leading-relaxed text-base font-light whitespace-pre-wrap relative z-10">
                {selectedBox.text}
              </p>
            </div>
            
          </div>
        </div>
      )}
    </div>
  );
}