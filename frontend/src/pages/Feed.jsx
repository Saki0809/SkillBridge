import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Camera, Send, User, Bookmark, Archive, BarChart2, MessageSquare, Plus, X, ChevronRight, ChevronLeft, Heart, Share2 } from 'lucide-react';
import api from '../api/axios';

const MOCK_STORIES = [
  { id: 1, name: "S. Jenkins", image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400" },
  { id: 2, name: "TechNova", image: "https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=400" },
  { id: 3, name: "M. Chen", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400" },
  { id: 4, name: "Globex", image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=400" },
  { id: 5, name: "Innovate AI", image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=400" },
];

const MOCK_DIRECTS = [
  { id: 1, name: "HR @ TechNova", status: "Active Now" },
  { id: 2, name: "Marcus Chen", status: "Active 1h ago" },
];

const MOCK_SUGGESTIONS = [
  { id: 1, name: "Acme Corp", type: "Employer" },
  { id: 2, name: "Dr. E. Brown", type: "Candidate" },
  { id: 3, name: "CyberDyne Systems", type: "Employer" },
];

const Feed = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  
  const [content, setContent] = useState('');
  const [imageFile, setImageFile] = useState(null);
  const [isPosting, setIsPosting] = useState(false);

  // New states for tabs functionality
  const [savedPosts, setSavedPosts] = useState([]);
  const [followedAllies, setFollowedAllies] = useState([]);
  const [likedPosts, setLikedPosts] = useState([]);
  const [viewFilter, setViewFilter] = useState('all'); // 'all' or 'saved'
  const [activeStory, setActiveStory] = useState(null);

  const fetchFeed = async () => {
    try {
      const res = await api.get('/social/posts/feed');
      setPosts(res.data);
      // Pre-populate dummy saved posts dynamically using actual post IDs
      if (res.data.length > 1) {
        setSavedPosts([res.data[0].id, res.data[1].id]);
      } else if (res.data.length === 1) {
        setSavedPosts([res.data[0].id]);
      }
    } catch (err) {
      console.error("Failed to fetch feed", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFeed();
  }, []);

  // Story Viewer Effect
  useEffect(() => {
    let timer;
    if (activeStory !== null) {
      // Auto advance or close story after 4 seconds
      timer = setTimeout(() => {
        const currentIndex = MOCK_STORIES.findIndex(s => s.id === activeStory.id);
        if (currentIndex < MOCK_STORIES.length - 1) {
          setActiveStory(MOCK_STORIES[currentIndex + 1]);
        } else {
          setActiveStory(null);
        }
      }, 4000);
    }
    return () => clearTimeout(timer);
  }, [activeStory]);

  const handlePost = async (e) => {
    e.preventDefault();
    if (!content.trim() && !imageFile) return;
    
    setIsPosting(true);
    try {
      let imageUrl = null;
      if (imageFile) {
        const formData = new FormData();
        formData.append('file', imageFile);
        const uploadRes = await api.post('/upload/profile-picture', formData, {
          headers: { 'Content-Type': 'multipart/form-data' }
        });
        imageUrl = uploadRes.data.url;
      }
      
      const postRes = await api.post('/social/posts', {
        content: content,
        image_url: imageUrl
      });
      
      setPosts([postRes.data, ...posts]);
      setContent('');
      setImageFile(null);
    } catch (err) {
      console.error("Failed to create post", err);
      alert("Failed to publish transmission.");
    } finally {
      setIsPosting(false);
    }
  };

  const toggleSave = (id) => {
    setSavedPosts(prev => prev.includes(id) ? prev.filter(pId => pId !== id) : [...prev, id]);
  };

  const toggleFollow = (id) => {
    setFollowedAllies(prev => prev.includes(id) ? prev.filter(aId => aId !== id) : [...prev, id]);
  };

  const toggleLike = (id) => {
    setLikedPosts(prev => prev.includes(id) ? prev.filter(pId => pId !== id) : [...prev, id]);
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[calc(100vh-200px)]">
        <div className="font-bangers text-6xl text-white bg-[#0c0c0c] ink-border p-6 marvel-shadow transform rotate-2 animate-pulse">
          INTERCEPTING TRANSMISSIONS...
        </div>
      </div>
    );
  }

  const displayedPosts = viewFilter === 'saved' ? posts.filter(post => savedPosts.includes(post.id)) : posts;

  return (
    <>
      {/* STORY VIEWER MODAL */}
      {activeStory && (
        <div className="fixed inset-0 z-[100] bg-black/95 flex flex-col items-center justify-center backdrop-blur-sm">
          {/* Progress Bar */}
          <div className="absolute top-4 left-4 right-4 h-1 flex gap-2">
            {MOCK_STORIES.map((s, idx) => {
               const activeIdx = MOCK_STORIES.findIndex(st => st.id === activeStory.id);
               return (
                 <div key={s.id} className="flex-1 bg-white/20 h-full rounded-full overflow-hidden">
                   <div 
                     className={`h-full bg-white transition-all duration-[4000ms] ease-linear ${idx < activeIdx ? 'w-full' : (idx === activeIdx ? 'w-full animate-[progress_4s_linear]' : 'w-0')}`}
                   />
                 </div>
               )
            })}
          </div>

          <button onClick={() => setActiveStory(null)} className="absolute top-8 right-8 text-white hover:text-[#e23636] transition-colors z-50">
             <X size={40} />
          </button>
          
          <div className="relative max-w-md w-full h-[70vh] ink-border-thick bg-[#0c0c0c] marvel-shadow overflow-hidden">
            <img src={activeStory.image} alt={activeStory.name} className="w-full h-full object-cover" />
            <div className="absolute top-4 left-4 flex items-center gap-3 z-10 bg-black/50 p-2 ink-border backdrop-blur-md">
              <User className="text-white" size={24} />
              <span className="font-bangers text-xl text-white uppercase">{activeStory.name}</span>
            </div>
            
            {/* Story Navigation Controls */}
            <div className="absolute inset-0 flex items-center justify-between px-4 z-20">
               <button 
                  onClick={(e) => {
                     e.stopPropagation();
                     const currentIndex = MOCK_STORIES.findIndex(s => s.id === activeStory.id);
                     if (currentIndex > 0) setActiveStory(MOCK_STORIES[currentIndex - 1]);
                  }}
                  className="bg-white/20 p-2 rounded-full hover:bg-white/40 transition text-white"
               >
                 <ChevronLeft size={30} />
               </button>
               <button 
                  onClick={(e) => {
                     e.stopPropagation();
                     const currentIndex = MOCK_STORIES.findIndex(s => s.id === activeStory.id);
                     if (currentIndex < MOCK_STORIES.length - 1) setActiveStory(MOCK_STORIES[currentIndex + 1]);
                     else setActiveStory(null);
                  }}
                  className="bg-white/20 p-2 rounded-full hover:bg-white/40 transition text-white"
               >
                 <ChevronRight size={30} />
               </button>
            </div>
            
            {/* Story Reply Input */}
            <div className="absolute bottom-4 left-4 right-4 z-30 flex gap-2">
              <input 
                type="text" 
                placeholder="SEND MESSAGE..." 
                className="flex-1 bg-black/50 text-white ink-border px-4 py-2 font-bold focus:outline-none focus:bg-black/80 backdrop-blur-md" 
                onClick={(e) => e.stopPropagation()} 
              />
              <button 
                className="bg-[#e23636] text-white p-2 ink-border hover:bg-[#f7bf00] hover:text-[#0c0c0c] transition-colors" 
                onClick={(e) => { e.stopPropagation(); alert("Message sent to " + activeStory.name + "!"); }}
              >
                <Send size={24} />
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="max-w-[1400px] w-full mx-auto px-4 pb-16 mt-8 relative z-10">
        
        <div className="absolute top-20 -left-10 text-[#e23636]/10 font-bangers text-[15vw] leading-none pointer-events-none -rotate-12 z-0 hidden xl:block">
          NETWORK
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 relative z-10">
          
          {/* LEFT SIDEBAR */}
          <div className="lg:col-span-3 space-y-6 hidden lg:block">
             <div className="sticky top-8">
               <h2 className="font-bangers text-3xl text-white mb-6 uppercase text-3d-white">HQ MENU</h2>
               
               <div className="flex flex-col gap-4">
                  <button 
                    onClick={() => setViewFilter('saved')} 
                    className={`w-full text-left ink-border p-4 flex items-center gap-4 transition-colors group transform hover:-translate-y-1 ${viewFilter === 'saved' ? 'bg-[#f7bf00] text-[#0c0c0c] marvel-shadow' : 'bg-white text-[#0c0c0c] hover:bg-[#f4f4f4]'}`}
                  >
                    <Bookmark className="text-[#0c0c0c]" fill={viewFilter === 'saved' ? '#0c0c0c' : 'none'} />
                    <span className="font-bold text-lg uppercase">Saved Transmissions</span>
                  </button>
                  <Link to="/archives" className="bg-white text-[#0c0c0c] ink-border p-4 flex items-center gap-4 hover:bg-[#f7bf00] transition-colors group transform hover:-translate-y-1">
                    <Archive className="text-[#0c0c0c]" />
                    <span className="font-bold text-lg uppercase">Archived Missions</span>
                  </Link>
                  <Link to="/insights" className="bg-white text-[#0c0c0c] ink-border p-4 flex items-center gap-4 hover:bg-[#f7bf00] transition-colors group transform hover:-translate-y-1">
                    <BarChart2 className="text-[#0c0c0c]" />
                    <span className="font-bold text-lg uppercase">Network Insights</span>
                  </Link>
               </div>
               
               <div className="mt-8 text-white/50 font-bold text-sm">
                  SkillBridge © 2026<br/>
                  Hero Network Protocol v1.0
               </div>
             </div>
          </div>

          {/* CENTER FEED */}
          <div className="lg:col-span-6 space-y-8">
             <div className="flex justify-between items-center mb-4">
               <h1 className="font-bangers text-5xl md:text-6xl text-white uppercase text-3d-white transform -rotate-1">
                 {viewFilter === 'saved' ? 'SAVED TRANSMISSIONS' : 'HERO NETWORK'}
               </h1>
               {viewFilter === 'saved' && (
                 <button onClick={() => setViewFilter('all')} className="bg-[#e23636] text-white font-bangers text-xl px-4 py-2 ink-border hover:bg-white hover:text-[#e23636] transition-colors">
                   CLEAR FILTER
                 </button>
               )}
             </div>

             {/* Stories Section */}
             <div className="flex gap-4 overflow-x-auto pb-4 snap-x" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
               <style>{`
                 .snap-x::-webkit-scrollbar { display: none; }
                 @keyframes progress {
                   from { width: 0%; }
                   to { width: 100%; }
                 }
               `}</style>
               
               <label className="min-w-[120px] h-[180px] bg-white ink-border relative flex flex-col items-center justify-center cursor-pointer hover:bg-[#f4f4f4] transition-colors shrink-0 snap-start">
                  <div className="bg-[#e23636] text-white rounded-full p-2 ink-border mb-2 shadow-[2px_2px_0px_0px_var(--color-ink-black)]">
                     <Plus />
                  </div>
                  <span className="font-bangers text-xl uppercase text-[#0c0c0c]">YOUR STORY</span>
                  <input type="file" accept="image/*" className="hidden" onChange={() => alert("Story upload mocked!")} />
               </label>
               
               {MOCK_STORIES.map(story => (
                 <div 
                   key={story.id} 
                   onClick={() => setActiveStory(story)}
                   className="min-w-[120px] h-[180px] bg-[#0c0c0c] ink-border relative group cursor-pointer overflow-hidden shrink-0 snap-start"
                 >
                   <img src={story.image} alt={story.name} className="w-full h-full object-cover opacity-70 group-hover:opacity-100 group-hover:scale-110 transition-all duration-500" />
                   <div className="absolute bottom-2 left-2 right-2 text-center">
                      <span className="font-bangers text-lg text-white uppercase" style={{ textShadow: '2px 2px 0px #0c0c0c' }}>{story.name}</span>
                   </div>
                 </div>
               ))}
             </div>

             {/* Create Post */}
             <div className="bg-[#f4f4f4] ink-border-thick p-6 marvel-shadow relative z-10 clip-panel-alt">
               <form onSubmit={handlePost}>
                 <textarea
                   value={content}
                   onChange={(e) => setContent(e.target.value)}
                   placeholder="BROADCAST TO THE NETWORK..."
                   className="w-full bg-white ink-border p-4 font-bold text-lg focus:outline-none focus:bg-[#f7bf00]/10 text-[#0c0c0c] resize-none mb-4"
                   rows="3"
                 />
                 <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                   <div className="flex items-center gap-3">
                     <label className="cursor-pointer bg-[#0c0c0c] text-white ink-border px-4 py-2 font-bangers text-xl hover:bg-[#e23636] transition-colors flex items-center gap-2">
                       <Camera size={20} />
                       {imageFile ? 'IMAGE ATTACHED' : 'ATTACH IMAGE'}
                       <input 
                         type="file" 
                         accept="image/*" 
                         className="hidden" 
                         onChange={(e) => setImageFile(e.target.files[0])}
                       />
                     </label>
                     {imageFile && (
                       <button type="button" onClick={() => setImageFile(null)} className="text-[#e23636] font-bold underline">REMOVE</button>
                     )}
                   </div>
                   
                   <button 
                     type="submit" 
                     disabled={isPosting || (!content.trim() && !imageFile)}
                     className="bg-[#0b2242] text-white font-bangers text-3xl px-8 py-2 ink-border marvel-shadow marvel-button flex items-center gap-2 disabled:opacity-50"
                   >
                     <Send size={24} />
                     {isPosting ? 'SENDING...' : 'TRANSMIT!'}
                   </button>
                 </div>
               </form>
             </div>

             {/* Feed */}
             <div className="space-y-10 relative z-10">
               {displayedPosts.map(post => {
                 const isSaved = savedPosts.includes(post.id);
                 return (
                   <div key={post.id} className="bg-white ink-border-thick relative marvel-shadow clip-diagonal-reverse overflow-hidden">
                     {/* Header */}
                     <div className="flex items-center justify-between p-4 border-b-4 border-[#0c0c0c] bg-[#f4f4f4]">
                       <div className="flex items-center gap-4">
                         <Link to={`/profile/${post.author_type}/${post.author_id}`} className="bg-[#0c0c0c] ink-border p-1 w-12 h-12 flex items-center justify-center overflow-hidden hover:scale-110 transition-transform">
                           {post.author_picture ? (
                             <img src={post.author_picture} alt={post.author_name} className="w-full h-full object-cover" />
                           ) : (
                             <User className="text-white" size={24} />
                           )}
                         </Link>
                         <div>
                           <Link to={`/profile/${post.author_type}/${post.author_id}`} className="font-bangers text-2xl text-[#0c0c0c] uppercase hover:text-[#e23636] hover:underline">
                             {post.author_name}
                           </Link>
                           <p className="text-xs font-bold text-gray-500 uppercase">
                             {new Date(post.created_at).toLocaleString()} • {post.author_type}
                           </p>
                         </div>
                       </div>
                       
                       <button 
                         onClick={() => toggleSave(post.id)}
                         className="p-2 hover:bg-gray-200 rounded-full transition-colors"
                         title={isSaved ? "Remove from Saved" : "Save Transmission"}
                       >
                         <Bookmark size={28} className={isSaved ? "text-[#f7bf00]" : "text-gray-400"} fill={isSaved ? "#f7bf00" : "none"} strokeWidth={2} />
                       </button>
                     </div>
                     
                     {/* Content */}
                     {post.image_url && (
                       <div className="w-full border-b-4 border-[#0c0c0c]">
                         <img src={post.image_url} alt="Transmission" className="w-full object-cover max-h-[500px]" />
                       </div>
                     )}
                     
                     {post.content && (
                       <div className="p-6">
                         <p className="font-bold text-lg text-[#0c0c0c] whitespace-pre-wrap">{post.content}</p>
                       </div>
                     )}
                     
                     {/* Actions */}
                     <div className="flex items-center justify-between p-4 bg-[#f4f4f4] border-t-4 border-[#0c0c0c]">
                       <div className="flex gap-4">
                         <button 
                           onClick={() => toggleLike(post.id)}
                           className="flex items-center gap-2 font-bangers text-xl hover:text-[#e23636] transition-colors"
                         >
                           <Heart size={24} className={likedPosts.includes(post.id) ? "text-[#e23636]" : "text-[#0c0c0c]"} fill={likedPosts.includes(post.id) ? "#e23636" : "none"} strokeWidth={2} />
                           <span className="text-[#0c0c0c]">{likedPosts.includes(post.id) ? 'LIKED!' : 'LIKE'}</span>
                         </button>
                         <button 
                           onClick={() => alert("Comments section mocked!")}
                           className="flex items-center gap-2 font-bangers text-xl hover:text-[#0b2242] transition-colors"
                         >
                           <MessageSquare size={24} className="text-[#0c0c0c]" />
                           <span className="text-[#0c0c0c]">COMMENT</span>
                         </button>
                       </div>
                       <button 
                         onClick={() => alert("Share link copied!")}
                         className="flex items-center gap-2 font-bangers text-xl hover:text-[#f7bf00] transition-colors"
                       >
                         <Share2 size={24} className="text-[#0c0c0c]" />
                         <span className="text-[#0c0c0c]">SHARE</span>
                       </button>
                     </div>
                   </div>
                 );
               })}

               {displayedPosts.length === 0 && (
                 <div className="text-center bg-[#0c0c0c] text-white ink-border-thick p-12 marvel-shadow clip-panel">
                   <h2 className="font-bangers text-4xl uppercase text-3d-white mb-4">NO TRANSMISSIONS DETECTED!</h2>
                   <p className="font-bold">{viewFilter === 'saved' ? "You haven't saved any transmissions yet." : "Follow heroes and organizations to see their updates here."}</p>
                 </div>
               )}
             </div>
          </div>

          {/* RIGHT SIDEBAR */}
          <div className="lg:col-span-3 space-y-8 hidden lg:block">
             <div className="sticky top-8 space-y-8">
               
               {/* Recent Directs */}
               <div className="bg-white ink-border p-6 marvel-shadow">
                 <div className="flex justify-between items-center mb-6 border-b-4 border-[#0c0c0c] pb-4">
                   <h2 className="font-bangers text-2xl uppercase text-[#0c0c0c]">RECENT DIRECTS</h2>
                   <MessageSquare className="text-[#e23636]" size={24} />
                 </div>
                 <div className="space-y-4">
                   {MOCK_DIRECTS.map(direct => (
                     <Link to="/messages" key={direct.id} className="flex items-center gap-3 group cursor-pointer">
                       <div className="w-12 h-12 bg-[#0c0c0c] ink-border flex items-center justify-center shrink-0 group-hover:-rotate-6 transition-transform">
                         <User className="text-white" size={20} />
                       </div>
                       <div>
                         <h3 className="font-bold text-lg leading-tight uppercase text-[#0c0c0c] group-hover:text-[#e23636] transition-colors">{direct.name}</h3>
                         <p className="text-sm font-bold text-gray-500">{direct.status}</p>
                       </div>
                     </Link>
                   ))}
                 </div>
                 <Link to="/messages" className="block text-center w-full mt-6 bg-[#f4f4f4] text-[#0c0c0c] ink-border py-2 font-bangers text-xl uppercase hover:bg-[#e23636] hover:text-white transition-colors">
                   SEE MORE
                 </Link>
               </div>

               {/* Suggestions */}
               <div className="bg-white ink-border p-6 marvel-shadow clip-panel-alt">
                 <h2 className="font-bangers text-2xl uppercase text-[#0c0c0c] mb-6 border-b-4 border-[#0c0c0c] pb-4">SUGGESTED ALLIES</h2>
                 <div className="space-y-4">
                   {MOCK_SUGGESTIONS.map(sugg => {
                     const isFollowed = followedAllies.includes(sugg.id);
                     return (
                       <div key={sugg.id} className="flex items-center justify-between group">
                         <div className="flex items-center gap-3 cursor-pointer">
                           <div className="w-10 h-10 bg-[#f7bf00] ink-border flex items-center justify-center shrink-0">
                             <User className="text-[#0c0c0c]" size={16} />
                           </div>
                           <div>
                             <h3 className="font-bold text-sm leading-tight uppercase text-[#0c0c0c] group-hover:text-[#e23636] transition-colors">{sugg.name}</h3>
                             <p className="text-xs font-bold text-gray-500">{sugg.type}</p>
                           </div>
                         </div>
                         <button 
                           onClick={() => toggleFollow(sugg.id)}
                           className={`font-bangers text-lg hover:underline uppercase ${isFollowed ? 'text-[#e23636]' : 'text-[#0b2242]'}`}
                         >
                           {isFollowed ? 'ALLY ADDED' : 'FOLLOW'}
                         </button>
                       </div>
                     );
                   })}
                 </div>
               </div>

             </div>
          </div>

        </div>
      </div>
    </>
  );
};

export default Feed;
