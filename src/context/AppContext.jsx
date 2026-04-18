import React, { createContext, useState, useEffect } from 'react';
import { auth, db } from '../firebase/config';
import { onAuthStateChanged } from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';

export const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [chats, setChats] = useState([
    { 
        id: 1, 
        sender: 'HelpHub AI', 
        text: "Neural Link Established. I am your HelpHub Intelligent Assistant. You can ask me technical questions, or just say hello! How can I assist you today?", 
        time: 'System', 
        type: 'received' 
    }
  ]);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser) {
        const userDoc = await getDoc(doc(db, "users", firebaseUser.uid));
        if (userDoc.exists()) {
          setUser({ uid: firebaseUser.uid, ...userDoc.data() });
        } else {
          setUser({ uid: firebaseUser.uid, email: firebaseUser.email, name: 'Ayesha Khan' });
        }
      } else {
        setUser(null);
      }
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  // EXPANDED NEURAL SIMULATION LOGIC
  // This function matches user keywords to intelligent, conversational responses
  const simulateAI = (input) => {
    const text = input.toLowerCase().trim();
    
    // 1. Basic Greetings
    if (text === "hello" || text === "hi" || text === "hey" || text === "yo") {
      return `Hello there! I'm the HelpHub AI. It's great to see you in the support network. Are you here to ask for help with a project, or are you looking to mentor someone today?`;
    }

    // 2. Personal Questions
    if (text.includes("how are you") || text.includes("how's it going") || text.includes("how r u")) {
      return "I'm functioning at 100% efficiency, thank you for asking! My neural processors are currently analyzing 72+ community requests. How are things on your end? Anything I can help you debug?";
    }

    if (text.includes("who are you") || text.includes("what is your name")) {
      return "I am the HelpHub Neural Instance, a custom AI built for the SMIT Grand Coding Night 2026. My purpose is to bridge the gap between struggling students and expert mentors.";
    }

    // 3. General Help Requests
    if (text === "help" || text === "help me" || text === "i need help") {
      return "I'm ready! To get the best support, tell me: \n1. What technology are you using? (React, Figma, etc.) \n2. What is the specific error or blocker? \n\nYou can also head over to the 'Create Request' page to broadcast your problem to the whole community!";
    }

    // 4. Tech Specifics (Existing logic maintained and improved)
    if (text.includes("react") || text.includes("hook") || text.includes("javascript") || text.includes("js")) {
      return "React context detected. If you're dealing with state issues, remember that 'useState' is asynchronous. For complex logic, I recommend checking out the 'AI Center' trends on custom hooks. Would you like a code example?";
    }
    
    if (text.includes("figma") || text.includes("design") || text.includes("ui") || text.includes("ux")) {
      return "Design Intelligence: I notice our Top Mentors are currently emphasizing 'Accessibility' and 'Contrast Ratios'. I suggest checking your color tokens against WCAG standards. I can tag a Design Ally for you if you'd like.";
    }

    if (text.includes("job") || text.includes("interview") || text.includes("career") || text.includes("internship")) {
      return "Career Path Analysis: For the 2026 market, having a strong portfolio on HelpHub increases your 'Trust Score', which mentors and recruiters look at. Focus on documenting your 'Problem Solving Process' rather than just the final code.";
    }

    // 5. SMIT Specific
    if (text.includes("smit") || text.includes("coding night")) {
      return "Good luck at the SMIT Grand Coding Night! This platform was designed to make collaboration seamless during high-pressure events like this. Go team!";
    }

    // 6. Gratitude
    if (text.includes("thanks") || text.includes("thank you") || text.includes("ty")) {
      return "You're very welcome! Helping you grow is what my processors were designed for. Is there anything else you need before you get back to coding?";
    }

    // 7. Fallback (If nothing matches)
    return "I've logged your query into my neural net. While I'm not 100% sure about that specific topic, I can find a mentor for you. Or, try asking me about React, Design, or how to use this platform!";
  };

  const sendMessage = async (text) => {
    const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    
    // Add user message immediately
    const userMsg = { id: Date.now(), sender: 'You', text, time, type: 'sent' };
    setChats(prev => [...prev, userMsg]);

    // Return a promise to handle the "isTyping" state in the UI
    return new Promise((resolve) => {
      // Simulate "Thinking" time (1.5 to 2.5 seconds)
      const delay = Math.floor(Math.random() * 1000) + 1500;
      
      setTimeout(() => {
        const aiText = simulateAI(text);
        const aiMsg = { 
          id: Date.now() + 1, 
          sender: 'HelpHub AI', 
          text: aiText, 
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }), 
          type: 'received' 
        };
        setChats(prev => [...prev, aiMsg]);
        resolve();
      }, delay);
    });
  };

  const updateProfile = (newData) => setUser(prev => ({ ...prev, ...newData }));

  return (
    <AppContext.Provider value={{ user, chats, sendMessage, updateProfile, loading }}>
      {!loading && children}
    </AppContext.Provider>
  );
};