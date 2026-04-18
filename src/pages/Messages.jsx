import { useState, useContext, useEffect, useRef } from 'react';
import { AppContext } from '../context/AppContext';
import { Send, Paperclip, MoreHorizontal, ShieldCheck, Cpu, Sparkles, User, Zap } from 'lucide-react';

const Messages = () => {
  const { chats, sendMessage, user } = useContext(AppContext);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const chatEndRef = useRef(null);

  // Smooth scroll logic for a premium feel
  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(scrollToBottom, [chats, isTyping]);

  const handleSend = async (e) => {
    e.preventDefault();
    if (!inputText.trim()) return;

    const currentInput = inputText;
    setInputText('');
    
    setIsTyping(true); // Show the "AI is thinking" bubble
    await sendMessage(currentInput);
    setIsTyping(false); // Hide the bubble when the AI "responds"
  };

  return (
    <div className="max-w-7xl mx-auto px-10 py-12">
      {/* 1. Header Banner - Matching the Reference SS */}
      <div className="bg-[#111827] rounded-[56px] p-16 text-white mb-12 relative overflow-hidden shadow-[0_32px_64px_-12px_rgba(0,0,0,0.4)] border border-white/5">
        <div className="relative z-10 flex justify-between items-end">
          <div>
            <div className="flex items-center gap-3 mb-6">
               <div className="bg-[#0D9488] p-2 rounded-lg animate-pulse">
                 <Cpu size={18} className="text-white" />
               </div>
               <span className="text-[10px] font-black text-[#0D9488] uppercase tracking-[0.4em] underline underline-offset-8">Neural Instance Active</span>
            </div>
            <h2 className="text-7xl font-black tracking-tighter leading-none">Intelligence <br/> Center.</h2>
            <p className="text-gray-400 mt-10 text-xl max-w-xl font-medium leading-relaxed">
              Your direct link to the community's AI assistant. Ask questions, get code reviews, and find mentors in real-time.
            </p>
          </div>
          
          <div className="hidden lg:flex items-center gap-4 bg-white/5 p-6 rounded-[32px] border border-white/10 backdrop-blur-xl">
            <ShieldCheck className="text-[#0D9488]" size={28}/>
            <div className="flex flex-col">
               <span className="text-sm font-black text-white uppercase tracking-widest leading-none">P2P Encrypted</span>
               <span className="text-[10px] font-bold text-gray-500 uppercase tracking-tighter mt-1">Direct Secure Socket</span>
            </div>
          </div>
        </div>
        
        {/* The Teal Glow Effect */}
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#0D9488] blur-[220px] opacity-15 -mr-48 -mt-48"></div>
      </div>

      <div className="grid lg:grid-cols-4 gap-12 h-[750px] items-stretch">
        
        {/* 2. Sidebar - Active Conversations */}
        <div className="lg:col-span-1 bg-white border border-gray-100 rounded-[48px] p-10 shadow-sm flex flex-col">
          <h4 className="text-[11px] font-black text-gray-400 uppercase tracking-[0.3em] mb-12 ml-2">Active Channels</h4>
          <div className="space-y-4 flex-1">
             <div className="p-6 bg-[#0D9488]/5 border border-[#0D9488]/20 rounded-[32px] flex items-center gap-4 shadow-sm border-l-8 border-l-[#0D9488]">
                <div className="w-14 h-14 bg-[#0D9488] rounded-[20px] flex items-center justify-center text-white shadow-xl shadow-teal-900/20">
                  <Sparkles size={24}/>
                </div>
                <div>
                   <p className="font-black text-[#111827] text-base leading-none tracking-tight">HelpHub Bot</p>
                   <p className="text-[10px] text-[#0D9488] font-black uppercase mt-2 tracking-widest flex items-center gap-2">
                     <span className="w-2 h-2 bg-[#0D9488] rounded-full animate-ping"></span> Live Now
                   </p>
                </div>
             </div>
             
             {/* Dummy Channel 2 */}
             <div className="p-6 rounded-[32px] flex items-center gap-4 hover:bg-gray-50 transition-colors opacity-40 grayscale">
                <div className="w-14 h-14 bg-gray-100 rounded-[20px] flex items-center justify-center text-gray-400">
                  <User size={24}/>
                </div>
                <div>
                   <p className="font-bold text-[#111827] text-sm">Sara Noor</p>
                   <p className="text-[9px] text-gray-400 font-bold uppercase mt-1">Offline</p>
                </div>
             </div>
          </div>
          
          <div className="p-8 bg-gray-50 rounded-[32px] border border-gray-100">
             <div className="flex items-center gap-2 mb-3">
                <Zap size={14} className="text-primary fill-primary"/>
                <p className="text-[10px] font-black text-dark uppercase tracking-widest">Trust Protocol</p>
             </div>
             <p className="text-[11px] text-gray-500 font-medium leading-relaxed italic">"Conversations are analyzed to improve community response times."</p>
          </div>
        </div>

        {/* 3. Main Chat Window */}
        <div className="lg:col-span-3 bg-white border border-gray-100 rounded-[56px] shadow-sm flex flex-col overflow-hidden relative">
          
          {/* Custom Chat Header */}
          <div className="px-12 py-8 border-b border-gray-50 flex justify-between items-center bg-white/80 backdrop-blur-md z-10">
             <div className="flex items-center gap-5">
                <div className="w-12 h-12 bg-[#111827] rounded-[18px] flex items-center justify-center text-white font-black text-xs">AI</div>
                <div>
                   <h5 className="font-black text-[#111827] text-sm uppercase tracking-widest">Direct Assistance Instance</h5>
                   <p className="text-[10px] text-gray-400 font-bold uppercase mt-1">SMIT-Bot-v4.0.2</p>
                </div>
             </div>
             <div className="flex items-center gap-4">
               <button className="p-3 text-gray-200 hover:text-dark transition-colors"><MoreHorizontal /></button>
             </div>
          </div>

          {/* Chat Messages Area */}
          <div className="flex-1 overflow-y-auto p-12 space-y-12 bg-gray-50/10">
            {chats.map((m) => (
              <div key={m.id} className={`flex flex-col ${m.type === 'sent' ? 'items-end' : 'items-start'}`}>
                <div className="flex items-center gap-3 mb-4">
                   <span className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">{m.sender}</span>
                   <span className="text-[9px] font-bold text-gray-300">{m.time}</span>
                </div>
                <div className={`max-w-xl p-8 rounded-[36px] text-base font-medium leading-relaxed shadow-sm relative ${m.type === 'sent' ? 'bg-[#0D9488] text-white rounded-tr-none' : 'bg-white text-gray-700 border border-gray-100 rounded-tl-none'}`}>
                  {m.text}
                  {/* Subtle triangle decoration */}
                  <div className={`absolute top-0 w-4 h-4 ${m.type === 'sent' ? '-right-2 bg-[#0D9488]' : '-left-2 bg-white border-l border-t border-gray-100'} rotate-45`}></div>
                </div>
              </div>
            ))}
            
            {/* Real-looking Typing Indicator */}
            {isTyping && (
              <div className="flex flex-col items-start animate-in fade-in slide-in-from-bottom-4 duration-500">
                <div className="flex items-center gap-3 mb-4">
                   <span className="text-[10px] font-black text-[#0D9488] uppercase tracking-[0.2em]">HelpHub AI is typing...</span>
                </div>
                <div className="bg-white border border-gray-100 p-6 rounded-full flex gap-3 items-center px-10 shadow-sm">
                  <div className="w-2.5 h-2.5 bg-[#0D9488] rounded-full animate-bounce [animation-duration:0.6s]"></div>
                  <div className="w-2.5 h-2.5 bg-[#0D9488] rounded-full animate-bounce [animation-delay:0.2s] [animation-duration:0.6s]"></div>
                  <div className="w-2.5 h-2.5 bg-[#0D9488] rounded-full animate-bounce [animation-delay:0.4s] [animation-duration:0.6s]"></div>
                </div>
              </div>
            )}
            <div ref={chatEndRef} />
          </div>

          {/* 4. Chat Input Footer */}
          <div className="p-10 bg-white border-t border-gray-50 relative z-10">
            <form onSubmit={handleSend} className="flex gap-6 items-center">
              <button type="button" className="p-6 bg-gray-50 text-gray-400 rounded-[28px] hover:bg-[#0D9488]/10 hover:text-[#0D9488] transition-all active:scale-90">
                <Paperclip size={24}/>
              </button>
              
              <input 
                className="flex-1 p-7 bg-gray-50 border-none rounded-[32px] text-lg font-bold text-[#111827] focus:ring-8 focus:ring-[#0D9488]/5 transition-all placeholder:text-gray-300" 
                placeholder="Type your technical query or ask for help..." 
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
              />
              
              <button 
                type="submit" 
                className="bg-[#0D9488] text-white p-7 rounded-[32px] shadow-[0_20px_40px_-10px_rgba(13,148,136,0.4)] hover:bg-teal-700 transition-all active:scale-95 group"
              >
                <Send size={28} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Messages;