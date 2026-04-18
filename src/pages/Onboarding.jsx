import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { User, MapPin, Sparkles, BrainCircuit, CheckCircle2, ArrowRight, ShieldCheck } from 'lucide-react';

const Onboarding = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ name: '', location: '', interests: '', skills: '' });
  const [aiSkillSuggestions, setAiSkillSuggestions] = useState([]);

  // MANDATORY AI LOGIC: Suggesting skills based on typed interests
  useEffect(() => {
    const interestArr = formData.interests.toLowerCase();
    let suggestions = [];
    if (interestArr.includes('web') || interestArr.includes('code') || interestArr.includes('react')) {
      suggestions = ['React.js', 'Node.js', 'Tailwind CSS', 'Next.js'];
    }
    if (interestArr.includes('design') || interestArr.includes('figma') || interestArr.includes('ui')) {
      suggestions = ['User Research', 'Prototyping', 'Design Systems', 'Figma Mastery'];
    }
    if (interestArr.includes('career') || interestArr.includes('job') || interestArr.includes('interview')) {
      suggestions = ['Mock Interviews', 'Resume Engineering', 'LinkedIn Optimization'];
    }
    if (interestArr.includes('community') || interestArr.includes('event')) {
      suggestions = ['Public Speaking', 'Event Management', 'Conflict Resolution'];
    }
    setAiSkillSuggestions(suggestions);
  }, [formData.interests]);

  const handleSave = () => {
    // Save to local session to simulate a logged-in user with a profile
    const existingUser = JSON.parse(localStorage.getItem('user')) || {};
    localStorage.setItem('user', JSON.stringify({ ...existingUser, ...formData }));
    navigate('/dashboard');
  };

  return (
    <div className="max-w-7xl mx-auto px-10 py-12">
      <div className="bg-[#111827] rounded-[48px] p-12 text-white mb-12 relative overflow-hidden shadow-2xl">
        <div className="relative z-10">
          <span className="text-[10px] font-bold text-gray-500 uppercase tracking-[0.3em] mb-4 block underline underline-offset-8">Step 2: Profile Customization</span>
          <h2 className="text-6xl font-black mt-6 leading-tight tracking-tighter">Define your place in the <br/> support ecosystem.</h2>
          <p className="text-gray-400 mt-6 text-lg max-w-xl">Our AI will use these details to match you with requests where your skills can make the biggest impact.</p>
        </div>
        <div className="absolute top-0 right-0 w-80 h-80 bg-[#0D9488] blur-[140px] opacity-10 -mr-40 -mt-40"></div>
      </div>

      <div className="grid lg:grid-cols-3 gap-12 items-start">
        <div className="lg:col-span-2">
          <div className="bg-white border border-gray-100 rounded-[48px] p-12 shadow-sm">
            <h3 className="text-4xl font-bold text-[#111827] mb-10 tracking-tight">Update your identity</h3>
            
            <div className="space-y-10">
              <div className="grid grid-cols-2 gap-8">
                <div>
                  <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-4 block">Public Display Name</label>
                  <input 
                    type="text" 
                    placeholder="e.g. Ayesha Khan" 
                    className="w-full p-5 bg-gray-50 border-none rounded-[20px] text-sm font-semibold focus:ring-4 focus:ring-[#0D9488]/10 transition-all"
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                  />
                </div>
                <div>
                  <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-4 block">Current Location</label>
                  <input 
                    type="text" 
                    placeholder="Karachi, Pakistan" 
                    className="w-full p-5 bg-gray-50 border-none rounded-[20px] text-sm font-semibold focus:ring-4 focus:ring-[#0D9488]/10 transition-all"
                    onChange={(e) => setFormData({...formData, location: e.target.value})}
                  />
                </div>
              </div>

              <div>
                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-4 block italic">What are you passionate about? (Interests)</label>
                <input 
                  type="text" 
                  placeholder="Web Development, UI/UX, Career Coaching..." 
                  className="w-full p-5 bg-gray-50 border-none rounded-[20px] text-sm font-semibold focus:ring-4 focus:ring-[#0D9488]/10 transition-all"
                  onChange={(e) => setFormData({...formData, interests: e.target.value})}
                />
              </div>

              <div>
                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-4 block">Detailed Bio / Current Skills</label>
                <textarea 
                  rows="4" 
                  placeholder="Tell the community what you can help with or what you want to learn..." 
                  className="w-full p-5 bg-gray-50 border-none rounded-[24px] text-sm font-semibold leading-relaxed focus:ring-4 focus:ring-[#0D9488]/10 transition-all"
                  onChange={(e) => setFormData({...formData, skills: e.target.value})}
                ></textarea>
              </div>

              <div className="pt-6">
                <button 
                  onClick={handleSave}
                  className="w-full bg-[#0D9488] text-white py-5 rounded-[22px] font-bold text-sm flex items-center justify-center gap-2 hover:bg-teal-700 transition-all shadow-xl shadow-teal-900/10 active:scale-95 group"
                >
                  Complete Onboarding <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* AI Sidebar */}
        <div className="lg:col-span-1">
          <div className="bg-[#F8FAFC] border-2 border-[#0D9488]/10 rounded-[40px] p-10 sticky top-28 shadow-sm">
            <div className="flex items-center gap-3 mb-8 text-[#0D9488]">
              <Sparkles size={20} />
              <h3 className="font-bold text-lg uppercase tracking-widest text-xs">AI Onboarding Assistant</h3>
            </div>
            
            <p className="text-[13px] text-gray-500 leading-relaxed mb-10">
              Based on your typed interests, we’ve detected that you might be highly effective in helping others with these specific areas:
            </p>

            <div className="space-y-4">
              {aiSkillSuggestions.length > 0 ? aiSkillSuggestions.map((skill) => (
                <div key={skill} className="flex items-center gap-3 p-4 bg-white border border-[#0D9488]/10 rounded-2xl shadow-sm group hover:border-[#0D9488]/40 transition-all">
                   <div className="bg-[#0D9488]/10 p-2 rounded-lg text-[#0D9488]">
                      <BrainCircuit size={16} />
                   </div>
                   <span className="text-sm font-bold text-[#111827]">{skill}</span>
                   <CheckCircle2 size={14} className="ml-auto text-primary opacity-50" />
                </div>
              )) : (
                <div className="py-12 text-center">
                  <p className="text-xs text-gray-300 italic">Start typing your interests to generate AI skill suggestions.</p>
                </div>
              )}
            </div>

            <div className="mt-10 pt-10 border-t border-gray-200">
              <div className="flex items-center gap-3 text-gray-400">
                <ShieldCheck size={16} />
                <span className="text-[10px] font-bold uppercase tracking-widest">Trust Signal Verification</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Onboarding;