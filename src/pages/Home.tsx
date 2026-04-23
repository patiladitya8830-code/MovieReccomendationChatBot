import React from 'react';
import { MessageSquare, Sparkles } from 'lucide-react';

export default function Home() {
  return (
    <div className="flex-1 flex flex-col items-center justify-center relative overflow-hidden px-4 py-20">
      {/* Subtle background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/10 blur-[120px] rounded-full pointer-events-none"></div>

      <div className="max-w-3xl w-full text-center space-y-8 relative z-10">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-sm text-gray-300 mb-4">
          <Sparkles className="w-4 h-4 text-primary" />
          <span>Powered by Advanced AI</span>
        </div>
        
        <h1 className="text-5xl md:text-6xl font-bold tracking-tight text-white leading-tight">
          Smart Movie Recommendation <br className="hidden md:block" /> Assistant
        </h1>
        
        <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed">
          Discover movies tailored to your taste instantly. Tell us what you're in the mood for, and let our intelligent assistant find your next cinematic masterpiece.
        </p>
        
        <div className="pt-8">
          <button 
            onClick={() => alert("Dialogflow integration triggered here!")}
            className="inline-flex items-center gap-2 bg-primary hover:bg-primaryHover text-white px-8 py-4 rounded-lg font-medium text-lg transition-all transform hover:scale-[1.02] active:scale-[0.98] shadow-[0_0_20px_rgba(229,9,20,0.3)]"
          >
            <MessageSquare className="w-5 h-5" />
            Start Chat
          </button>
        </div>
      </div>
    </div>
  );
}
