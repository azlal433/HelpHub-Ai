import { Trophy, Medal, Target, ShieldCheck, Star, Award } from 'lucide-react';

const Leaderboard = () => {
  const topHelpers = [
    { id: 1, rank: 1, name: "Ayesha Khan", skills: "Figma, UI/UX, HTML/CSS", score: "96%", contributions: 42, color: "bg-yellow-500" },
    { id: 2, rank: 2, name: "Hassan Ali", skills: "JavaScript, React, Git/GitHub", score: "88%", contributions: 24, color: "bg-slate-300" },
    { id: 3, rank: 3, name: "Sara Noor", skills: "Python, Data Analysis", score: "74%", contributions: 11, color: "bg-orange-400" },
  ];

  return (
    <div className="max-w-7xl mx-auto px-10 py-12">
      {/* Page Header */}
      <div className="bg-[#111827] rounded-[40px] p-12 text-white mb-12 relative overflow-hidden">
        <div className="relative z-10">
          <span className="text-[10px] font-bold text-gray-500 uppercase tracking-[0.3em]">Leaderboard</span>
          <h2 className="text-5xl font-bold mt-6 leading-tight">Recognize the people who keep the <br/> community moving.</h2>
          <p className="text-gray-400 mt-6 text-sm">Trust score, contribution count, and badges create visible momentum for reliable helpers.</p>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-10">
        
        {/* Left: Rankings */}
        <div className="space-y-6">
          <div className="bg-white border border-gray-100 rounded-[32px] p-10 shadow-sm h-full">
            <div className="flex items-center gap-2 mb-8">
              <Trophy size={20} className="text-[#0D9488]" />
              <h3 className="font-bold text-xl uppercase tracking-wider text-gray-400 text-xs">Top Helpers</h3>
            </div>
            
            <h4 className="text-4xl font-bold mb-10">Rankings</h4>

            <div className="space-y-4">
              {topHelpers.map((user) => (
                <div key={user.id} className="flex items-center justify-between p-6 rounded-2xl border border-gray-50 hover:bg-gray-50 transition-all group">
                  <div className="flex items-center gap-6">
                    <div className={`w-12 h-12 rounded-full ${user.color} flex items-center justify-center text-white font-bold`}>
                      #{user.rank}
                    </div>
                    <div>
                      <h5 className="font-bold text-[#111827] group-hover:text-[#0D9488] transition-colors">{user.name}</h5>
                      <p className="text-xs text-gray-400 mt-1">{user.skills}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-[#111827]">{user.score}</p>
                    <p className="text-[10px] text-gray-400 uppercase tracking-widest mt-1">{user.contributions} contributions</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Badge System */}
        <div className="space-y-6">
          <div className="bg-white border border-gray-100 rounded-[32px] p-10 shadow-sm h-full">
             <div className="flex items-center gap-2 mb-8">
              <Award size={20} className="text-[#0D9488]" />
              <h3 className="font-bold text-xl uppercase tracking-wider text-gray-400 text-xs">Badge System</h3>
            </div>
            
            <h4 className="text-4xl font-bold mb-10">Trust and achievement</h4>

            <div className="space-y-6">
              <div className="p-6 rounded-2xl bg-gray-50 border border-gray-100">
                <div className="flex gap-4 items-start">
                  <div className="bg-[#0D9488]/10 p-3 rounded-xl">
                    <ShieldCheck size={20} className="text-[#0D9488]" />
                  </div>
                  <div>
                    <h5 className="font-bold text-sm">Design Ally</h5>
                    <p className="text-xs text-gray-500 mt-2 leading-relaxed">Earned by completing 10+ design critiques with a trust score above 90%.</p>
                  </div>
                </div>
              </div>

              <div className="p-6 rounded-2xl bg-gray-50 border border-gray-100">
                <div className="flex gap-4 items-start">
                  <div className="bg-[#0D9488]/10 p-3 rounded-xl">
                    <Target size={20} className="text-[#0D9488]" />
                  </div>
                  <div>
                    <h5 className="font-bold text-sm">Fast Responder</h5>
                    <p className="text-xs text-gray-500 mt-2 leading-relaxed">Awarded to members who offer help within the first 30 minutes of a request.</p>
                  </div>
                </div>
              </div>

              <div className="p-6 rounded-2xl bg-gray-50 border border-gray-100">
                <div className="flex gap-4 items-start">
                  <div className="bg-[#0D9488]/10 p-3 rounded-xl">
                    <Star size={20} className="text-[#0D9488]" />
                  </div>
                  <div>
                    <h5 className="font-bold text-sm">Top Mentor</h5>
                    <p className="text-xs text-gray-500 mt-2 leading-relaxed">Our highest honor for members who consistently provide high-quality support.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Leaderboard;