import React, { useState, useEffect } from 'react';
import { Briefcase, Users, Plus, Building, X } from 'lucide-react';
import api from '../api/axios';

const EmployerDashboard = () => {
  const [profile, setProfile] = useState(null);
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  
  const [showForm, setShowForm] = useState(false);
  const [newJob, setNewJob] = useState({ title: '', description: '', skills: '' });
  const [selectedJob, setSelectedJob] = useState(null);
  const [applicants, setApplicants] = useState([]);
  const [loadingApplicants, setLoadingApplicants] = useState(false);
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [editName, setEditName] = useState('');
  const [editPicUrl, setEditPicUrl] = useState('');

  const fetchData = async () => {
    try {
      const [profileRes, jobsRes] = await Promise.all([
        api.get('/employers/profile'),
        api.get('/employers/jobs')
      ]);
      setProfile(profileRes.data);
      setJobs(jobsRes.data);
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleCreateJob = async (e) => {
    e.preventDefault();
    try {
      const skillsArray = newJob.skills.split(',').map(s => s.trim().toUpperCase()).filter(s => s !== '');
      await api.post('/jobs/', {
        title: newJob.title,
        description: newJob.description,
        required_skills: skillsArray
      });
      setNewJob({ title: '', description: '', skills: '' });
      setShowForm(false);
      fetchData();
    } catch (err) {
      alert("Failed to create job");
    }
  };

  const handleViewCandidates = async (job) => {
    setSelectedJob(job);
    setLoadingApplicants(true);
    try {
      const res = await api.get(`/employers/jobs/${job.id}/applications`);
      setApplicants(res.data);
    } catch (err) {
      console.error("Failed to load candidates", err);
    } finally {
      setLoadingApplicants(false);
    }
  };

  const handleUpdateStatus = async (appId, newStatus) => {
    try {
      await api.put(`/employers/applications/${appId}/status`, { status: newStatus });
      setApplicants(applicants.map(app => 
        app.id === appId ? { ...app, status: newStatus } : app
      ));
    } catch (err) {
      console.error("Failed to update status", err);
    }
  };

  const handleUpdateName = async () => {
    try {
      await api.put('/employers/profile', {
        company_name: editName,
        profile_picture_url: editPicUrl
      });
      setProfile({ ...profile, company_name: editName, profile_picture_url: editPicUrl });
      setIsEditingProfile(false);
    } catch (err) {
      console.error("Failed to update profile", err);
      alert("Failed to save profile changes!");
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

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[calc(100vh-200px)]">
        <div className="font-bangers text-6xl text-white bg-[#0b2242] ink-border p-6 marvel-shadow transform rotate-3 animate-pulse">
          ACCESSING HQ MAINFRAME...
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-16 pb-16 mt-8 relative z-10 px-2">
      
      {/* Background Graphic */}
      <div className="absolute top-40 left-0 text-[#e23636]/10 font-bangers text-[20vw] leading-none pointer-events-none rotate-12 z-0">
        HQ
      </div>

      {/* Header Profile Section */}
      <div className="relative z-20 mb-8">
        
        {/* The Shaped Background with Shadow */}
        <div className="absolute inset-0 bg-[#e23636] ink-border-thick clip-panel" style={{ filter: 'drop-shadow(10px 10px 0px var(--color-paper))' }}></div>
        
        {/* Dynamic Breakout Label */}
        <div className="absolute -top-6 -right-4 bg-[#f7bf00] text-[#0c0c0c] ink-border px-6 py-2 font-bangers text-2xl transform rotate-6 shadow-[4px_4px_0px_0px_white] z-30 hover:scale-110 hover:rotate-12 transition-all duration-300 cursor-default">
          COMMAND CENTER
        </div>
        
        {/* Header Profile Content */}
        <div className="p-8 md:p-12 flex flex-col md:flex-row justify-between items-start md:items-center gap-8 relative z-10">
          
          <div className="flex flex-col sm:flex-row items-center gap-8 z-10">
            <div className="bg-[#0c0c0c] ink-border-thick p-4 shadow-[8px_8px_0px_0px_white] transform -rotate-6 relative overflow-hidden group flex-shrink-0 hover:rotate-0 hover:shadow-[12px_12px_0px_0px_#f7bf00] transition-all duration-300 cursor-pointer">
            {profile?.profile_picture_url ? (
              <img src={profile.profile_picture_url} alt="Profile" className="w-20 h-20 object-cover" />
            ) : (
              <Building className="w-16 h-16 text-[#f7bf00] m-2" strokeWidth={2.5} />
            )}
          </div>
          <div className="text-center sm:text-left">
            <div className="flex flex-col gap-2 mb-2">
              <div className="flex flex-col sm:flex-row sm:items-center gap-4">
              {isEditingProfile ? (
                <input
                  type="text"
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  className="font-bangers text-4xl md:text-5xl uppercase text-[#0c0c0c] leading-none bg-white ink-border px-3 py-1 w-full max-w-[300px] focus:outline-none relative z-20"
                  autoFocus
                />
              ) : (
                <h1 className="font-bangers text-5xl md:text-6xl text-white uppercase text-3d-white">{profile?.company_name}</h1>
              )}
              
              {isEditingProfile ? (
                <button type="button" onClick={(e) => { e.preventDefault(); handleUpdateName(); }} className="relative z-30 bg-[#f7bf00] text-[#0c0c0c] font-bangers text-2xl px-4 py-2 uppercase hover:bg-white transition-colors ink-border shadow-[4px_4px_0px_0px_var(--color-ink-black)] cursor-pointer">SAVE</button>
              ) : (
                <button type="button" onClick={(e) => { 
                  e.preventDefault();
                  setEditName(profile?.company_name || ''); 
                  setEditPicUrl(profile?.profile_picture_url || ''); 
                  setIsEditingProfile(true); 
                }} className="text-white hover:bg-white hover:text-[#0c0c0c] font-bangers text-2xl px-3 border-4 border-white uppercase transition-colors self-start sm:self-center mt-2 sm:mt-0 relative z-20 cursor-pointer">EDIT</button>
              )}
            </div>
            
            {isEditingProfile && (
              <div className="flex flex-col gap-2 mb-2 w-full max-w-[300px]">
                <input
                  type="text"
                  value={editPicUrl}
                  onChange={(e) => setEditPicUrl(e.target.value)}
                  placeholder="PROFILE PICTURE URL..."
                  className="font-bold text-sm bg-white ink-border px-2 py-1 w-full focus:outline-none text-[#0c0c0c]"
                />
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-[#f4f4f4] uppercase">OR UPLOAD:</span>
                  <input 
                    type="file" 
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="text-xs font-bold bg-[#f4f4f4] ink-border p-1 text-[#0c0c0c] w-full"
                  />
                </div>
              </div>
            )}
            </div>
            
            <p className="text-white font-bangers text-2xl tracking-widest bg-[#0b2242] ink-border px-3 py-1 inline-block">DIRECTOR: {profile?.email}</p>
          </div>
        </div>
        <button 
          onClick={() => setShowForm(!showForm)}
          className={`font-bangers text-3xl uppercase tracking-wider ink-border marvel-shadow marvel-button px-8 py-4 flex items-center gap-3 z-10 transform transition-all duration-300 hover:scale-105 hover:-translate-y-1 ${showForm ? 'bg-[#0c0c0c] text-white rotate-2' : 'bg-[#f7bf00] text-[#0c0c0c] -rotate-2'}`}
        >
          {showForm ? <X strokeWidth={4} className="w-8 h-8" /> : <Plus strokeWidth={4} className="w-8 h-8" />}
          {showForm ? 'ABORT DRAFT!' : 'DRAFT NEW MISSION!'}
        </button>
      </div>
      </div>

      {/* Post Job Form */}
      {showForm && (
        <div className="relative z-20 mt-8 mb-12">
          <div className="absolute inset-0 bg-[#0b2242] ink-border-thick clip-diagonal" style={{ filter: 'drop-shadow(10px 10px 0px var(--color-ink-black))' }}></div>
          
          <div className="relative z-10 p-8 md:p-12">
            <h2 className="font-bangers text-5xl text-white mb-8 flex items-center gap-4 text-3d-red group cursor-default">
              <span className="bg-[#e23636] ink-border p-2 rotate-6 group-hover:rotate-12 group-hover:scale-110 transition-all duration-300">📝</span>
              AUTHORIZE NEW MISSION
            </h2>
            
            <div className="relative">
              <div className="absolute inset-0 bg-white ink-border clip-panel-alt"></div>
              <form onSubmit={handleCreateJob} className="space-y-8 p-8 relative z-10">
                <div className="relative">
              <label className="absolute -top-4 left-4 bg-[#f7bf00] ink-border px-3 text-xl font-bangers tracking-wider text-[#0c0c0c] uppercase">MISSION TITLE</label>
              <input 
                required type="text"
                value={newJob.title} onChange={e => setNewJob({...newJob, title: e.target.value})}
                className="w-full bg-[#f4f4f4] ink-border px-6 py-5 text-2xl font-bold focus:outline-none focus:bg-[#f7bf00]/20 text-[#0c0c0c]"
                placeholder="E.G. SENIOR FRONTEND HERO"
              />
            </div>
            <div className="relative mt-12">
              <label className="absolute -top-4 left-4 bg-[#f7bf00] ink-border px-3 text-xl font-bangers tracking-wider text-[#0c0c0c] uppercase">MISSION PARAMETERS</label>
              <textarea 
                required rows="4"
                value={newJob.description} onChange={e => setNewJob({...newJob, description: e.target.value})}
                className="w-full bg-[#f4f4f4] ink-border px-6 py-5 text-xl font-bold focus:outline-none focus:bg-[#f7bf00]/20 text-[#0c0c0c] resize-none"
                placeholder="DESCRIBE THE MISSION IN DETAIL..."
              />
            </div>
            <div className="relative mt-12">
              <label className="absolute -top-4 left-4 bg-[#f7bf00] ink-border px-3 text-xl font-bangers tracking-wider text-[#0c0c0c] uppercase">REQUIRED ABILITIES (COMMA SEPARATED)</label>
              <input 
                required type="text"
                value={newJob.skills} onChange={e => setNewJob({...newJob, skills: e.target.value})}
                className="w-full bg-[#f4f4f4] ink-border px-6 py-5 text-2xl font-bold focus:outline-none focus:bg-[#f7bf00]/20 text-[#0c0c0c]"
                placeholder="REACT, NODEJS, FLYING"
              />
            </div>
                <div className="flex justify-end pt-8">
                  <button type="submit" className="bg-[#e23636] text-white font-bangers text-4xl px-12 py-4 ink-border marvel-shadow marvel-button transform rotate-1 hover:scale-105 hover:-translate-y-1 hover:-rotate-1 transition-all duration-300">
                    PUBLISH DIRECTIVE!
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Your Jobs List */}
      <div className="relative z-10">
        <h2 className="font-bangers text-6xl text-white uppercase text-3d-gold mb-10 -ml-4 transform rotate-1">
          ACTIVE SQUAD DIRECTIVES
        </h2>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
          {jobs.map((job, idx) => (
            <div key={job.id} className={`bg-[#f4f4f4] ink-border-thick p-8 flex flex-col relative group marvel-shadow hover:marvel-shadow-white transition-all duration-300 hover:-translate-y-2 hover:scale-[1.02] ${idx % 2 === 0 ? 'clip-panel' : 'clip-panel-alt'}`}>
              
              {/* Halftone shadow effect */}
              <div className="absolute inset-0 bg-dots opacity-5 pointer-events-none" />
              
              <div className="absolute -top-6 -left-4 bg-[#0c0c0c] text-white ink-border px-3 py-1 font-bangers text-2xl transform -rotate-6 z-10 group-hover:rotate-0 group-hover:bg-[#e23636] group-hover:scale-110 transition-all duration-300">
                FILE #{job.id}
              </div>

              <h3 className="font-bangers text-4xl uppercase mb-4 text-[#e23636] z-10 pt-4 leading-none">{job.title}</h3>
              <p className="text-[#0c0c0c] font-bold text-lg mb-8 flex-grow z-10 bg-white p-4 ink-border">{job.description}</p>
              
              <div className="mb-8 z-10">
                <div className="flex flex-wrap gap-2">
                  {job.required_skills?.slice(0, 3).map((skill, i) => (
                    <span key={i} className="px-3 py-1 bg-[#0b2242] text-white font-bangers text-xl tracking-wider ink-border shadow-[2px_2px_0px_0px_var(--color-marvel-red)]">
                      {skill}
                    </span>
                  ))}
                  {job.required_skills?.length > 3 && (
                    <span className="px-3 py-1 font-bangers text-xl bg-[#f7bf00] text-[#0c0c0c] ink-border">
                      +{job.required_skills.length - 3} MORE
                    </span>
                  )}
                </div>
              </div>
              
              <button 
                onClick={() => handleViewCandidates(job)}
                className="w-full bg-[#f7bf00] text-[#0c0c0c] font-bangers text-3xl ink-border py-4 marvel-shadow marvel-button transition-all flex items-center justify-center gap-3 z-10 uppercase transform rotate-1 group-hover:rotate-0"
              >
                <Users strokeWidth={4} className="w-8 h-8" />
                VIEW CANDIDATES!
              </button>
            </div>
          ))}
          
          {jobs.length === 0 && !showForm && (
            <div className="col-span-full text-center py-24 relative group mb-8">
              <div className="absolute inset-0 bg-[#0c0c0c] ink-border-thick clip-diagonal" style={{ filter: 'drop-shadow(10px 10px 0px var(--color-ink-black))' }}></div>
              <div className="relative z-10 flex flex-col items-center">
                <p className="font-bangers text-6xl text-white uppercase text-3d-white mb-8 group-hover:scale-[1.02] transition-transform duration-500">NO DIRECTIVES ISSUED YET!</p>
                <button onClick={() => setShowForm(true)} className="bg-[#e23636] text-white font-bangers text-4xl px-12 py-4 ink-border marvel-shadow marvel-button transform rotate-2 hover:scale-110 hover:-translate-y-2 hover:-rotate-2 transition-all duration-300">
                  DRAFT FIRST MISSION!
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Applicants Modal */}
      {selectedJob && (
        <div className="fixed inset-0 bg-[#0c0c0c]/80 z-50 flex items-center justify-center p-4">
          <div className="bg-[#f4f4f4] text-[#0c0c0c] ink-border-thick w-full max-w-4xl max-h-[90vh] overflow-y-auto relative marvel-shadow clip-diagonal-reverse p-8 md:p-12">
            <button onClick={() => setSelectedJob(null)} className="absolute top-6 right-6 text-[#0c0c0c] hover:text-[#e23636] transition-colors z-10">
              <X strokeWidth={4} className="w-10 h-10" />
            </button>
            
            <h2 className="font-bangers text-5xl uppercase text-[#e23636] mb-8 text-3d-white drop-shadow-[2px_2px_0px_#0c0c0c] pr-12">
              APPLICANTS: {selectedJob.title}
            </h2>
            
            {loadingApplicants ? (
              <div className="text-center font-bangers text-3xl animate-pulse text-[#0b2242] py-12">GATHERING INTEL...</div>
            ) : applicants.length === 0 ? (
              <div className="text-center font-bold text-2xl py-12 bg-white ink-border">NO HEROES HAVE STEPPED UP YET!</div>
            ) : (
              <div className="space-y-6">
                {applicants.sort((a,b) => b.match_percentage - a.match_percentage).map((app, idx) => (
                  <div key={app.id} className="bg-white ink-border p-6 shadow-[4px_4px_0px_0px_var(--color-ink-black)] relative group hover:-translate-y-1 hover:shadow-[6px_6px_0px_0px_var(--color-marvel-red)] transition-all duration-300 animate-fade-in-up" style={{ animationDelay: `${idx * 100}ms`, animationFillMode: 'both' }}>
                    
                    <div className="absolute top-0 right-0 bg-[#0c0c0c] text-white px-3 py-1 font-bold text-sm uppercase">
                      {app.status}
                    </div>

                    <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-4">
                      <div>
                        <h3 className="font-bangers text-4xl uppercase text-[#0c0c0c] mb-1">{app.candidate?.full_name || 'UNKNOWN'}</h3>
                        <p className="font-bold text-gray-600 bg-gray-100 inline-block px-2">{app.candidate?.email}</p>
                      </div>
                      <div className="text-right">
                        <div className="font-bangers text-4xl text-[#e23636] bg-[#f7bf00] px-4 py-1 ink-border transform rotate-2">
                          {app.match_percentage.toFixed(0)}% MATCH
                        </div>
                      </div>
                    </div>
                    
                    <div className="mb-6">
                      <h4 className="font-bold text-sm text-gray-500 mb-2 uppercase">POWERS & ABILITIES</h4>
                      <div className="flex flex-wrap gap-2">
                        {app.candidate?.skills?.map((skill, i) => (
                          <span key={i} className="px-2 py-1 bg-[#0b2242] text-white font-bangers text-lg tracking-wider ink-border">
                            {skill}
                          </span>
                        ))}
                        {(!app.candidate?.skills || app.candidate.skills.length === 0) && (
                          <span className="text-gray-400 italic">No powers listed</span>
                        )}
                      </div>
                    </div>

                    <div className="mb-6 border-t-2 border-dashed border-gray-300 pt-4">
                      <h4 className="font-bold text-sm text-gray-500 mb-2 uppercase">PAST EXPEDITIONS</h4>
                      <div className="space-y-3">
                        {app.candidate?.projects?.map((proj, i) => (
                          <div key={i}>
                            <div className="font-bangers text-xl uppercase text-[#0c0c0c]">{proj.title}</div>
                            <div className="text-sm">{proj.description}</div>
                          </div>
                        ))}
                        {(!app.candidate?.projects || app.candidate.projects.length === 0) && (
                          <span className="text-gray-400 italic">No expeditions logged</span>
                        )}
                      </div>
                    </div>

                    <div className="flex gap-4 pt-4 border-t-4 border-[#0c0c0c]">
                      <button 
                        onClick={() => handleUpdateStatus(app.id, 'shortlisted')}
                        disabled={app.status === 'shortlisted'}
                        className={`flex-1 font-bangers text-2xl py-3 uppercase transition-all ${app.status === 'shortlisted' ? 'bg-gray-200 text-gray-400 cursor-not-allowed border-2 border-gray-300' : 'bg-[#f7bf00] text-[#0c0c0c] ink-border hover:bg-[#e23636] hover:text-white'}`}
                      >
                        SHORTLIST
                      </button>
                      <button 
                        onClick={() => handleUpdateStatus(app.id, 'rejected')}
                        disabled={app.status === 'rejected'}
                        className={`flex-1 font-bangers text-2xl py-3 uppercase transition-all ${app.status === 'rejected' ? 'bg-gray-200 text-gray-400 cursor-not-allowed border-2 border-gray-300' : 'bg-[#0c0c0c] text-white ink-border hover:bg-gray-800'}`}
                      >
                        REJECT
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default EmployerDashboard;
