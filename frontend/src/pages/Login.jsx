import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Mail, Lock, Loader2, User, Building } from 'lucide-react';
import api from '../api/axios';

const Login = ({ role }) => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  
  const isCandidate = role === 'candidate';

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      // Bypass login logic
      const returnedUserType = role;
      
      localStorage.setItem('access_token', 'bypass_token');
      localStorage.setItem('user_type', returnedUserType);
      
      if (returnedUserType === 'candidate') {
        navigate('/candidate/dashboard');
      } else {
        navigate('/employer/dashboard');
      }
    } catch (err) {
      setError('BAM! SYSTEM MALFUNCTION DURING LOGIN!');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex justify-center items-center min-h-[calc(100vh-120px)] p-4 relative z-10 pt-16">
      
      {/* Massive background text */}
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-[#e23636]/10 font-bangers text-[25vw] leading-none pointer-events-none -rotate-6 z-0 w-full text-center">
        {isCandidate ? 'HERO!' : 'LEADER!'}
      </div>

      <div className={`w-full max-w-lg bg-[#f4f4f4] ink-border-thick p-8 md:p-12 marvel-shadow relative z-10 ${isCandidate ? 'clip-panel rotate-1' : 'clip-panel-alt -rotate-1'}`}>
        
        <div className="relative z-10">
          <div className="text-center mb-10 relative">
            {/* Breakout Title Label */}
            <div className={`absolute -top-16 left-1/2 transform -translate-x-1/2 ${isCandidate ? 'bg-[#f7bf00]' : 'bg-[#e23636]'} ink-border px-6 py-2 -rotate-3 marvel-shadow`}>
              <span className={`font-bangers text-4xl ${isCandidate ? 'text-[#0c0c0c]' : 'text-white'} tracking-wider`}>
                AUTHORIZED PERSONNEL ONLY
              </span>
            </div>
            
            <div className={`w-24 h-24 mt-4 rounded-none ink-border flex items-center justify-center mx-auto mb-6 marvel-shadow transform ${isCandidate ? 'bg-[#0b2242] rotate-6' : 'bg-[#0c0c0c] -rotate-6'}`}>
              {isCandidate ? (
                <User className="w-12 h-12 text-white" strokeWidth={3} />
              ) : (
                <Building className="w-12 h-12 text-white" strokeWidth={3} />
              )}
            </div>
            <h2 className={`text-6xl font-bangers uppercase tracking-wider mb-2 leading-none ${isCandidate ? 'text-[#0b2242]' : 'text-[#e23636]'} text-3d-white`}>
              {isCandidate ? 'HERO LOGIN' : 'HQ LOGIN'}
            </h2>
          </div>

          {error && (
            <div className="bg-[#e23636] ink-border text-white font-bangers text-2xl tracking-wider p-4 mb-8 text-center marvel-shadow transform rotate-1">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-8">
            <div className="relative">
              {/* Floating Label Style */}
              <label className="absolute -top-4 left-4 bg-[#f4f4f4] px-2 text-2xl font-bangers tracking-wider text-[#0c0c0c] uppercase z-10">
                CODENAME (EMAIL)
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Mail className="h-7 w-7 text-[#0c0c0c]" strokeWidth={3} />
                </div>
                <input
                  type="email"
                  required
                  className="w-full ink-border bg-white px-4 py-5 pl-14 text-xl font-bold focus:outline-none focus:bg-[#f7bf00]/20 transition-colors"
                  placeholder="HERO@SQUAD.COM"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                />
              </div>
            </div>

            <div className="relative">
              <label className="absolute -top-4 left-4 bg-[#f4f4f4] px-2 text-2xl font-bangers tracking-wider text-[#0c0c0c] uppercase z-10">
                SECRET PASSKEY
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Lock className="h-7 w-7 text-[#0c0c0c]" strokeWidth={3} />
                </div>
                <input
                  type="password"
                  className="w-full ink-border bg-white px-4 py-5 pl-14 text-xl font-bold focus:outline-none focus:bg-[#f7bf00]/20 transition-colors"
                  placeholder="•••••••• (OPTIONAL FOR DEV)"
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className={`w-full py-5 text-4xl font-bangers uppercase tracking-wider text-white ink-border marvel-shadow marvel-button mt-10 flex items-center justify-center gap-3 ${isCandidate ? 'bg-[#0b2242] transform -rotate-1' : 'bg-[#e23636] transform rotate-1'}`}
            >
              {loading ? <Loader2 className="w-8 h-8 animate-spin mx-auto" /> : 'ENTER HQ!'}
            </button>
          </form>

          <div className="mt-12 flex flex-col gap-6 text-center bg-[#0c0c0c] text-white ink-border p-6 marvel-shadow-red clip-panel-alt">
            <div className="font-bangers text-2xl tracking-wide">
              NO DOSSIER YET?{' '}
              <Link to={`/register?type=${role}`} className="text-[#f7bf00] hover:text-white underline decoration-4 decoration-[#e23636] ml-2 transition-colors">
                ASSEMBLE ONE!
              </Link>
            </div>
            
            <div className="pt-6 border-t-4 border-white/20 border-dashed font-bangers text-2xl tracking-wide">
              {isCandidate ? (
                <p>EMPLOYER INSTEAD? <Link to="/employer/login" className="text-[#e23636] hover:text-white underline decoration-4 decoration-[#f7bf00] ml-2 transition-colors">SWITCH TO HQ!</Link></p>
              ) : (
                <p>CANDIDATE INSTEAD? <Link to="/candidate/login" className="text-[#0b2242] hover:text-white underline decoration-4 decoration-[#f7bf00] ml-2 transition-colors">SWITCH TO HERO!</Link></p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
