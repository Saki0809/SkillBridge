import React from 'react';
import { BarChart2, Eye, TrendingUp, Users, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

const Insights = () => {
  return (
    <div className="max-w-[1200px] w-full mx-auto px-4 pb-16 mt-8 relative z-10">
      <div className="flex items-center gap-4 mb-12">
        <Link to="/feed" className="bg-[#f4f4f4] text-[#0c0c0c] ink-border p-3 hover:bg-[#e23636] hover:text-white transition-colors">
          <ArrowLeft size={24} />
        </Link>
        <h1 className="font-bangers text-5xl md:text-6xl text-white uppercase text-3d-white transform rotate-1">
          NETWORK INSIGHTS
        </h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
        {/* Stat Card 1 */}
        <div className="bg-[#0b2242] p-8 ink-border-thick marvel-shadow-white clip-panel text-white">
          <div className="flex justify-between items-start mb-4">
            <Eye size={40} className="text-[#f7bf00]" />
            <span className="font-bangers text-2xl text-[#f7bf00]">+24%</span>
          </div>
          <h2 className="font-bold text-xl text-gray-300 uppercase mb-2">Profile Views</h2>
          <p className="font-bangers text-6xl">1,402</p>
        </div>

        {/* Stat Card 2 */}
        <div className="bg-[#e23636] p-8 ink-border-thick marvel-shadow clip-diagonal text-white">
          <div className="flex justify-between items-start mb-4">
            <TrendingUp size={40} className="text-white" />
            <span className="font-bangers text-2xl text-[#0c0c0c]">+12%</span>
          </div>
          <h2 className="font-bold text-xl text-gray-200 uppercase mb-2">Transmission Reach</h2>
          <p className="font-bangers text-6xl">8,930</p>
        </div>

        {/* Stat Card 3 */}
        <div className="bg-[#f7bf00] p-8 ink-border-thick marvel-shadow-red clip-panel-alt text-[#0c0c0c]">
          <div className="flex justify-between items-start mb-4">
            <Users size={40} className="text-[#e23636]" />
            <span className="font-bangers text-2xl text-[#e23636]">+5</span>
          </div>
          <h2 className="font-bold text-xl text-gray-800 uppercase mb-2">New Allies</h2>
          <p className="font-bangers text-6xl">342</p>
        </div>
      </div>

      <div className="bg-white ink-border-thick p-8 marvel-shadow">
        <div className="flex items-center gap-3 mb-8 border-b-4 border-[#0c0c0c] pb-4">
          <BarChart2 size={32} className="text-[#0c0c0c]" />
          <h2 className="font-bangers text-4xl uppercase text-[#0c0c0c]">Engagement Graph</h2>
        </div>
        
        <div className="h-64 flex items-end gap-2 sm:gap-4 px-4 pb-4">
          {[40, 70, 45, 90, 60, 100, 85].map((height, i) => (
            <div key={i} className="flex-1 flex flex-col items-center gap-4 group">
              <div 
                className="w-full bg-[#0c0c0c] ink-border relative group-hover:bg-[#e23636] transition-colors duration-300"
                style={{ height: `${height}%` }}
              >
                {/* Tooltip */}
                <div className="absolute -top-12 left-1/2 transform -translate-x-1/2 bg-[#f7bf00] font-bangers text-xl px-2 py-1 ink-border opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-10">
                  {height * 10} VIEWS
                </div>
              </div>
              <span className="font-bold text-sm uppercase text-[#0c0c0c]">Day {i+1}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Insights;
