import React, { useState, useEffect } from 'react';
import { useNavigate, Link, useSearchParams } from 'react-router-dom';
import { UserPlus, Mail, Lock, User, Briefcase, Loader2 } from 'lucide-react';
import api from '../api/axios';

const Register = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [role, setRole] = useState(searchParams.get('type') === 'employer' ? 'employer' : 'candidate');
  const [formData, setFormData] = useState({ email: '', password: '', name: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (searchParams.get('type') === 'employer') {
      setRole('employer');
    }
  }, [searchParams]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const endpoint = role === 'candidate' ? '/auth/register/candidate' : '/auth/register/employer';
      const fallbackPassword = formData.password || 'bypass';
      const payload = role === 'candidate' 
        ? { email: formData.email, password: fallbackPassword, full_name: formData.name || 'Hero' }
        : { email: formData.email, password: fallbackPassword, company_name: formData.name || 'HQ' };

      await api.post(endpoint, payload);
      
      const loginParams = new URLSearchParams();
      loginParams.append('username', formData.email);
      loginParams.append('password', fallbackPassword);
      loginParams.append('scope', role);

      const loginRes = await api.post('/auth/login', loginParams, {
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' }
      });
      
      localStorage.setItem('access_token', loginRes.data.access_token);
      localStorage.setItem('user_type', loginRes.data.user_type);
      
      if (loginRes.data.user_type === 'candidate') {
        navigate('/candidate/dashboard');
      } else {
        navigate('/employer/dashboard');
      }
    } catch (err) {
      setError(err.response?.data?.detail || 'BAM! SYSTEM FAILURE DURING REGISTRATION!');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex justify-center items-center min-h-[calc(100vh-120px)] py-16 px-4 relative z-10">
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-[#f7bf00]/10 font-bangers text-[25vw] leading-none pointer-events-none rotate-6 z-0 w-full text-center">
        ASSEMBLE!
      </div>

      <div className="w-full max-w-lg bg-[#0b2242] ink-border-thick p-8 md:p-12 marvel-shadow-red relative z-10 clip-diagonal-reverse">
        
        {/* Aggressive breakout top banner */}
        <div className="absolute -top-8 -right-8 bg-[#e23636] ink-border px-8 py-3 rotate-12 marvel-shadow">
          <span className="font-bangers text-4xl text-white tracking-widest text-3d-red">
            NEW RECRUIT!
          </span>
        </div>
        
        <div className="relative z-10 mt-6">
          <div className="text-center mb-8">
            <h2 className="text-5xl md:text-6xl font-bangers text-white uppercase tracking-wider mb-2 text-3d-white">
              CREATE DOSSIER
            </h2>
          </div>

          <div className="flex bg-[#0c0c0c] ink-border mb-10 marvel-shadow p-1 clip-panel">
            <button
              type="button"
              onClick={() => setRole('candidate')}
              className={`flex-1 py-3 text-2xl font-bangers uppercase tracking-wider transition-all ${
                role === 'candidate' 
                  ? 'bg-[#f7bf00] ink-border text-[#0c0c0c] scale-105 marvel-shadow z-10' 
                  : 'bg-transparent text-white hover:bg-white/10'
              }`}
            >
              HERO (CANDIDATE)
            </button>
            <button
              type="button"
              onClick={() => setRole('employer')}
              className={`flex-1 py-3 text-2xl font-bangers uppercase tracking-wider transition-all ${
                role === 'employer' 
                  ? 'bg-[#e23636] ink-border text-white scale-105 marvel-shadow z-10' 
                  : 'bg-transparent text-white hover:bg-white/10'
              }`}
            >
              LEADER (EMPLOYER)
            </button>
          </div>

          {error && (
            <div className="bg-[#f7bf00] ink-border text-[#0c0c0c] font-bangers text-2xl p-4 mb-8 text-center marvel-shadow transform -rotate-2">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-8">
            <div className="relative">
              <label className="absolute -top-4 left-4 bg-[#0b2242] px-2 text-xl font-bangers tracking-wider text-white uppercase z-10">
                {role === 'candidate' ? 'HERO ALIAS (NAME)' : 'HQ DESIGNATION (COMPANY)'}
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  {role === 'candidate' ? (
                    <User className="h-6 w-6 text-[#0c0c0c]" strokeWidth={3} />
                  ) : (
                    <Briefcase className="h-6 w-6 text-[#0c0c0c]" strokeWidth={3} />
                  )}
                </div>
                <input
                  type="text"
                  className="w-full ink-border bg-[#f4f4f4] px-4 py-4 pl-12 text-xl font-bold text-[#0c0c0c] focus:outline-none focus:bg-white transition-colors"
                  placeholder={role === 'candidate' ? 'PETER PARKER (OPTIONAL FOR DEV)' : 'STARK INDUSTRIES (OPTIONAL FOR DEV)'}
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />
              </div>
            </div>

            <div className="relative">
              <label className="absolute -top-4 left-4 bg-[#0b2242] px-2 text-xl font-bangers tracking-wider text-white uppercase z-10">
                CODENAME (EMAIL)
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Mail className="h-6 w-6 text-[#0c0c0c]" strokeWidth={3} />
                </div>
                <input
                  type="email"
                  required
                  className="w-full ink-border bg-[#f4f4f4] px-4 py-4 pl-12 text-xl font-bold text-[#0c0c0c] focus:outline-none focus:bg-white transition-colors"
                  placeholder="YOU@EXAMPLE.COM"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                />
              </div>
            </div>

            <div className="relative">
              <label className="absolute -top-4 left-4 bg-[#0b2242] px-2 text-xl font-bangers tracking-wider text-white uppercase z-10">
                SECRET PASSKEY
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Lock className="h-6 w-6 text-[#0c0c0c]" strokeWidth={3} />
                </div>
                <input
                  type="password"
                  className="w-full ink-border bg-[#f4f4f4] px-4 py-4 pl-12 text-xl font-bold text-[#0c0c0c] focus:outline-none focus:bg-white transition-colors"
                  placeholder="•••••••• (OPTIONAL FOR DEV)"
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className={`w-full py-5 text-4xl font-bangers uppercase tracking-wider ink-border marvel-shadow marvel-button mt-10 ${role === 'candidate' ? 'bg-[#f7bf00] text-[#0c0c0c]' : 'bg-[#e23636] text-white'}`}
            >
              {loading ? <Loader2 className="w-8 h-8 animate-spin mx-auto" /> : 'REGISTER NOW!'}
            </button>
          </form>

          <div className="mt-10 text-center text-white font-bangers text-2xl tracking-wide bg-[#0c0c0c] p-4 ink-border transform -rotate-1">
            ALREADY IN THE LEAGUE?{' '}
            <Link to={role === 'candidate' ? '/candidate/login' : '/employer/login'} className="text-[#e23636] hover:text-[#f7bf00] underline decoration-4 decoration-white ml-2">
              SIGN IN HERE!
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
