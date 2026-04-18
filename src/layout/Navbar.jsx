import { useContext } from 'react';
import { AppContext } from '../context/AppContext';
import { Layout, Bell, MessageSquare, ShieldAlert, Zap, Search, LayoutDashboard } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
  const { user } = useContext(AppContext);
  const location = useLocation();

  // Logic to highlight the active page and prevent text wrapping
  const isActive = (path) => 
    location.pathname === path 
      ? "text-[#0D9488] font-bold bg-teal-50/50 px-3 py-2 rounded-xl whitespace-nowrap flex items-center gap-2" 
      : "text-gray-500 hover:text-[#0D9488] transition-all px-3 py-2 whitespace-nowrap flex items-center gap-2";

  return (
    <nav className="flex items-center justify-between px-8 py-6 bg-white/80 backdrop-blur-md border-b border-gray-100 sticky top-0 z-[100] shadow-sm">
      
      {/* 1. Brand Identity (Logo + Name) */}
      <Link to="/" className="flex items-center gap-3 group shrink-0">
        <div className="bg-[#0D9488] p-2.5 rounded-[18px] text-white group-hover:rotate-6 transition-transform shadow-lg shadow-teal-900/20">
          <Layout size={24} />
        </div>
        <div className="flex flex-col">
          <span className="font-black text-2xl text-[#111827] tracking-tighter leading-none">HelpHub AI</span>
          <span className="text-[9px] font-black text-[#0D9488] uppercase tracking-[0.4em] mt-1.5">Community Ecosystem</span>
        </div>
      </Link>
      
      {/* 2. Main Navigation Links (All Mandatory PDF Pages) */}
      <div className="hidden lg:flex items-center gap-1 xl:gap-2 text-[13px] font-bold mx-4">
        <Link to="/" className={isActive('/')}>Home</Link>
        <Link to="/explore" className={isActive('/explore')}>Explore</Link>
        <Link to="/leaderboard" className={isActive('/leaderboard')}>Leaderboard</Link>
        <Link to="/ai-center" className={isActive('/ai-center')}>AI Center</Link>
        
        <Link to="/messages" className={isActive('/messages')}>
           <MessageSquare size={16}/> 
           <span>Messages</span>
        </Link>

        <Link to="/notifications" className={`${isActive('/notifications')} relative`}>
           <Bell size={16}/>
           <span>Alerts</span>
           {/* Notification Red Dot */}
           <span className="absolute top-1.5 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white shadow-sm"></span>
        </Link>
      </div>

      {/* 3. Action Area (Admin, Dashboard, Profile, Search) */}
      <div className="flex items-center gap-4 shrink-0">
        
        {/* Admin Link (Bonus Mark Requirement) */}
        <Link 
          to="/admin" 
          className="hidden xl:flex items-center gap-2 text-[10px] font-black text-gray-300 hover:text-red-500 uppercase tracking-widest border-r border-gray-100 pr-4 transition-colors"
        >
          <ShieldAlert size={14} /> Admin
        </Link>

        {/* Dashboard Link */}
        <Link 
          to="/dashboard" 
          className="hidden md:flex items-center gap-2 text-xs font-black text-gray-400 hover:text-[#111827] transition-colors uppercase tracking-widest"
        >
          <LayoutDashboard size={14}/>
          <span>Dashboard</span>
        </Link>

        {/* User Identity Card (Connects to Global State) */}
        <Link to="/profile" className="flex items-center gap-3 bg-gray-50 p-1.5 pr-4 rounded-[20px] border border-gray-100 hover:border-[#0D9488]/30 hover:bg-white transition-all shadow-sm group">
          <div className="w-10 h-10 bg-[#111827] rounded-[14px] flex items-center justify-center text-xs text-white font-black group-hover:bg-[#0D9488] transition-colors shadow-inner">
            {user?.name ? user.name[0] : 'U'}
          </div>
          <div className="flex flex-col hidden sm:flex">
            <span className="text-[12px] font-black text-[#111827] leading-none">
              {user?.name || "Guest User"}
            </span>
            <div className="flex items-center gap-1 mt-1">
               <Zap size={10} className="text-[#0D9488] fill-[#0D9488]"/>
               <span className="text-[8px] text-[#0D9488] font-black uppercase tracking-tighter">
                 Trust {user?.trustScore || 100}%
               </span>
            </div>
          </div>
        </Link>

        {/* Search/Post Icon (Floating Style) */}
        <Link to="/create-request" className="bg-[#0D9488] text-white p-3 rounded-2xl hover:scale-110 transition-transform shadow-xl shadow-teal-900/20 active:scale-95">
           <Search size={20}/>
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;