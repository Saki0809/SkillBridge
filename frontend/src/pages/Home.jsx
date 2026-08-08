import React from 'react';
import { Link } from 'react-router-dom';
import { Target, Zap, ShieldCheck, ArrowRight } from 'lucide-react';

const FeatureCard = ({ icon: Icon, title, description, bgClass, text3dClass }) => (
  <div className="relative group p-8">
    {/* Clipped background layer */}
    <div className={`absolute inset-0 ink-border-thick ${bgClass} clip-panel z-0`} />
    
    {/* Breakout icon */}
    <div className="absolute -top-10 -left-6 bg-white w-20 h-20 ink-border flex items-center justify-center shadow-[6px_6px_0px_0px_var(--color-ink-black)] group-hover:scale-110 transition-transform z-20 rotate-6">
      <Icon className="w-12 h-12 text-[#0c0c0c]" strokeWidth={2.5} />
    </div>
    
    <div className="mt-6 relative z-10">
      <h3 className={`font-bangers text-4xl mb-4 uppercase tracking-wider text-white ${text3dClass} leading-none`}>{title}</h3>
      <p className="font-bold text-xl leading-relaxed text-[#0c0c0c] bg-white/90 p-4 ink-border clip-panel-alt">{description}</p>
    </div>
  </div>
);

const Home = () => {
  return (
    <div className="min-h-[calc(100vh-80px)] flex flex-col pt-12 pb-24 relative overflow-x-hidden">
      
      {/* Background massive typography */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute top-20 left-[-5%] text-[#e23636]/20 font-bangers text-[20vw] leading-none -rotate-12">
          BAM!
        </div>
        <div className="absolute bottom-10 right-[-5%] text-[#f7bf00]/20 font-bangers text-[15vw] leading-none rotate-6">
          SMASH!
        </div>
      </div>

      {/* Hero Section */}
      <div className="text-center max-w-6xl mx-auto mb-32 relative z-10 px-4 mt-24">
        
        {/* Overlapping dramatic title */}
        <h1 className="text-6xl md:text-9xl font-bangers tracking-wider text-white uppercase leading-[0.8] text-3d-red relative z-20 transform -rotate-2 scale-110">
          BRIDGING SKILLS WITH <span className="text-[#f7bf00] text-3d-gold block mt-4 rotate-2">OPPORTUNITIES!</span>
        </h1>

        {/* Irregular framing */}
        <div className="bg-[#f4f4f4] ink-border-thick p-10 md:p-16 pt-16 md:pt-20 marvel-shadow-red relative clip-diagonal -mt-8 md:-mt-12">
          
          <div className="bg-[#0b2242] text-white p-6 md:p-8 ink-border clip-panel-alt mb-10 max-w-4xl mx-auto marvel-shadow relative z-10">
            <p className="text-2xl md:text-3xl font-bold leading-snug">
              Stop relying on boring resumes. Match with the right squads based on your actual powers and projects. Hiring made faster, fairer, and skill-focused!
            </p>
          </div>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-8 mt-12 relative z-30">
            <Link 
              to="/register" 
              className="w-full sm:w-auto font-bangers text-3xl tracking-wider uppercase bg-[#e23636] text-white ink-border marvel-shadow marvel-button px-10 py-5 flex items-center justify-center gap-4 transform -rotate-2"
            >
              FIND A MISSION
              <ArrowRight className="w-8 h-8" strokeWidth={4} />
            </Link>
            <Link 
              to="/register?type=employer" 
              className="w-full sm:w-auto font-bangers text-3xl tracking-wider uppercase bg-[#f7bf00] text-[#0c0c0c] ink-border marvel-shadow marvel-button px-10 py-5 flex items-center justify-center transform rotate-2"
            >
              ASSEMBLE A TEAM
            </Link>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="grid md:grid-cols-3 gap-12 md:gap-8 relative z-10 max-w-7xl mx-auto px-4 w-full mt-10">
        <div className="transform md:-translate-y-12">
          <FeatureCard 
            icon={Target}
            title="PRECISION MATCHING!"
            description="We analyze your arsenal and map them directly to HQ requirements without standard resume bias."
            bgClass="bg-[#e23636]"
            text3dClass="text-3d-red"
          />
        </div>
        <div className="transform md:translate-y-8">
          <FeatureCard 
            icon={Zap}
            title="LIGHTNING FAST!"
            description="No more reading thousands of dossiers. See match percentages instantly. POW!"
            bgClass="bg-[#0b2242]"
            text3dClass="text-3d-white"
          />
        </div>
        <div className="transform md:-translate-y-4">
          <FeatureCard 
            icon={ShieldCheck}
            title="FAIR & TRANSPARENT!"
            description="Got the powers? You get the interview. BAM! No more 'lack of experience' rejections."
            bgClass="bg-[#f7bf00]"
            text3dClass="text-3d-gold"
          />
        </div>
      </div>
    </div>
  );
};

export default Home;
