import { useContext } from 'react';
import { AppContext } from '../context/AppContext';
import { useNavigate } from 'react-router-dom';
import { Bell, CheckCircle2, Zap, ArrowRight, BrainCircuit, MessageSquare } from 'lucide-react';

const Notifications = () => {
  const { notifications, markNoteRead } = useContext(AppContext);
  const navigate = useNavigate();

  const handleNoteClick = (note) => {
    markNoteRead(note.id);
    navigate(note.link);
  };

  return (
    <div className="max-w-4xl mx-auto px-10 py-12">
      <div className="bg-dark rounded-[48px] p-10 text-white mb-10 shadow-2xl flex justify-between items-center">
        <h2 className="text-4xl font-black tracking-tighter">Notifications</h2>
        <div className="bg-primary/20 p-4 rounded-2xl text-primary"><Bell/></div>
      </div>
      
      <div className="space-y-4">
        {notifications.map((n) => (
          <div 
            key={n.id} 
            onClick={() => handleNoteClick(n)}
            className={`bg-white border p-8 rounded-[32px] flex items-center justify-between group cursor-pointer transition-all hover:shadow-lg ${n.unread ? 'border-primary/40 shadow-md' : 'border-gray-100 opacity-60'}`}
          >
            <div className="flex items-center gap-6">
              <div className={`p-4 rounded-2xl ${n.unread ? 'bg-primary/10 text-primary' : 'bg-gray-50 text-gray-400'}`}>
                {n.type === 'Explore' ? <Zap size={20}/> : n.type === 'Messages' ? <MessageSquare size={20}/> : <BrainCircuit size={20}/>}
              </div>
              <div>
                <h5 className="font-black text-dark group-hover:text-primary transition-colors text-lg tracking-tight">{n.title}</h5>
                <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mt-1">{n.type} • {n.time}</p>
              </div>
            </div>
            {n.unread && <span className="w-3 h-3 bg-primary rounded-full animate-pulse shadow-lg shadow-teal-500/50"></span>}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Notifications;