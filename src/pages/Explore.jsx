import { useState, useEffect } from 'react';
import { db } from '../firebase/config';
import { collection, query, orderBy, onSnapshot } from 'firebase/firestore';
import { MapPin, ArrowUpRight, Filter, Search, Clock, Users, Zap, Globe, Sparkles } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Explore = () => {
  const navigate = useNavigate();
  const [requests, setRequests] = useState([]);
  const [filteredRequests, setFilteredRequests] = useState([]);
  const [loading, setLoading] = useState(true);

  // Filters State
  const [catFilter, setCatFilter] = useState('All categories');
  const [urgencyFilter, setUrgencyFilter] = useState('All urgency levels');

  useEffect(() => {
    const q = query(collection(db, "requests"), orderBy("createdAt", "desc"));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setRequests(data);
      setFilteredRequests(data);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    let result = requests;
    if (catFilter !== 'All categories') result = result.filter(r => r.category === catFilter);
    if (urgencyFilter !== 'All urgency levels') result = result.filter(r => r.urgency === urgencyFilter);
    setFilteredRequests(result);
  }, [catFilter, urgencyFilter, requests]);

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center bg-white">
      <div className="flex flex-col items-center gap-6">
        <div className="w-16 h-16 border-4 border-[#0D9488] border-t-transparent rounded-full animate-spin shadow-xl shadow-teal-900/10"></div>
        <p className="font-black text-[#0D9488] animate-pulse uppercase tracking-[0.4em] text-[10px]">AI Syncing Ecosystem...</p>
      </div>
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto px-10 py-12">
      {/* Premium Header */}
      <div className="bg-[#111827] rounded-[64px] p-16 text-white mb-16 relative overflow-hidden shadow-[0_32px_64px_-12px_rgba(0,0,0,0.5)]">
        <div className="relative z-10 lg:flex justify-between items-end">
          <div>
            <span className="text-[10px] font-black text-[#0D9488] uppercase tracking-[0.4em] mb-6 block underline underline-offset-8 decoration-2">Community Feed Explorer</span>
            <h2 className="text-7xl font-black mt-8 leading-[1.05] tracking-tighter">Browse help requests with <br/> filterable community context.</h2>
            <p className="text-gray-400 mt-10 text-xl max-w-2xl leading-relaxed font-medium">Filter by technical category, urgency level, and specific skills to surface the best matches for your professional expertise.</p>
          </div>
          <div className="hidden lg:flex gap-12 mt-10 lg:mt-0 pb-4 pr-4">
            <div className="text-center">
              <h4 className="text-4xl font-black tracking-tighter">{requests.length}</h4>
              <p className="text-[10px] text-gray-500 uppercase font-black tracking-[0.2em] mt-3">Active Posts</p>
            </div>
            <div className="text-center border-l border-white/10 pl-12">
              <h4 className="text-4xl font-black text-[#0D9488] tracking-tighter">0%</h4>
              <p className="text-[10px] text-gray-500 uppercase font-black tracking-[0.2em] mt-3">Unmatched</p>
            </div>
          </div>
        </div>
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#0D9488] blur-[200px] opacity-20 -mr-48 -mt-48"></div>
      </div>

      <div className="grid lg:grid-cols-4 gap-12 items-start">
        
        {/* Advanced Filters Sidebar */}
        <div className="lg:col-span-1 space-y-10 sticky top-32">
          <div className="bg-white border border-gray-100 rounded-[48px] p-12 shadow-sm">
            <div className="flex items-center gap-4 mb-12">
              <div className="bg-[#0D9488]/10 p-3 rounded-2xl text-[#0D9488]">
                <Filter size={24} />
              </div>
              <h3 className="font-black text-2xl text-[#111827] tracking-tighter leading-none">Refine feed</h3>
            </div>

            <div className="space-y-12">
              <div>
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] block mb-5 ml-1">Search Context</label>
                <div className="relative">
                  <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-300" size={18} />
                  <input type="text" placeholder="Keywords..." className="w-full pl-14 p-5 bg-gray-50 border-none rounded-[24px] text-sm font-bold focus:ring-4 focus:ring-[#0D9488]/5 transition-all" />
                </div>
              </div>

              <div>
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] block mb-5 ml-1">Main Category</label>
                <select 
                  onChange={(e) => setCatFilter(e.target.value)}
                  className="w-full p-5 bg-gray-50 border-none rounded-[24px] text-sm font-black text-[#111827] focus:ring-4 focus:ring-[#0D9488]/5 transition-all appearance-none cursor-pointer"
                >
                  <option>All categories</option>
                  <option>Web Development</option>
                  <option>Design</option>
                  <option>Career</option>
                </select>
              </div>

              <div>
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] block mb-5 ml-1">Priority Level</label>
                <select 
                  onChange={(e) => setUrgencyFilter(e.target.value)}
                  className="w-full p-5 bg-gray-50 border-none rounded-[24px] text-sm font-black text-[#111827] focus:ring-4 focus:ring-[#0D9488]/5 transition-all appearance-none cursor-pointer"
                >
                  <option>All urgency levels</option>
                  <option>High</option>
                  <option>Medium</option>
                  <option>Low</option>
                </select>
              </div>
            </div>
          </div>
          
          <div className="bg-[#111827] rounded-[40px] p-10 text-white relative overflow-hidden shadow-xl">
            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-6">
                <Sparkles className="text-[#0D9488]" size={18} />
                <h5 className="font-black text-[#0D9488] text-[10px] uppercase tracking-[0.3em]">AI Ecosystem Pulse</h5>
              </div>
              <p className="text-xs text-gray-400 leading-relaxed font-medium">
                Our algorithm detects that <span className="text-white font-bold italic underline underline-offset-4 decoration-[#0D9488] decoration-2">React Mentors</span> are currently in the highest demand globally.
              </p>
            </div>
            <div className="absolute bottom-[-30px] right-[-30px] w-32 h-32 bg-[#0D9488] blur-3xl opacity-20"></div>
          </div>
        </div>

        {/* Live Community Feed List */}
        <div className="lg:col-span-3 space-y-10">
          {filteredRequests.length === 0 ? (
            <div className="bg-white border border-dashed border-gray-200 rounded-[56px] p-24 text-center">
               <div className="bg-gray-50 w-20 h-20 rounded-[32px] flex items-center justify-center mx-auto mb-10 shadow-inner">
                 <Globe className="text-gray-300" size={32} />
               </div>
               <h4 className="text-3xl font-black text-[#111827] tracking-tighter">No live requests matched.</h4>
               <p className="text-gray-400 text-lg mt-4 font-medium max-w-md mx-auto">Adjust your filters or be the first to post a technical challenge to the community.</p>
            </div>
          ) : (
            filteredRequests.map((req) => (
              <div key={req.id} className="bg-white border border-gray-50 rounded-[56px] p-12 shadow-sm hover:shadow-[0_40px_80px_-20px_rgba(0,0,0,0.08)] hover:scale-[1.01] transition-all group relative overflow-hidden">
                <div className="flex flex-wrap gap-4 mb-10">
                  <span className="px-6 py-2.5 bg-[#0D9488]/5 text-[#0D9488] text-[10px] font-black rounded-full uppercase tracking-[0.2em] border border-[#0D9488]/10">{req.category}</span>
                  <span className={`px-6 py-2.5 ${req.urgency === 'High' ? 'bg-red-50 text-red-500' : 'bg-gray-100 text-gray-500'} text-[10px] font-black rounded-full uppercase tracking-[0.2em]`}>{req.urgency} Urgency</span>
                  <span className="px-6 py-2.5 bg-gray-50 text-gray-400 text-[10px] font-black rounded-full uppercase tracking-[0.2em]">{req.status || 'Open'}</span>
                </div>

                <h3 className="text-4xl font-black text-[#111827] mb-6 leading-[1.1] tracking-tighter group-hover:text-[#0D9488] transition-colors">{req.title}</h3>
                <p className="text-gray-500 text-lg leading-relaxed mb-12 max-w-3xl line-clamp-3 font-medium">{req.description}</p>

                {req.tags && req.tags.length > 0 && (
                  <div className="flex flex-wrap gap-3 mb-12">
                    {req.tags.map(tag => (
                      <span key={tag} className="px-5 py-2 bg-gray-50 text-gray-400 text-[11px] font-black rounded-2xl border border-gray-100 transition-colors uppercase tracking-tight">#{tag}</span>
                    ))}
                  </div>
                )}

                <div className="pt-12 border-t border-gray-50 flex flex-col sm:flex-row gap-8 sm:items-center justify-between">
                  <div className="flex items-center gap-5">
                    <div className="w-14 h-14 bg-[#111827] rounded-[24px] flex items-center justify-center text-white font-black text-sm group-hover:bg-[#0D9488] transition-colors shadow-lg shadow-black/10">
                      {req.user?.[0]}
                    </div>
                    <div>
                      <p className="text-base font-black text-[#111827] tracking-tight">{req.user}</p>
                      <div className="flex items-center gap-2 text-gray-400 mt-1.5">
                        <MapPin size={14} className="text-[#0D9488]"/>
                        <span className="text-[11px] font-bold uppercase tracking-widest">{req.location || 'Remote Node'} • {req.helpers || 1} Interested</span>
                      </div>
                    </div>
                  </div>
                  <button 
                    onClick={() => navigate(`/request-detail/${req.id}`)}
                    className="bg-[#111827] text-white px-10 py-5 rounded-[24px] font-black text-[10px] uppercase tracking-[0.3em] flex items-center justify-center gap-3 hover:bg-[#0D9488] transition-all active:scale-95 shadow-xl shadow-black/5"
                  >
                    Open detailed context <ArrowUpRight size={20} />
                  </button>
                </div>
                
                {/* Visual Premium Accent */}
                <div className="absolute bottom-0 right-0 w-3 h-0 group-hover:h-full bg-[#0D9488] transition-all duration-700"></div>
              </div>
            ))
          )}
        </div>

      </div>
    </div>
  );
};

export default Explore;