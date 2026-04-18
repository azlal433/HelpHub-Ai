import { ArrowRight, Zap, Users, ShieldCheck } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Home = () => {
  const navigate = useNavigate();
  return (
    <div className="max-w-7xl mx-auto px-10 py-12">
      <header className="grid lg:grid-cols-2 gap-16 items-center mb-20">
        <div>
          <span className="text-primary font-bold text-xs tracking-[0.2em] uppercase mb-4 block underline underline-offset-8">SMIT Grand Coding Night 2026</span>
          <h1 className="text-7xl font-extrabold leading-[1.05] text-dark tracking-tighter">
            Find help faster. <br />
            <span className="text-gray-300">Become help that matters.</span>
          </h1>
          <p className="text-gray-500 mt-8 text-lg leading-relaxed max-w-lg">
            HelpHub AI is a community-powered support network for students, mentors, and creators. Ask for help, offer help, and let AI surface smarter matches.
          </p>
          <div className="flex gap-4 mt-12">
            <button onClick={() => navigate('/auth')} className="bg-primary text-white px-10 py-5 rounded-[24px] font-bold flex items-center gap-2 hover:bg-teal-700 transition-all shadow-2xl shadow-primary/20 active:scale-95">
              Open product demo <ArrowRight size={20} />
            </button>
            <button onClick={() => navigate('/explore')} className="px-10 py-5 rounded-[24px] font-bold border border-gray-200 hover:bg-gray-50 transition-all">
              Post a request
            </button>
          </div>
          <div className="flex gap-16 mt-20 pt-10 border-t border-gray-100">
            {[{v:'384+',l:'Members'},{v:'72+',l:'Requests'},{v:'69+',l:'Solved'}].map(s=>(
              <div key={s.l}>
                <h3 className="text-3xl font-black text-dark tracking-tighter">{s.v}</h3>
                <p className="text-gray-400 text-[10px] mt-1 uppercase tracking-widest font-bold">{s.l}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="bg-dark rounded-[48px] p-12 text-white relative overflow-hidden shadow-2xl border border-white/5">
          <div className="relative z-10">
            <span className="text-[10px] font-bold text-gray-500 uppercase tracking-[0.3em]">Live Product Feel</span>
            <h2 className="text-4xl font-bold mt-6 leading-tight tracking-tight">More than a form. <br/> More like an ecosystem.</h2>
            <p className="text-gray-400 mt-6 text-sm leading-relaxed">
              A polished multi-page experience inspired by product platforms, with AI summaries and real-time community signals.
            </p>
            <div className="mt-12 space-y-6">
              {[
                {t:'AI request intelligence', d:'Auto-categorization and urgency detection.', i:<Zap size={18}/>},
                {t:'Community trust graph', d:'Badges, helper rankings, and trust score boosts.', i:<Users size={18}/>},
                {t:'100% Reputation', d:'Top trust score currently active across the network.', i:<ShieldCheck size={18}/>}
              ].map(f=>(
                <div key={f.t} className="bg-white/5 border border-white/10 p-5 rounded-3xl flex gap-5 items-center">
                  <div className="bg-primary/20 p-3 rounded-2xl text-primary">{f.i}</div>
                  <div>
                    <h4 className="font-bold text-sm">{f.t}</h4>
                    <p className="text-xs text-gray-500 mt-1">{f.d}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary blur-[120px] opacity-20 -mr-32 -mt-32"></div>
        </div>
      </header>
    </div>
  );
};

export default Home;