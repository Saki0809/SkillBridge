import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { User, Building, Search, UserMinus, UserPlus } from 'lucide-react';

const MOCK_FOLLOWERS = [
  { id: 101, type: 'candidate', name: 'Alex Chen', role: 'Full Stack Dev', skills: ['REACT', 'NODE.JS'], img: null },
  { id: 102, type: 'employer', name: 'TechNova', role: 'Software Solutions', skills: ['ENGINEERING', 'ENTERPRISE'], img: null },
  { id: 103, type: 'candidate', name: 'Elena Rodriguez', role: 'UX Designer', skills: ['FIGMA', 'PROTOTYPING'], img: null }
];

const MOCK_FOLLOWING = [
  { id: 201, type: 'employer', name: 'Global Solutions', role: 'Tech Consulting', skills: ['CLOUD', 'DATA'], img: null },
  { id: 202, type: 'candidate', name: 'David Smith', role: 'Data Scientist', skills: ['PYTHON', 'MACHINE LEARNING'], img: null },
  { id: 203, type: 'candidate', name: 'Sarah Jenkins', role: 'Frontend Engineer', skills: ['TYPESCRIPT', 'REACT'], img: null },
  { id: 204, type: 'employer', name: 'Innovate AI', role: 'AI Research', skills: ['NEURAL NETS', 'NLP'], img: null }
];

const Connections = () => {
  const [activeTab, setActiveTab] = useState('following'); // 'following' or 'followers'
  const [searchQuery, setSearchQuery] = useState('');
  
  // Local state for toggling follows
  const [followingList, setFollowingList] = useState(MOCK_FOLLOWING);
  const [followersList, setFollowersList] = useState(MOCK_FOLLOWERS);

  const handleUnfollow = (id) => {
    setFollowingList(prev => prev.filter(user => user.id !== id));
  };

  const handleFollowBack = (user) => {
    if (!followingList.find(f => f.id === user.id)) {
      setFollowingList(prev => [...prev, user]);
    }
  };

  const displayedUsers = (activeTab === 'following' ? followingList : followersList).filter(user => 
    user.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    user.role.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="max-w-5xl mx-auto space-y-10 pb-16 mt-8 relative z-10 px-2">
      
      {/* Background Graphic */}
      <div className="absolute top-20 -right-32 text-[#f7bf00]/10 font-bangers text-[15vw] leading-none pointer-events-none rotate-12 z-0 hidden lg:block">
        ALLIES
      </div>

      <div className="text-center relative z-10">
        <h1 className="font-bangers text-6xl md:text-7xl text-white uppercase text-3d-red transform rotate-2 inline-block">
          ALLIES & RIVALS
        </h1>
      </div>

      {/* Tabs */}
      <div className="flex flex-col md:flex-row gap-6 relative z-10">
        <div className="flex w-full md:w-auto">
          <button 
            onClick={() => setActiveTab('following')}
            className={`flex-1 md:flex-none font-bangers text-3xl px-8 py-3 ink-border transition-all ${activeTab === 'following' ? 'bg-[#f7bf00] text-[#0c0c0c] marvel-shadow transform -translate-y-2' : 'bg-[#0c0c0c] text-white hover:bg-[#0b2242]'}`}
          >
            ALLIES (FOLLOWING)
            <span className="block text-sm font-bold opacity-80">{followingList.length} CONNECTED</span>
          </button>
          <button 
            onClick={() => setActiveTab('followers')}
            className={`flex-1 md:flex-none font-bangers text-3xl px-8 py-3 ink-border transition-all ${activeTab === 'followers' ? 'bg-[#e23636] text-white marvel-shadow transform -translate-y-2' : 'bg-[#0c0c0c] text-white hover:bg-[#0b2242]'}`}
          >
            WATCHERS (FOLLOWERS)
            <span className="block text-sm font-bold opacity-80">{followersList.length} OBSERVING</span>
          </button>
        </div>

        {/* Search */}
        <div className="flex-1 relative">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            <Search className="h-6 w-6 text-[#0c0c0c]" strokeWidth={3} />
          </div>
          <input
            type="text"
            placeholder="SEARCH NETWORK..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-white ink-border px-4 py-4 pl-12 font-bangers text-2xl tracking-wider focus:outline-none focus:bg-[#f4f4f4] text-[#0c0c0c] marvel-shadow-white transition-colors"
          />
        </div>
      </div>

      {/* List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 relative z-10">
        {displayedUsers.map(user => {
          const isFollowing = followingList.find(f => f.id === user.id);
          const isCandidate = user.type === 'candidate';

          return (
            <div key={user.id} className="bg-[#f4f4f4] ink-border-thick relative marvel-shadow clip-diagonal-reverse hover:marvel-shadow-red transition-all group flex flex-col h-full">
              
              {/* Type Badge */}
              <div className={`absolute -top-4 -right-4 text-white ink-border px-3 py-1 font-bangers text-xl transform rotate-6 shadow-[4px_4px_0px_0px_var(--color-ink-black)] z-20 ${isCandidate ? 'bg-[#0b2242]' : 'bg-[#e23636]'}`}>
                {isCandidate ? 'TALENT' : 'EMPLOYER'}
              </div>

              <div className="p-6 flex-grow flex items-start gap-4">
                <Link to={`/profile/${user.type}/${user.id}`} className="bg-[#0c0c0c] ink-border p-1 w-20 h-20 flex-shrink-0 flex items-center justify-center overflow-hidden hover:scale-105 transition-transform group-hover:-rotate-3 shadow-[4px_4px_0px_0px_white]">
                  {user.img ? (
                    <img src={user.img} alt={user.name} className="w-full h-full object-cover" />
                  ) : (
                    isCandidate ? <User className="text-white w-12 h-12" strokeWidth={2.5} /> : <Building className="text-white w-12 h-12" strokeWidth={2.5} />
                  )}
                </Link>

                <div className="flex-grow">
                  <Link to={`/profile/${user.type}/${user.id}`} className="font-bangers text-3xl text-[#0c0c0c] uppercase hover:text-[#e23636] leading-none block mb-1">
                    {user.name}
                  </Link>
                  <p className="font-bold text-gray-700 uppercase mb-2">{user.role}</p>
                  
                  <div className="flex flex-wrap gap-2">
                    {user.skills.map((skill, idx) => (
                      <span key={idx} className="bg-white text-[#0c0c0c] ink-border px-2 py-0.5 text-sm font-bangers tracking-wider shadow-[2px_2px_0px_0px_var(--color-ink-black)]">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Actions Footer */}
              <div className="bg-[#0c0c0c] p-4 mt-auto border-t-4 border-[#0c0c0c] flex justify-end">
                {activeTab === 'following' ? (
                  <button 
                    onClick={() => handleUnfollow(user.id)}
                    className="bg-[#e23636] text-white font-bangers text-xl px-4 py-2 ink-border hover:bg-white hover:text-[#e23636] transition-colors flex items-center gap-2"
                  >
                    <UserMinus size={20} /> DROP ALLY
                  </button>
                ) : (
                  isFollowing ? (
                    <span className="text-[#f7bf00] font-bangers text-xl flex items-center gap-2 border-2 border-[#f7bf00] px-4 py-2 border-dashed">
                       ALLY ADDED!
                    </span>
                  ) : (
                    <button 
                      onClick={() => handleFollowBack(user)}
                      className="bg-[#0b2242] text-white font-bangers text-xl px-4 py-2 ink-border hover:bg-[#f7bf00] hover:text-[#0c0c0c] transition-colors flex items-center gap-2"
                    >
                      <UserPlus size={20} /> ADD ALLY
                    </button>
                  )
                )}
              </div>

            </div>
          );
        })}

        {displayedUsers.length === 0 && (
          <div className="col-span-full text-center bg-[#0c0c0c] text-white ink-border-thick p-12 marvel-shadow clip-panel">
            <h2 className="font-bangers text-4xl uppercase text-3d-white mb-4">NO ONE FOUND IN SECTOR!</h2>
            <p className="font-bold">Try adjusting your search parameters.</p>
          </div>
        )}
      </div>

    </div>
  );
};

export default Connections;
