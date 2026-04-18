import { BrainCircuit, TrendingUp, AlertTriangle, Lightbulb, BarChart3, Globe, Zap, ArrowUpRight, Search } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const AICenter = () => {
  const navigate = useNavigate();

  const metrics = [
    { title: 'Web Development', val: 'Primary Support Area', desc: 'Most common support area based on active community requests over last 24h.', icon: <TrendingUp size={22} className="text-blue-500"/>, bg: 'bg-blue-50' },
    { title: '02 Flagged', val: 'Urgency Watch', desc: 'Requests currently flagged high priority by the urgency detector needing response.', icon: <AlertTriangle size={22} className="text-orange-500"/>, bg: 'bg-orange-50' },
    { title: '02 Ready', val: 'Mentor Pool', desc: 'Trusted helpers with strong response history and contribution signals currently online.', icon: <Zap size={22} className="text-yellow-500"/>, bg: 'bg-yellow-50' }
  ];

  return (
    <div className="max-w-7xl mx-auto px-10 py-12">
      <div className="bg-[#111827] rounded-[48px] p-12 text-white mb-12 relative overflow-hidden shadow-2xl border border-white/5">
        <div className="relative z-10 lg:flex justify-between items-end">
          <div>
            <span className="text-[10px] font-bold text-[#0D9488] uppercase tracking-[0.4em] mb-4 block underline underline-offset-8">Platform Intelligence</span>
            <h2 className="text-6xl font-black mt-8 leading-tight tracking-tighter">See what the platform <br/> intelligence is noticing.</h2>
            <p className="text-gray-400 mt-8 text-lg max-w-2xl leading-relaxed">
              AI-like insights summarize demand trends, helper readiness, urgency signals, and automated request recommendations for the community.
            </p>
          </div>
          <div className="hidden lg:block pb-2">
             <div className="bg-white/5 border border-white/10 p-6 rounded-[32px] flex items-center gap-4">
                <Globe className="text-primary animate-pulse" />
                <div className="text-xs font-bold uppercase tracking-widest text-gray-500">Live community signals</div>
             </div>
          </div>
        </div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#0D9488] blur-[180px] opacity-20 -mr-48 -mt-48"></div>
      </div>

      <div className="grid lg:grid-cols-3 gap-8 mb-12">
        {metrics.map((m, i) => (
          <div key={i} className="bg-white border border-gray-100 p-10 rounded-[40px] shadow-sm hover:shadow-xl transition-all group">
            <div className="flex justify-between items-start mb-10">
              <div>
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.3em] mb-3">{m.val}</p>
                <h3 className="text-3xl font-black text-[#111827] tracking-tight leading-tight">{m.title}</h3>
              </div>
              <div className={`${m.bg} p-4 rounded-2xl group-hover:scale-110 transition-transform`}>
                {m.icon}
              </div>
            </div>
            <p className="text-sm text-gray-500 leading-relaxed font-medium">{m.desc}</p>
          </div>
        ))}
      </div>

      <div className="bg-white border border-gray-100 rounded-[48px] p-12 shadow-sm">
        <div className="flex items-center gap-4 mb-12">
          <div className="bg-[#0D9488]/10 p-3 rounded-2xl text-[#0D9488]">
            <BrainCircuit size={24}/>
          </div>
          <div>
            <h4 className="text-[10px] font-bold text-[#111827] uppercase tracking-[0.4em]">AI Recommendations</h4>
            <p className="text-gray-400 text-xs mt-1">Smarter matches detected by the algorithm</p>
          </div>
        </div>

        <div className="space-y-6">
          {[
            { t: "Need help", d: "AI summary: Web Development request with high urgency. Best suited for members with relevant technical expertise.", c: "Web Development", u: "High" },
            { t: "Need help making my portfolio responsive before demo day", d: "Responsive layout issue with a short deadline. Best helpers are frontend mentors comfortable with CSS grids and media queries.", c: "Web Development", u: "High" },
            { t: "Looking for Figma feedback on a volunteer event poster", d: "A visual design critique request where feedback on hierarchy, spacing, and messaging would create the most value.", c: "Design", u: "Medium" },
            { t: "Need mock interview support for internship applications", d: "Career coaching request focused on confidence-building, behavioral answers, and entry-level frontend interviews.", c: "Career", u: "Low" }
          ].map((item, i) => (
            <div key={i} className="p-8 bg-[#F9FAFB] border border-gray-100 rounded-[32px] group hover:border-[#0D9488]/30 transition-all cursor-pointer shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <h5 className="font-bold text-xl text-[#111827] group-hover:text-[#0D9488] transition-colors tracking-tight">{item.t}</h5>
                <div className="flex gap-3">
                  <span className="px-5 py-1.5 bg-white text-[10px] font-bold rounded-full border border-gray-200 uppercase tracking-widest text-gray-500">{item.c}</span>
                  <span className="px-5 py-1.5 bg-white text-[10px] font-bold rounded-full border border-gray-200 uppercase tracking-widest text-gray-500">{item.u}</span>
                </div>
              </div>
              <p className="text-gray-500 text-sm leading-relaxed max-w-4xl italic font-medium">"{item.d}"</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AICenter;