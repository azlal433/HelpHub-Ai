import { LayoutDashboard, Zap, Clock, CheckCircle2, Plus, ArrowUpRight, BrainCircuit, Activity } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Dashboard = () => {
  const navigate = useNavigate();

  const stats = [
    { label: 'Active Requests', val: '04', color: 'text-blue-500', bg: 'bg-blue-50', icon: <LayoutDashboard size={20}/> },
    { label: 'Pending Help', val: '02', color: 'text-orange-500', bg: 'bg-orange-50', icon: <Clock size={20}/> },
    { label: 'Solved Case', val: '28', color: 'text-green-500', bg: 'bg-green-50', icon: <CheckCircle2 size={20}/> },
    { label: 'Trust Score', val: '98%', color: 'text-primary', bg: 'bg-primary/5', icon: <Zap size={20}/> },
  ];

  return (
    <div className="max-w-7xl mx-auto px-10 py-12">
      {/* Header with Quick Action */}
      <div className="lg:flex justify-between items-end mb-12">
        <div>
          <span className="text-[10px] font-bold text-primary uppercase tracking-[0.3em] mb-3 block underline underline-offset-8">User Dashboard</span>
          <h2 className="text-6xl font-bold text-dark">Welcome back, <br/> Ayesha Khan.</h2>
          <p className="text-gray-500 mt-6 text-lg max-w-lg">Your support network is active. 3 new matches found based on your React expertise.</p>
        </div>
        <button 
          onClick={() => navigate('/create-request')} 
          className="bg-primary text-white px-10 py-5 rounded-[24px] font-bold flex items-center gap-3 shadow-2xl shadow-primary/20 hover:bg-teal-700 transition-all active:scale-95 mt-10 lg:mt-0"
        >
          <Plus size={22} /> Create Request
        </button>
      </div>

      {/* Mandatory Stats Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
        {stats.map((s, i) => (
          <div key={i} className="bg-white border border-gray-100 p-10 rounded-[40px] shadow-sm hover:shadow-lg transition-all group">
            <div className={`${s.bg} ${s.color} w-14 h-14 rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform`}>
              {s.icon}
            </div>
            <p className="text-[11px] font-bold text-gray-400 uppercase tracking-[0.2em] mb-2">{s.label}</p>
            <h3 className="text-5xl font-bold text-dark">{s.val}</h3>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-12">
        {/* Recent Activity List */}
        <div className="lg:col-span-2 space-y-8">
          <div className="flex items-center justify-between px-2">
            <h4 className="font-bold text-gray-400 uppercase text-[11px] tracking-[0.3em] flex items-center gap-3">
              <Activity size={16} /> Recent requests
            </h4>
            <button onClick={() => navigate('/explore')} className="text-xs font-bold text-primary hover:underline underline-offset-4">View feed</button>
          </div>
          
          <div className="bg-white border border-gray-50 rounded-[40px] p-10 shadow-sm space-y-2">
             {[
               { title: "Need help with React props", status: "Active", time: "2h ago", color: "bg-primary/10 text-primary" },
               { title: "Portfolio layout issue", status: "Active", time: "5h ago", color: "bg-primary/10 text-primary" },
               { title: "Career guidance call", status: "Solved", time: "1d ago", color: "bg-green-50 text-green-600" },
               { title: "Figma component review", status: "Solved", time: "2d ago", color: "bg-green-50 text-green-600" },
             ].map((item, i) => (
               <div key={i} className="flex items-center justify-between py-6 group cursor-pointer border-b border-gray-50 last:border-0">
                  <div className="flex items-center gap-6">
                    <div className="w-10 h-10 bg-gray-50 rounded-xl flex items-center justify-center text-gray-300 group-hover:bg-primary/5 group-hover:text-primary transition-colors">
                      <Clock size={16}/>
                    </div>
                    <div>
                      <p className="font-bold text-dark text-lg group-hover:text-primary transition-colors">{item.title}</p>
                      <p className="text-xs text-gray-400 font-medium mt-1 uppercase tracking-widest">{item.time}</p>
                    </div>
                  </div>
                  <div className={`text-[10px] font-bold px-4 py-2 rounded-full uppercase tracking-tighter ${item.color}`}>
                    {item.status}
                  </div>
               </div>
             ))}
          </div>
        </div>

        {/* AI Center Preview Sidebar */}
        <div className="lg:col-span-1 space-y-8">
           <h4 className="font-bold text-gray-400 uppercase text-[11px] tracking-[0.3em] px-2 flex items-center gap-3">
             <BrainCircuit size={16} /> Intelligence Hub
           </h4>
          <div className="bg-[#111827] rounded-[48px] p-10 text-white relative overflow-hidden shadow-2xl">
            <div className="relative z-10">
              <span className="text-[10px] font-bold text-primary uppercase tracking-[0.4em] mb-6 block">AI Insights</span>
              <p className="text-xl font-bold leading-relaxed">
                Rising demand in <span className="text-primary italic">Interview Prep</span>. 
              </p>
              <p className="text-gray-400 text-sm mt-6 leading-relaxed">
                Your expertise in React & UI/UX makes you a <span className="text-white font-bold">96% match</span> for 3 current community requests.
              </p>
              
              <div className="mt-12 space-y-6 pt-10 border-t border-white/5">
                <div className="flex justify-between items-center text-xs">
                  <span className="text-gray-500 font-bold uppercase tracking-widest">Global Trend</span>
                  <span className="font-bold text-primary">Web Dev</span>
                </div>
                <div className="flex justify-between items-center text-xs">
                  <span className="text-gray-500 font-bold uppercase tracking-widest">Avg Response</span>
                  <span className="font-bold text-white">42 mins</span>
                </div>
              </div>

              <button 
                onClick={() => navigate('/ai-center')}
                className="w-full mt-10 py-5 bg-white/5 border border-white/10 rounded-[20px] text-xs font-bold hover:bg-white/10 transition-all flex items-center justify-center gap-2 group"
              >
                Go to AI Center <ArrowUpRight size={16} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"/>
              </button>
            </div>
            {/* Subtle Glow */}
            <div className="absolute top-[-40px] right-[-40px] w-64 h-64 bg-primary blur-[120px] opacity-10"></div>
          </div>

          <div className="bg-white border border-gray-100 rounded-[32px] p-8 text-center flex flex-col items-center">
             <div className="w-12 h-12 bg-primary/10 text-primary rounded-full flex items-center justify-center mb-4">
               <Zap size={20}/>
             </div>
             <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Reputation Boost</p>
             <p className="text-xs text-gray-500 mt-2">Solve 2 more requests to reach <br/> <span className="text-dark font-bold">Mentor Status</span>.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;