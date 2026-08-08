import React, { useState, useEffect } from 'react';
import { User, Briefcase, CheckCircle2 } from 'lucide-react';
import api from '../api/axios';

const CandidateDashboard = () => {
  const [profile, setProfile] = useState(null);
  const [jobs, setJobs] = useState([]);
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [newSkill, setNewSkill] = useState('');
  const [newProject, setNewProject] = useState({ title: '', description: '' });
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [editName, setEditName] = useState('');
  const [editPicUrl, setEditPicUrl] = useState('');

  const fetchData = async () => {
    try {
      const [profileRes, jobsRes, appsRes] = await Promise.all([
        api.get('/candidates/profile').catch(() => ({ data: { full_name: 'Mock Hero', email: 'hero@mock.com', skills: ['REACT', 'NODE.JS'], projects: [], profile_picture_url: '' } })),
        api.get('/jobs/').catch(() => ({ data: [
          { id: 1, title: 'Frontend Avenger', description: 'Save the world from bad UI by building responsive, accessible, and stunning web applications.', required_skills: ['REACT', 'CSS', 'JAVASCRIPT'] },
          { id: 2, title: 'Backend Guardian', description: 'Protect the database and ensure the APIs run faster than a speeding bullet.', required_skills: ['PYTHON', 'NODE.JS', 'SQL'] },
          { id: 3, title: 'Fullstack Mastermind', description: 'Architect entire systems from the ground up to support massive scale hero operations.', required_skills: ['REACT', 'PYTHON', 'AWS'] }
        ] })),
        api.get('/candidates/applications').catch(() => ({ data: [] }))
      ]);
      setProfile(profileRes.data);
      setJobs(jobsRes.data);
      setApplications(appsRes.data);
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleAddSkill = async (e) => {
    e.preventDefault();
    if (!newSkill.trim()) return;
    const updatedSkills = [...(profile.skills || []), newSkill.trim().toUpperCase()];
    try {
      await api.put('/candidates/profile', {
        skills: updatedSkills,
        projects: profile.projects || []
      });
    } catch (err) {
      console.error("API failed, using mock state");
    } finally {
      setProfile({ ...profile, skills: updatedSkills });
      setNewSkill('');
    }
  };

  const handleRemoveSkill = async (skillToRemove) => {
    const updatedSkills = profile.skills.filter(s => s !== skillToRemove);
    try {
      await api.put('/candidates/profile', {
        skills: updatedSkills,
        projects: profile.projects || []
      });
    } catch (err) {
      console.error("API failed, using mock state");
    } finally {
      setProfile({ ...profile, skills: updatedSkills });
    }
  };

  const handleAddProject = async (e) => {
    e.preventDefault();
    if (!newProject.title.trim() || !newProject.description.trim()) return;
    const updatedProjects = [...(profile.projects || []), { title: newProject.title, description: newProject.description }];
    try {
      await api.put('/candidates/profile', {
        skills: profile.skills || [],
        projects: updatedProjects
      });
    } catch (err) {
      console.error("API failed, using mock state");
    } finally {
      setProfile({ ...profile, projects: updatedProjects });
      setNewProject({ title: '', description: '' });
    }
  };

  const handleRemoveProject = async (indexToRemove) => {
    const updatedProjects = profile.projects.filter((_, index) => index !== indexToRemove);
    try {
      await api.put('/candidates/profile', {
        skills: profile.skills || [],
        projects: updatedProjects
      });
    } catch (err) {
      console.error("API failed, using mock state");
    } finally {
      setProfile({ ...profile, projects: updatedProjects });
    }
  };

  const handleUpdateName = async () => {
    try {
      await api.put('/candidates/profile', {
        skills: profile.skills || [],
        projects: profile.projects || [],
        full_name: editName,
        profile_picture_url: editPicUrl
      });
    } catch (err) {
      console.error("API failed, using mock state");
    } finally {
      setProfile({ ...profile, full_name: editName, profile_picture_url: editPicUrl });
      setIsEditingProfile(false);
    }
  };

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    
    const formData = new FormData();
    formData.append('file', file);
    
    try {
      const res = await api.post('/upload/profile-picture', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      setEditPicUrl(res.data.url);
    } catch (err) {
      console.error("Failed to upload image", err);
      alert("Failed to upload image");
    }
  };

  const handleApply = async (jobId) => {
    try {
      await api.post(`/jobs/${jobId}/apply`);
      fetchData();
    } catch (err) {
      console.error("API failed, mocking application");
      setApplications(prev => [...prev, { id: Date.now(), job_id: jobId, status: 'PENDING', match_percentage: 100 }]);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[calc(100vh-200px)]">
        <div className="font-bangers text-6xl text-white bg-[#e23636] ink-border p-6 marvel-shadow transform -rotate-3 animate-pulse">
          INITIALIZING HERO DATABASE...
        </div>
      </div>
    );
  }

  const appliedJobIds = applications.map(app => app.job_id);

  return (
    <div className="grid lg:grid-cols-12 gap-8 pb-12 mt-8 px-2 relative z-10">
      
      {/* Background Graphic */}
      <div className="absolute top-10 right-10 text-[#f7bf00]/10 font-bangers text-[20vw] leading-none pointer-events-none -rotate-12 z-0">
        MISSIONS
      </div>

      {/* Sidebar: Profile & Stats */}
      <div className="lg:col-span-4 space-y-12 z-10 relative">
        
        {/* Profile Card */}
        <div className="bg-[#f7bf00] ink-border-thick p-6 relative marvel-shadow clip-panel-alt">
          {/* Breakout label */}
          <div className="absolute -top-6 -left-4 bg-[#0c0c0c] text-white ink-border px-4 py-1 font-bangers text-xl transform -rotate-6 shadow-[4px_4px_0px_0px_white]">
            HERO DOSSIER
          </div>
          
          <div className="flex items-center gap-6 mb-8 mt-4">
            <div className="bg-[#f4f4f4] ink-border p-3 shadow-[6px_6px_0px_0px_var(--color-ink-black)] transform rotate-3 flex-shrink-0 relative overflow-hidden group">
              {profile?.profile_picture_url ? (
                <img src={profile.profile_picture_url} alt="Profile" className="w-16 h-16 object-cover" />
              ) : (
                <User className="w-16 h-16 text-[#0c0c0c]" strokeWidth={2.5} />
              )}
            </div>
            <div>
              <div className="flex flex-col gap-2 mb-1">
                <div className="flex items-center gap-3">
                {isEditingProfile ? (
                  <input
                    type="text"
                    value={editName}
                    onChange={(e) => setEditName(e.target.value)}
                    className="font-bangers text-3xl uppercase text-[#0c0c0c] leading-none bg-white ink-border px-2 py-1 w-full max-w-[200px] focus:outline-none"
                    autoFocus
                  />
                ) : (
                  <h2 className="font-bangers text-4xl uppercase text-[#0c0c0c] leading-none">{profile?.full_name}</h2>
                )}
                
                {isEditingProfile ? (
                  <button onClick={handleUpdateName} className="bg-[#e23636] text-white font-bangers px-3 py-1 uppercase hover:bg-[#0c0c0c] transition-colors ink-border shadow-[2px_2px_0px_0px_var(--color-ink-black)] self-start">SAVE</button>
                ) : (
                  <button onClick={() => { 
                    setEditName(profile?.full_name || ''); 
                    setEditPicUrl(profile?.profile_picture_url || ''); 
                    setIsEditingProfile(true); 
                  }} className="text-[#0c0c0c] hover:bg-[#0c0c0c] hover:text-white font-bangers text-xl px-2 border-2 border-[#0c0c0c] uppercase transition-colors">EDIT</button>
                )}
              </div>
              
              {isEditingProfile && (
                <div className="flex flex-col gap-2 mb-2 w-full max-w-[200px]">
                  <input
                    type="text"
                    value={editPicUrl}
                    onChange={(e) => setEditPicUrl(e.target.value)}
                    placeholder="PROFILE PICTURE URL..."
                    className="font-bold text-sm bg-white ink-border px-2 py-1 w-full focus:outline-none text-[#0c0c0c]"
                  />
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-gray-500 uppercase">OR UPLOAD:</span>
                    <input 
                      type="file" 
                      accept="image/*"
                      onChange={handleImageUpload}
                      className="text-xs font-bold bg-[#f4f4f4] ink-border p-1 text-[#0c0c0c] w-full"
                    />
                  </div>
                </div>
              )}
              
              <p className="text-[#0c0c0c] font-bold uppercase bg-white border-2 border-[#0c0c0c] px-2 py-0.5 inline-block text-sm">{profile?.email}</p>
            </div>
          </div>
        </div>

          <div className="mb-4">
            <h3 className="font-bangers text-3xl uppercase text-[#e23636] mb-3 text-3d-white">SUPERPOWERS</h3>
            <div className="flex flex-wrap gap-2 mb-6">
              {profile?.skills?.map((skill, index) => (
                <span key={index} className="px-3 py-1 bg-white text-[#0c0c0c] ink-border font-bangers text-lg tracking-wide shadow-[2px_2px_0px_0px_var(--color-ink-black)] flex items-center gap-2 group cursor-default">
                  {skill}
                  <button onClick={() => handleRemoveSkill(skill)} className="text-[#e23636] hover:text-[#0c0c0c] font-bold pb-1 text-xl leading-none">×</button>
                </span>
              ))}
              {(!profile?.skills || profile.skills.length === 0) && (
                <span className="text-[#0c0c0c] font-bold bg-white/50 p-2">NO POWERS REGISTERED YET!</span>
              )}
            </div>
            
            <form onSubmit={handleAddSkill} className="flex relative">
              <input
                type="text"
                placeholder="DISCOVER NEW POWER..."
                value={newSkill}
                onChange={(e) => setNewSkill(e.target.value)}
                className="flex-1 ink-border px-4 py-3 font-bangers text-xl uppercase focus:outline-none focus:bg-white text-[#0c0c0c]"
              />
              <button type="submit" className="absolute right-0 top-0 bottom-0 bg-[#0c0c0c] text-white font-bangers text-xl uppercase px-4 border-l-4 border-[#0c0c0c] hover:bg-[#e23636] transition-colors">
                ADD!
              </button>
            </form>
          </div>

          <div className="mb-4 mt-12 border-t-4 border-[#0c0c0c] pt-8 border-dashed">
            <h3 className="font-bangers text-3xl uppercase text-white mb-4 text-3d-white drop-shadow-[2px_2px_0px_#0c0c0c]">PAST EXPEDITIONS</h3>
            <div className="space-y-4 mb-6">
              {profile?.projects?.map((project, index) => (
                <div key={index} className="bg-white ink-border p-3 relative group shadow-[4px_4px_0px_0px_var(--color-ink-black)]">
                  <button onClick={() => handleRemoveProject(index)} className="absolute top-2 right-3 text-[#e23636] hover:text-[#0c0c0c] font-bold text-2xl leading-none">×</button>
                  <h4 className="font-bangers text-xl text-[#0c0c0c] mb-1 uppercase pr-6">{project.title}</h4>
                  <p className="text-sm font-bold text-gray-700">{project.description}</p>
                </div>
              ))}
              {(!profile?.projects || profile.projects.length === 0) && (
                <span className="text-[#0c0c0c] font-bold bg-white/50 p-2 block">NO EXPEDITIONS LOGGED!</span>
              )}
            </div>
            
            <form onSubmit={handleAddProject} className="flex flex-col gap-3 relative bg-[#f4f4f4] ink-border p-4 shadow-[4px_4px_0px_0px_var(--color-ink-black)] transform rotate-1">
              <input
                type="text"
                placeholder="EXPEDITION TITLE..."
                value={newProject.title}
                onChange={(e) => setNewProject({...newProject, title: e.target.value})}
                className="w-full ink-border px-3 py-2 font-bangers text-lg uppercase focus:outline-none focus:bg-white text-[#0c0c0c]"
              />
              <textarea
                placeholder="MISSION DETAILS..."
                rows="2"
                value={newProject.description}
                onChange={(e) => setNewProject({...newProject, description: e.target.value})}
                className="w-full ink-border px-3 py-2 text-sm font-bold focus:outline-none focus:bg-white resize-none text-[#0c0c0c]"
              />
              <button type="submit" className="bg-[#0b2242] text-white font-bangers text-xl uppercase px-4 py-2 ink-border hover:bg-[#f7bf00] hover:text-[#0c0c0c] transition-colors">
                LOG EXPEDITION!
              </button>
            </form>
          </div>
        </div>

        {/* Applications Card */}
        <div className="bg-[#0b2242] ink-border-thick p-6 relative marvel-shadow-white clip-panel">
          <div className="absolute -top-5 -right-4 bg-[#e23636] text-white ink-border px-4 py-1 font-bangers text-xl transform rotate-3">
            ACTIVE LOGS
          </div>
          
          <h3 className="font-bangers text-3xl uppercase text-white mb-6 mt-2">MISSIONS ACCEPTED</h3>
          <div className="space-y-4">
            {applications.length === 0 ? (
              <p className="text-white font-bold bg-[#0c0c0c] p-3">NO MISSIONS ACCEPTED YET.</p>
            ) : (
              applications.map(app => {
                const job = jobs.find(j => j.id === app.job_id);
                return (
                  <div key={app.id} className="bg-[#f4f4f4] ink-border p-3 relative group overflow-hidden">
                    <div className="absolute top-0 right-0 w-8 h-8 bg-[#f7bf00] border-b-4 border-l-4 border-black rotate-12 -mt-4 -mr-4"></div>
                    <h4 className="font-bangers text-2xl mb-1 uppercase text-[#0c0c0c] truncate">{job?.title || "CLASSIFIED"}</h4>
                    <div className="flex justify-between items-center font-bold">
                      <span className="uppercase text-sm bg-[#0c0c0c] text-white px-2 py-0.5">{app.status}</span>
                      <span className="text-[#e23636] font-bangers text-xl tracking-wider">{app.match_percentage.toFixed(0)}% MATCH</span>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>

      {/* Main Content - Jobs List */}
      <div className="lg:col-span-8 space-y-10 z-10 relative">
        <h2 className="font-bangers text-6xl text-white uppercase text-3d-red mb-2 -mt-4 transform -rotate-1 relative inline-block">
          MISSION BOARD
          <div className="absolute -bottom-2 left-0 w-full h-2 bg-[#f7bf00]"></div>
        </h2>

        <div className="grid gap-10">
          {jobs.map(job => {
            const hasApplied = appliedJobIds.includes(job.id);
            let matchScore = 100;
            if (job.required_skills && job.required_skills.length > 0 && profile?.skills) {
              const profileSkills = profile.skills.map(s => s.toLowerCase());
              const matchCount = job.required_skills.filter(s => profileSkills.includes(s.toLowerCase())).length;
              matchScore = (matchCount / job.required_skills.length) * 100;
            }

            return (
              <div key={job.id} className="relative group mt-8">
                
                {/* Breakout Match Badge */}
                <div className="absolute -top-8 -left-6 bg-[#e23636] text-white ink-border px-4 py-2 font-bangers text-3xl transform -rotate-12 shadow-[4px_4px_0px_0px_var(--color-ink-black)] z-20 group-hover:scale-110 transition-transform">
                  {matchScore.toFixed(0)}% MATCH!
                </div>

                <div className="bg-[#f4f4f4] ink-border-thick relative marvel-shadow clip-diagonal-reverse group-hover:marvel-shadow-red transition-all p-8 md:p-10">
                  <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-6 pt-4">
                    <h3 className="font-bangers text-5xl uppercase text-[#0c0c0c] leading-none drop-shadow-[2px_2px_0px_white]">{job.title}</h3>
                    
                    {hasApplied ? (
                      <span className="flex items-center gap-2 bg-[#0c0c0c] text-[#f7bf00] ink-border px-6 py-3 font-bangers text-2xl transform rotate-2">
                        <CheckCircle2 strokeWidth={4} className="w-6 h-6" /> APPLIED!
                      </span>
                    ) : (
                      <button 
                        onClick={() => handleApply(job.id)}
                        className="bg-[#0b2242] text-white font-bangers text-3xl px-8 py-3 ink-border marvel-shadow marvel-button whitespace-nowrap"
                      >
                        ACCEPT MISSION!
                      </button>
                    )}
                  </div>
                  
                  <div className="bg-white ink-border p-6 mb-8 clip-panel">
                    <p className="text-[#0c0c0c] font-bold text-xl leading-relaxed">{job.description}</p>
                  </div>
                  
                  <div>
                    <h4 className="font-bangers text-2xl mb-3 text-[#e23636] uppercase bg-black text-white inline-block px-3 py-1 -ml-8 border-r-4 border-y-4 border-[#0c0c0c]">REQUIRED ABILITIES:</h4>
                    <div className="flex flex-wrap gap-3">
                      {job.required_skills?.map((skill, index) => {
                        const hasSkill = profile?.skills?.map(s => s.toLowerCase()).includes(skill.toLowerCase());
                        return (
                          <span 
                            key={index} 
                            className={`px-4 py-2 text-xl font-bangers tracking-wider ink-border shadow-[2px_2px_0px_0px_var(--color-ink-black)] ${
                              hasSkill ? 'bg-[#f7bf00] text-[#0c0c0c]' : 'bg-white text-slate-400 border-slate-400 border-dashed'
                            }`}
                          >
                            {skill.toUpperCase()}
                          </span>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
          
          {jobs.length === 0 && (
            <div className="bg-[#0b2242] ink-border-thick p-12 text-center marvel-shadow clip-panel">
              <p className="font-bangers text-5xl text-white uppercase text-3d-red">THE BOARD IS EMPTY.</p>
              <p className="font-bold text-[#f7bf00] mt-4 text-xl">NO MISSIONS AVAILABLE RIGHT NOW!</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CandidateDashboard;
