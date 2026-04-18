import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { db } from '../firebase/config';
import { doc, getDoc, updateDoc } from 'firebase/firestore';
import { BrainCircuit, MessageSquare, CheckCircle, User, MapPin, Clock, ChevronLeft } from 'lucide-react';

const RequestDetail = () => {
  const { id } = useParams(); // To get specific request from URL
  const navigate = useNavigate();
  const [request, setRequest] = useState(null);

  // Logic to mark as solved in Firebase
 // ... inside the component ...
const handleSolve = async () => {
  try {
    const requestRef = doc(db, "requests", id);
    
    // 1. Update the request status
    await updateDoc(requestRef, {
      status: "Solved"
    });

    // 2. Bonus Logic: Increase User Trust Score (Simulated)
    // In a real app, you'd find the helper's ID and update their trust score
    alert("Request marked as solved! The community thanks you.");
    navigate('/explore');
  } catch (error) {
    console.error("Error updating status:", error);
  }
};

  return (
    <div className="max-w-7xl mx-auto px-10 py-12">
      <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-gray-400 font-bold text-xs uppercase tracking-widest mb-8 hover:text-primary transition-colors">
        <ChevronLeft size={16}/> Back to feed
      </button>

      {/* Header Banner */}
      <div className="bg-[#111827] rounded-[48px] p-12 text-white mb-12 relative overflow-hidden shadow-2xl">
        <div className="relative z-10">
          <div className="flex gap-3 mb-8">
            <span className="px-5 py-2 bg-primary/20 text-primary text-[10px] font-bold rounded-full uppercase tracking-widest">Web Development</span>
            <span className="px-5 py-2 bg-white/5 text-orange-400 text-[10px] font-bold rounded-full uppercase tracking-widest">High Urgency</span>
          </div>
          <h2 className="text-6xl font-bold leading-tight max-w-4xl">Need help making my portfolio responsive before demo day</h2>
          <p className="text-gray-400 mt-8 text-lg max-w-2xl leading-relaxed">
            Applying to frontend internships and need someone to practice behavioral and technical interview questions with me.
          </p>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-12 items-start">
        <div className="lg:col-span-2 space-y-10">
          {/* AI Summary Card (FROM PDF/SS) */}
          <div className="bg-white border border-gray-100 rounded-[40px] p-10 shadow-sm">
            <h4 className="text-[11px] font-bold text-gray-400 uppercase tracking-[0.3em] mb-8">AI Intelligence Summary</h4>
            <div className="bg-primary/5 border border-primary/10 p-8 rounded-[32px] flex gap-6 items-start">
              <div className="bg-white p-3 rounded-2xl shadow-sm text-primary">
                <BrainCircuit size={28} />
              </div>
              <p className="text-primary font-medium italic leading-relaxed text-lg">
                "This request involves entry-level frontend challenges. Best suited for mentors comfortable with CSS Grids, Media Queries, and responsive design patterns."
              </p>
            </div>

            <div className="mt-12 flex gap-4">
              <button onClick={() => navigate('/messages')} className="flex-1 bg-primary text-white py-5 rounded-[20px] font-bold flex items-center justify-center gap-3 shadow-xl shadow-primary/20 hover:bg-teal-700 transition-all active:scale-95">
                <MessageSquare size={18} /> I can help
              </button>
              <button onClick={handleSolve} className="px-10 py-5 border border-gray-100 rounded-[20px] font-bold text-gray-600 hover:bg-gray-50 transition-all">
                Mark as solved
              </button>
            </div>
          </div>
        </div>

        {/* Requester Info Sidebar */}
        <div className="lg:col-span-1 space-y-8">
          <div className="bg-white border border-gray-100 rounded-[40px] p-10 shadow-sm">
            <h4 className="text-[11px] font-bold text-gray-400 uppercase tracking-[0.3em] mb-8">Requester</h4>
            <div className="flex items-center gap-4 mb-8">
              <div className="w-14 h-14 bg-gray-100 rounded-2xl flex items-center justify-center text-gray-400 font-bold">SN</div>
              <div>
                <p className="font-bold text-dark text-lg">Sara Noor</p>
                <div className="flex items-center gap-2 text-gray-400 text-xs mt-1">
                  <MapPin size={12}/> <span>Karachi, PK</span>
                </div>
              </div>
            </div>
            <div className="pt-8 border-t border-gray-50 space-y-4">
              <div className="flex justify-between text-xs font-bold">
                <span className="text-gray-400 uppercase tracking-widest">Member Since</span>
                <span className="text-dark">April 2026</span>
              </div>
              <div className="flex justify-between text-xs font-bold">
                <span className="text-gray-400 uppercase tracking-widest">Trust Score</span>
                <span className="text-primary">94%</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RequestDetail;