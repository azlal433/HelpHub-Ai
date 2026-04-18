import { useContext, useState } from 'react';
import { AppContext } from '../context/AppContext';
import { Edit3, MapPin, Zap, ShieldCheck, Target, Star, Heart } from 'lucide-react';

const Profile = () => {
  const { user, updateProfile } = useContext(AppContext);
  
  // Local state to hold form input before saving
  const [editData, setEditData] = useState({
    name: user.name,
    location: user.location,
    skills: user.skills
  });

  const handleGlobalSave = () => {
    // This updates the global context and localstorage
    updateProfile(editData);
    alert("Identity updated across the platform!");
  };

  return (
    <div className="max-w-7xl mx-auto px-10 py-12">
      <div className="bg-[#111827] rounded-[48px] p-12 text-white mb-12 relative overflow-hidden shadow-2xl">
        <div className="relative z-10 lg:flex items-center gap-12">
          <div className="w-40 h-40 bg-[#0D9488] rounded-[40px] flex items-center justify-center text-6xl font-black shadow-2xl">
            {user.name[0]}
          </div>
          <div>
            <span className="text-[10px] font-bold text-primary uppercase tracking-[0.4em] mb-4 block underline underline-offset-8">Community Profile</span>
            <h2 className="text-7xl font-black mt-4 tracking-tighter">{user.name}</h2>
            <div className="flex items-center gap-8 mt-6 text-gray-400 font-bold text-sm uppercase tracking-widest">
              <div className="flex items-center gap-2"><MapPin size={18} className="text-primary"/> {user.location}</div>
              <div className="flex items-center gap-2 font-black text-primary">Trust Score {user.trustScore}%</div>
            </div>
          </div>
        </div>
        <div className="absolute top-0 right-0 w-80 h-80 bg-primary blur-[160px] opacity-20 -mr-40 -mt-40"></div>
      </div>

      <div className="grid lg:grid-cols-3 gap-12 items-start">
        <div className="lg:col-span-2 space-y-10">
          <div className="bg-white border border-gray-100 rounded-[48px] p-12 shadow-sm">
            <h3 className="text-5xl font-black tracking-tighter mb-12">Skills and Reputation</h3>
            <div className="grid grid-cols-2 gap-10 border-b border-gray-50 pb-12 mb-12">
              <div>
                <p className="text-[11px] font-black text-gray-400 uppercase tracking-widest mb-2">Trust score</p>
                <span className="text-4xl font-black text-[#111827]">{user.trustScore}%</span>
              </div>
              <div>
                <p className="text-[11px] font-black text-gray-400 uppercase tracking-widest mb-2">Contributions</p>
                <span className="text-4xl font-black text-[#111827]">{user.contributions}</span>
              </div>
            </div>
            <div>
              <p className="text-[11px] font-black text-gray-400 uppercase tracking-widest mb-6">Expertise Domains</p>
              <div className="flex flex-wrap gap-3">
                {user.skills.split(',').map(s => (
                  <span key={s} className="px-6 py-2.5 bg-primary/5 text-primary text-xs font-black rounded-[14px] border border-primary/10 tracking-tight">{s.trim()}</span>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-3 gap-4 mt-12 pt-12 border-t border-gray-50">
               {[{n:'Design Ally', i:<ShieldCheck/>},{n:'Fast Responder', i:<Target/>},{n:'Top Mentor', i:<Star/>}].map(b=>(
                 <div key={b.n} className="flex flex-col items-center p-6 bg-gray-50 rounded-3xl gap-3 border border-gray-100 text-gray-400 group hover:border-primary/50 transition-all">
                    <div className="group-hover:text-primary">{b.i}</div>
                    <span className="text-[10px] font-black uppercase text-dark tracking-tighter">{b.n}</span>
                 </div>
               ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-1">
          <div className="bg-white border border-gray-100 rounded-[48px] p-12 shadow-sm sticky top-28">
            <h4 className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest mb-10 underline underline-offset-8">
              <Edit3 size={16}/> Identity Editor
            </h4>
            <div className="space-y-8">
              <div>
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest block mb-3">Public Name</label>
                <input 
                  type="text" 
                  className="w-full p-5 bg-gray-50 border-none rounded-2xl text-sm font-bold" 
                  defaultValue={user.name}
                  onChange={(e) => setEditData({...editData, name: e.target.value})}
                />
              </div>
              <div>
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest block mb-3">Location</label>
                <input 
                  type="text" 
                  className="w-full p-5 bg-gray-50 border-none rounded-2xl text-sm font-bold" 
                  defaultValue={user.location}
                  onChange={(e) => setEditData({...editData, location: e.target.value})}
                />
              </div>
              <div>
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest block mb-3">Expertise (Comma separated)</label>
                <textarea 
                  className="w-full p-5 bg-gray-50 border-none rounded-2xl text-sm font-bold" 
                  rows="4"
                  defaultValue={user.skills}
                  onChange={(e) => setEditData({...editData, skills: e.target.value})}
                ></textarea>
              </div>
              <button 
                onClick={handleGlobalSave}
                className="w-full bg-primary text-white py-5 rounded-[22px] font-black text-[10px] uppercase tracking-widest shadow-2xl shadow-primary/10 hover:bg-teal-700 transition-all active:scale-95"
              >
                Save Public Identity
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;