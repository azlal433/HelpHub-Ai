import { useState, useEffect } from 'react';
import { db } from '../firebase/config';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { useNavigate } from 'react-router-dom';
import { Sparkles, Send, Tag, AlertCircle, Wand2, ArrowRight, BrainCircuit } from 'lucide-react';

const CreateRequest = () => {
  const navigate = useNavigate();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('General');
  const [urgency, setUrgency] = useState('Low');
  const [isPublishing, setIsPublishing] = useState(false);
  
  // AI Detection States
  const [aiCategory, setAiCategory] = useState('Waiting...');
  const [aiUrgency, setAiUrgency] = useState('Low');
  const [aiTags, setAiTags] = useState([]);

  // MANDATORY AI LOGIC: Analyzes title/description as user types
  useEffect(() => {
    const content = (title + " " + description).toLowerCase();
    
    // Auto-category detection
    if (content.includes('code') || content.includes('react') || content.includes('js')) {
      setAiCategory('Web Development');
    } else if (content.includes('design') || content.includes('figma') || content.includes('ui')) {
      setAiCategory('Design');
    } else if (content.includes('job') || content.includes('resume') || content.includes('interview')) {
      setAiCategory('Career');
    }

    // Urgency detection
    if (content.includes('urgent') || content.includes('deadline') || content.includes('asap')) {
      setAiUrgency('High');
    } else {
      setAiUrgency('Low');
    }

    // Tag generation
    const possibleTags = ['React', 'Figma', 'JavaScript', 'Node.js', 'UI/UX', 'Mentorship'];
    const detected = possibleTags.filter(t => content.includes(t.toLowerCase()));
    setAiTags(detected);
  }, [title, description]);

  // Logic to apply AI suggestions to the manual form
  const applyAI = () => {
    if (aiCategory !== 'Waiting...') setCategory(aiCategory);
    setUrgency(aiUrgency);
  };

  // FIREBASE LOGIC: Saving the request
  const handlePublish = async (e) => {
    e.preventDefault();
    if (!title || !description) return alert("Please fill out all fields.");
    
    setIsPublishing(true);
    try {
      const userData = JSON.parse(localStorage.getItem('helpHub_user'));
      
      await addDoc(collection(db, "requests"), {
        title,
        description,
        category: category, // uses the selected category
        urgency: urgency,   // uses the selected urgency
        tags: aiTags,
        status: "Open",
        user: userData?.name || "Anonymous",
        location: userData?.location || "Remote",
        createdAt: serverTimestamp(),
      });
      
      navigate('/explore');
    } catch (err) {
      alert("Error saving: " + err.message);
      setIsPublishing(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-10 py-12">
      <div className="bg-[#111827] rounded-[56px] p-16 text-white mb-12 relative overflow-hidden shadow-2xl">
        <div className="relative z-10">
          <span className="text-[10px] font-black text-[#0D9488] uppercase tracking-[0.4em] mb-6 block underline underline-offset-8">New Support Entry</span>
          <h2 className="text-7xl font-black mt-8 leading-[1.05] tracking-tighter">Turn a rough problem into a clear help request.</h2>
          <p className="text-gray-400 mt-10 text-xl max-w-2xl leading-relaxed">AI will suggest tags and categories to help you match with the right community members.</p>
        </div>
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#0D9488] blur-[180px] opacity-15 -mr-48 -mt-48"></div>
      </div>

      <div className="grid lg:grid-cols-3 gap-12 items-start">
        <div className="lg:col-span-2">
          <div className="bg-white border border-gray-100 rounded-[48px] p-12 shadow-sm">
            <form onSubmit={handlePublish} className="space-y-12">
              <div>
                <label className="text-[11px] font-black text-gray-400 uppercase tracking-widest block mb-5 ml-2">Request Title</label>
                <input 
                  type="text" 
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Need help fixing my React Navbar mobile view" 
                  className="w-full p-8 bg-gray-50 border-none rounded-[32px] text-2xl font-black focus:ring-8 focus:ring-primary/5 transition-all"
                />
              </div>

              <div>
                <label className="text-[11px] font-black text-gray-400 uppercase tracking-widest block mb-5 ml-2">Context & Details</label>
                <textarea 
                  rows="6"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Describe your struggle..." 
                  className="w-full p-8 bg-gray-50 border-none rounded-[32px] text-lg font-bold leading-relaxed focus:ring-8 focus:ring-primary/5 transition-all"
                ></textarea>
              </div>

              <div className="grid grid-cols-2 gap-8">
                <select value={category} onChange={(e) => setCategory(e.target.value)} className="p-6 bg-gray-50 border-none rounded-[24px] text-sm font-black appearance-none cursor-pointer">
                  <option>General</option>
                  <option>Web Development</option>
                  <option>Design</option>
                  <option>Career</option>
                </select>
                <select value={urgency} onChange={(e) => setUrgency(e.target.value)} className="p-6 bg-gray-50 border-none rounded-[24px] text-sm font-black appearance-none cursor-pointer">
                  <option>Low</option>
                  <option>Medium</option>
                  <option>High</option>
                </select>
              </div>

              <div className="pt-10 flex gap-6">
                <button type="button" onClick={applyAI} className="px-10 py-6 bg-gray-100 text-gray-500 rounded-[28px] font-black text-xs uppercase tracking-widest hover:bg-gray-200 transition-all">Apply AI suggestions</button>
                <button type="submit" disabled={isPublishing} className="flex-1 px-10 py-6 bg-[#0D9488] text-white rounded-[28px] font-black text-xs uppercase tracking-[0.2em] shadow-2xl shadow-teal-900/20 active:scale-95 flex items-center justify-center gap-4">
                  {isPublishing ? "Publishing..." : "Publish Request"} <Send size={20}/>
                </button>
              </div>
            </form>
          </div>
        </div>

        <div className="lg:col-span-1">
          <div className="bg-[#F8FAFC] border-2 border-[#0D9488]/10 rounded-[48px] p-12 sticky top-32 shadow-sm">
            <div className="flex items-center gap-4 mb-10 text-primary">
              <Sparkles size={24} />
              <h3 className="font-black text-2xl tracking-tighter text-dark">Smart guidance</h3>
            </div>
            <div className="space-y-12">
              <div className="flex justify-between items-center pb-6 border-b border-gray-100">
                <span className="text-[11px] font-black text-gray-400 uppercase tracking-widest">Category</span>
                <span className="text-sm font-black text-dark underline decoration-primary underline-offset-4">{aiCategory}</span>
              </div>
              <div className="flex justify-between items-center pb-6 border-b border-gray-100">
                <span className="text-[11px] font-black text-gray-400 uppercase tracking-widest">Urgency</span>
                <span className={`text-sm font-black ${aiUrgency === 'High' ? 'text-red-500' : 'text-dark'}`}>{aiUrgency}</span>
              </div>
              <div>
                <span className="text-[11px] font-black text-gray-400 uppercase tracking-widest block mb-4">AI Suggested Tags</span>
                <div className="flex flex-wrap gap-2.5">
                  {aiTags.map(t => <span key={t} className="px-5 py-2.5 bg-white border border-primary/20 text-primary text-[10px] font-black rounded-[14px] shadow-sm uppercase">#{t}</span>)}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreateRequest;