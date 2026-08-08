import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { User, Building, UserPlus, UserMinus } from 'lucide-react';
import api from '../api/axios';

const PublicProfile = () => {
  const { type, id } = useParams();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchProfile = async () => {
    try {
      const res = await api.get(`/social/profile/${type}/${id}`);
      setProfile(res.data);
    } catch (err) {
      console.error("Failed to fetch profile", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProfile();
  }, [type, id]);

  const handleFollow = async () => {
    try {
      await api.post('/social/follow', {
        following_type: type,
        following_id: parseInt(id)
      });
      setProfile({ ...profile, is_following: true, followers_count: profile.followers_count + 1 });
    } catch (err) {
      alert("Failed to follow user");
    }
  };

  const handleUnfollow = async () => {
    try {
      await api.delete(`/social/follow/${type}/${id}`);
      setProfile({ ...profile, is_following: false, followers_count: profile.followers_count - 1 });
    } catch (err) {
      alert("Failed to unfollow user");
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[calc(100vh-200px)]">
        <div className="font-bangers text-6xl text-white bg-[#0b2242] ink-border p-6 marvel-shadow transform rotate-3 animate-pulse">
          ACCESSING S.H.I.E.L.D. DATABASE...
        </div>
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="text-center bg-[#0c0c0c] text-white ink-border-thick p-12 marvel-shadow clip-diagonal mt-12 max-w-2xl mx-auto">
        <h2 className="font-bangers text-5xl uppercase text-3d-red mb-4">RECORD NOT FOUND!</h2>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-12 pb-16 mt-8 relative z-10 px-2">
      
      {/* Profile Header */}
      <div className="bg-[#f4f4f4] ink-border-thick p-8 relative marvel-shadow clip-panel-alt flex flex-col md:flex-row items-center md:items-start gap-8">
        <div className="absolute -top-6 -left-4 bg-[#0c0c0c] text-white ink-border px-4 py-1 font-bangers text-xl transform -rotate-6 shadow-[4px_4px_0px_0px_white]">
          PUBLIC FILE: #{profile.id}
        </div>
        
        <div className="bg-[#0c0c0c] ink-border p-4 shadow-[6px_6px_0px_0px_#e23636] transform rotate-3 flex-shrink-0 relative overflow-hidden group">
          {profile.profile_picture_url ? (
            <img src={profile.profile_picture_url} alt={profile.name} className="w-32 h-32 object-cover" />
          ) : (
            type === 'candidate' ? <User className="w-32 h-32 text-white p-4" /> : <Building className="w-32 h-32 text-white p-4" />
          )}
        </div>
        
        <div className="flex-1 text-center md:text-left">
          <h1 className="font-bangers text-6xl uppercase text-[#0c0c0c] leading-none mb-2 drop-shadow-[2px_2px_0px_white]">
            {profile.name}
          </h1>
          <p className="text-sm font-bold text-gray-500 uppercase bg-[#0c0c0c] text-white px-2 py-0.5 inline-block mb-6">
            {type.toUpperCase()}
          </p>
          
          <div className="flex justify-center md:justify-start gap-8 mb-6">
            <div className="text-center">
              <span className="font-bangers text-4xl text-[#e23636] block leading-none">{profile.followers_count}</span>
              <span className="font-bold text-xs uppercase text-gray-600">Followers</span>
            </div>
            <div className="text-center">
              <span className="font-bangers text-4xl text-[#0b2242] block leading-none">{profile.following_count}</span>
              <span className="font-bold text-xs uppercase text-gray-600">Following</span>
            </div>
          </div>
          
          {profile.is_following ? (
            <button 
              onClick={handleUnfollow}
              className="bg-[#0c0c0c] text-white font-bangers text-2xl px-6 py-2 ink-border flex items-center gap-2 hover:bg-[#e23636] mx-auto md:mx-0"
            >
              <UserMinus size={20} /> UNFOLLOW
            </button>
          ) : (
            <button 
              onClick={handleFollow}
              className="bg-[#e23636] text-white font-bangers text-2xl px-6 py-2 ink-border shadow-[4px_4px_0px_0px_var(--color-ink-black)] flex items-center gap-2 hover:bg-[#0b2242] mx-auto md:mx-0 transform hover:-translate-y-1 transition-transform"
            >
              <UserPlus size={20} /> FOLLOW
            </button>
          )}
        </div>
      </div>
      
      {/* Candidate specifics (Skills & Projects) */}
      {type === 'candidate' && (
        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-[#f7bf00] ink-border p-6 marvel-shadow clip-panel">
            <h3 className="font-bangers text-4xl uppercase text-[#0c0c0c] mb-4">SUPERPOWERS</h3>
            <div className="flex flex-wrap gap-2">
              {profile.skills?.map((skill, index) => (
                <span key={index} className="px-3 py-1 bg-white text-[#0c0c0c] ink-border font-bangers text-xl tracking-wide shadow-[2px_2px_0px_0px_var(--color-ink-black)]">
                  {skill}
                </span>
              ))}
              {(!profile.skills || profile.skills.length === 0) && (
                <span className="font-bold">No powers registered.</span>
              )}
            </div>
          </div>
          
          <div className="bg-[#0b2242] ink-border p-6 marvel-shadow-white clip-diagonal-reverse">
            <h3 className="font-bangers text-4xl uppercase text-white mb-4">PAST EXPEDITIONS</h3>
            <div className="space-y-4">
              {profile.projects?.map((project, index) => (
                <div key={index} className="bg-white ink-border p-3 shadow-[4px_4px_0px_0px_var(--color-ink-black)]">
                  <h4 className="font-bangers text-2xl text-[#e23636] uppercase">{project.title}</h4>
                  <p className="text-sm font-bold text-gray-700">{project.description}</p>
                </div>
              ))}
              {(!profile.projects || profile.projects.length === 0) && (
                <span className="font-bold text-white">No expeditions logged.</span>
              )}
            </div>
          </div>
        </div>
      )}

      {/* User's Posts */}
      <div>
        <h2 className="font-bangers text-5xl uppercase text-white text-3d-red mb-6 transform -rotate-1">TRANSMISSIONS</h2>
        <div className="space-y-8">
          {profile.posts?.map(post => (
            <div key={post.id} className="bg-white ink-border-thick relative marvel-shadow clip-diagonal overflow-hidden">
              <div className="flex items-center gap-4 p-4 border-b-4 border-[#0c0c0c] bg-[#f4f4f4]">
                <div className="font-bangers text-2xl text-[#0c0c0c] uppercase">{profile.name}</div>
                <p className="text-xs font-bold text-gray-500 uppercase">{new Date(post.created_at).toLocaleString()}</p>
              </div>
              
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
            </div>
          ))}
          {(!profile.posts || profile.posts.length === 0) && (
            <div className="text-center font-bold text-xl py-12 bg-white/50 ink-border">NO TRANSMISSIONS DETECTED.</div>
          )}
        </div>
      </div>
      
    </div>
  );
};

export default PublicProfile;
