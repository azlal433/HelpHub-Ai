import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { auth, db } from '../firebase/config';
import { createUserWithEmailAndPassword, signInWithEmailAndPassword } from 'firebase/auth';
import { doc, setDoc } from 'firebase/firestore';
import { Layout, CheckCircle2, ChevronRight, Mail, Lock, User, Briefcase } from 'lucide-react';

const Auth = () => {
  const navigate = useNavigate();
  const [isLogin, setIsLogin] = useState(true);
  const [loading, setLoading] = useState(false);

  // Form States
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [role, setRole] = useState('Both');

  const handleAuth = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (isLogin) {
        // 1. LOGIN LOGIC
        await signInWithEmailAndPassword(auth, email, password);
        navigate('/dashboard');
      } else {
        // 2. SIGNUP LOGIC
        const res = await createUserWithEmailAndPassword(auth, email, password);
        
        // Save extra details to Firestore
        await setDoc(doc(db, "users", res.user.uid), {
          name: name,
          role: role,
          trustScore: 100,
          contributions: 0,
          location: 'Update Location',
          skills: 'Add Skills'
        });
        
        navigate('/onboarding');
      }
    } catch (err) {
      alert(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-100px)] flex items-center justify-center px-10 py-12">
      <div className="max-w-6xl w-full grid lg:grid-cols-2 gap-10">
        
        {/* Left Side: Info Card */}
        <div className="bg-dark rounded-[48px] p-12 text-white flex flex-col justify-between shadow-2xl relative overflow-hidden">
          <div className="relative z-10">
            <span className="text-[10px] font-black text-primary uppercase tracking-[0.4em] mb-10 block underline underline-offset-8">HelpHub AI Authentication</span>
            <h2 className="text-7xl font-black leading-[1.1] tracking-tighter">
              {isLogin ? "Welcome back to the net." : "Enter the support network."}
            </h2>
            <p className="text-gray-400 mt-8 text-lg leading-relaxed max-w-sm">
              Connect with mentors, track your reputation, and get AI-powered help in real-time.
            </p>
            <ul className="mt-12 space-y-5">
              {['Secure Multi-user access', 'Cloud-synced reputation', 'AI Request analysis'].map((t, i) => (
                <li key={i} className="flex gap-4 items-center text-sm font-bold text-gray-300">
                  <CheckCircle2 size={18} className="text-primary" /> {t}
                </li>
              ))}
            </ul>
          </div>
          <div className="absolute top-0 right-0 w-80 h-80 bg-primary blur-[140px] opacity-10 -mr-40 -mt-40"></div>
        </div>

        {/* Right Side: Dynamic Form */}
        <div className="bg-white border border-gray-100 rounded-[48px] p-12 shadow-sm flex flex-col justify-center">
          <h3 className="text-4xl font-black text-dark tracking-tight mb-2">
            {isLogin ? "Login to Profile" : "Create Account"}
          </h3>
          <p className="text-gray-400 font-bold text-sm mb-10">
            {isLogin ? "Don't have an account?" : "Already a member?"} 
            <span onClick={() => setIsLogin(!isLogin)} className="text-primary cursor-pointer hover:underline ml-2">
               {isLogin ? "Sign up now" : "Login instead"}
            </span>
          </p>

          <form className="space-y-6" onSubmit={handleAuth}>
            {!isLogin && (
              <div className="grid grid-cols-2 gap-4">
                <div className="relative">
                   <User className="absolute left-4 top-5 text-gray-300" size={18}/>
                   <input required className="w-full pl-12 p-5 bg-gray-50 rounded-2xl border-none font-bold text-sm" placeholder="Full Name" value={name} onChange={e=>setName(e.target.value)} />
                </div>
                <div className="relative">
                   <Briefcase className="absolute left-4 top-5 text-gray-300" size={18}/>
                   <select className="w-full pl-12 p-5 bg-gray-50 rounded-2xl border-none font-bold text-sm appearance-none" value={role} onChange={e=>setRole(e.target.value)}>
                      <option>Need Help</option><option>Can Help</option><option>Both</option>
                   </select>
                </div>
              </div>
            )}

            <div className="relative">
              <Mail className="absolute left-4 top-5 text-gray-300" size={18}/>
              <input required type="email" className="w-full pl-12 p-5 bg-gray-50 rounded-2xl border-none font-bold text-sm" placeholder="Email Address" value={email} onChange={e=>setEmail(e.target.value)} />
            </div>

            <div className="relative">
              <Lock className="absolute left-4 top-5 text-gray-300" size={18}/>
              <input required type="password" minLength={6} className="w-full pl-12 p-5 bg-gray-50 rounded-2xl border-none font-bold text-sm" placeholder="Password (min 6 chars)" value={password} onChange={e=>setPassword(e.target.value)} />
            </div>

            <button type="submit" disabled={loading} className="w-full bg-primary text-white py-5 rounded-[22px] font-black uppercase tracking-widest shadow-2xl shadow-primary/20 hover:bg-teal-700 transition-all active:scale-95 disabled:opacity-50">
              {loading ? "Processing..." : isLogin ? "Login" : "Join Platform"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Auth;