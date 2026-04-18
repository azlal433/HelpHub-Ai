import { useState, useEffect } from 'react';
import { db } from '../firebase/config';
import { collection, onSnapshot, doc, deleteDoc, updateDoc, query, orderBy } from 'firebase/firestore';
import { ShieldAlert, Trash2, CheckCircle, Users, BarChart3, Search, Activity } from 'lucide-react';

const Admin = () => {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const q = query(collection(db, "requests"), orderBy("createdAt", "desc"));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      setRequests(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const deletePost = async (id) => {
    if(window.confirm("Are you sure you want to delete this request?")) {
      await deleteDoc(doc(db, "requests", id));
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-10 py-12">
      {/* Admin Header */}
      <div className="bg-[#111827] rounded-[48px] p-12 text-white mb-12 relative overflow-hidden shadow-2xl border border-red-500/20">
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-4">
            <ShieldAlert className="text-red-500" size={24} />
            <span className="text-[10px] font-bold text-gray-500 uppercase tracking-[0.4em]">Administrator Control Panel</span>
          </div>
          <h2 className="text-6xl font-bold leading-tight">Platform Governance</h2>
          <p className="text-gray-400 mt-6 text-lg max-w-2xl">Manage community requests, moderate content, and track platform-wide support analytics.</p>
        </div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-red-500 blur-[180px] opacity-10 -mr-48 -mt-48"></div>
      </div>

      {/* Admin Stats */}
      <div className="grid lg:grid-cols-3 gap-8 mb-12">
        <div className="bg-white border border-gray-100 p-8 rounded-[32px] shadow-sm">
           <div className="flex justify-between items-center mb-6">
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Total Posts</p>
              <BarChart3 className="text-primary" size={20}/>
           </div>
           <h3 className="text-4xl font-bold">{requests.length}</h3>
        </div>
        <div className="bg-white border border-gray-100 p-8 rounded-[32px] shadow-sm">
           <div className="flex justify-between items-center mb-6">
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Active Users</p>
              <Users className="text-blue-500" size={20}/>
           </div>
           <h3 className="text-4xl font-bold">124</h3>
        </div>
        <div className="bg-white border border-gray-100 p-8 rounded-[32px] shadow-sm">
           <div className="flex justify-between items-center mb-6">
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Resolved</p>
              <Activity className="text-green-500" size={20}/>
           </div>
           <h3 className="text-4xl font-bold">{requests.filter(r => r.status === 'Solved').length}</h3>
        </div>
      </div>

      {/* Management Table */}
      <div className="bg-white border border-gray-100 rounded-[40px] overflow-hidden shadow-sm">
        <div className="p-8 border-b border-gray-50 flex justify-between items-center bg-gray-50/50">
           <h4 className="font-bold text-dark flex items-center gap-2 text-sm uppercase tracking-widest">
             <Search size={16}/> Live Request Log
           </h4>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em] border-b border-gray-50">
                <th className="px-8 py-6">Requester</th>
                <th className="px-8 py-6">Title</th>
                <th className="px-8 py-6">Category</th>
                <th className="px-8 py-6">Status</th>
                <th className="px-8 py-6 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {requests.map((req) => (
                <tr key={req.id} className="hover:bg-gray-50/50 transition-colors group">
                  <td className="px-8 py-6">
                    <p className="font-bold text-sm text-dark">{req.user}</p>
                    <p className="text-[10px] text-gray-400 font-medium">Karachi, PK</p>
                  </td>
                  <td className="px-8 py-6">
                    <p className="text-sm text-gray-600 font-medium truncate max-w-[200px]">{req.title}</p>
                  </td>
                  <td className="px-8 py-6">
                    <span className="px-3 py-1 bg-gray-100 text-[10px] font-bold rounded-lg text-gray-500 uppercase">{req.category}</span>
                  </td>
                  <td className="px-8 py-6">
                    <span className={`px-3 py-1 text-[10px] font-bold rounded-lg uppercase ${req.status === 'Solved' ? 'bg-green-50 text-green-600' : 'bg-orange-50 text-orange-600'}`}>
                      {req.status || 'Open'}
                    </span>
                  </td>
                  <td className="px-8 py-6 text-right">
                    <button 
                      onClick={() => deletePost(req.id)}
                      className="p-3 bg-red-50 text-red-500 rounded-xl hover:bg-red-500 hover:text-white transition-all shadow-sm"
                    >
                      <Trash2 size={16} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Admin;