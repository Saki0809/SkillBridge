import React from 'react';
import { Archive, ArrowLeft, ShieldCheck, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';

const MOCK_ARCHIVES = [
  { id: 1, title: "Senior React Engineer", employer: "TechNova", status: "Offer Accepted", date: "Oct 2025" },
  { id: 2, title: "Frontend Developer", employer: "Globex Cloud", status: "Interviewing", date: "May 2025" },
  { id: 3, title: "UI/UX Designer", employer: "Acme Corp", status: "Offer Accepted", date: "Jan 2025" },
];

const Archives = () => {
  return (
    <div className="max-w-[1000px] w-full mx-auto px-4 pb-16 mt-8 relative z-10">
      <div className="flex items-center gap-4 mb-12">
        <Link to="/feed" className="bg-[#f4f4f4] text-[#0c0c0c] ink-border p-3 hover:bg-[#e23636] hover:text-white transition-colors">
          <ArrowLeft size={24} />
        </Link>
        <h1 className="font-bangers text-5xl md:text-6xl text-white uppercase text-3d-white transform rotate-1">
          PAST APPLICATIONS
        </h1>
      </div>

      <div className="bg-[#f4f4f4] ink-border-thick p-8 marvel-shadow clip-panel-alt">
        <div className="flex items-center gap-3 mb-8 border-b-4 border-[#0c0c0c] pb-4">
          <Archive size={32} className="text-[#0c0c0c]" />
          <h2 className="font-bangers text-4xl uppercase text-[#0c0c0c]">Application History</h2>
        </div>
        
        <div className="space-y-6">
          {MOCK_ARCHIVES.map(mission => (
            <div key={mission.id} className="bg-white text-[#0c0c0c] ink-border p-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 hover:bg-[#0c0c0c] hover:text-white group transition-colors">
              <div className="flex items-center gap-4">
                <div className="bg-[#f7bf00] p-3 ink-border flex items-center justify-center group-hover:-rotate-12 transition-transform">
                   {mission.status === 'Interviewing' ? <ShieldCheck className="text-[#0c0c0c]" size={28} /> : <Zap className="text-[#0c0c0c]" size={28} />}
                </div>
                <div>
                  <h3 className="font-bangers text-3xl uppercase tracking-wider">{mission.title}</h3>
                  <p className="font-bold text-gray-500 group-hover:text-gray-300 uppercase">{mission.employer}</p>
                </div>
              </div>
              <div className="flex flex-col items-end">
                <span className={`font-bangers text-2xl px-3 py-1 ink-border uppercase ${mission.status === 'Interviewing' ? 'bg-[#e23636] text-white' : 'bg-[#0b2242] text-white'}`}>
                  {mission.status}
                </span>
                <span className="font-bold text-sm mt-2">{mission.date}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Archives;
