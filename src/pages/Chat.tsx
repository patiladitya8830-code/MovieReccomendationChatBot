import React from 'react';
import { Send, Bot, User } from 'lucide-react';

export default function Chat() {
  return (
    <div className="flex-1 flex flex-col bg-background max-w-4xl w-full mx-auto border-x border-white/5 shadow-2xl">
      
      {/* Chat Messages Area */}
      <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-6 no-scrollbar">
        
        {/* Bot Greeting Message */}
        <div className="flex gap-4 max-w-[85%] md:max-w-[75%]">
          <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 mt-1">
            <Bot className="w-5 h-5 text-primary" />
          </div>
          <div className="bg-surface border border-white/5 rounded-2xl rounded-tl-none px-5 py-3.5 text-gray-200 shadow-sm">
            <p>Hi there! 👋 I'm your CineAI assistant. What kind of movie are you in the mood for today? You can tell me a genre, a mood, or even a movie you already love!</p>
          </div>
        </div>

        {/* User Placeholder Message */}
        <div className="flex gap-4 max-w-[85%] md:max-w-[75%] ml-auto flex-row-reverse">
          <div className="w-8 h-8 rounded-full bg-gray-700 flex items-center justify-center flex-shrink-0 mt-1">
            <User className="w-5 h-5 text-gray-300" />
          </div>
          <div className="bg-primary text-white rounded-2xl rounded-tr-none px-5 py-3.5 shadow-sm">
            <p>I'm looking for a mind-bending sci-fi thriller similar to Inception, but maybe something released in the last 5 years.</p>
          </div>
        </div>

        {/* Bot Response Placeholder */}
        <div className="flex gap-4 max-w-[85%] md:max-w-[75%]">
          <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 mt-1">
            <Bot className="w-5 h-5 text-primary" />
          </div>
          <div className="bg-surface border border-white/5 rounded-2xl rounded-tl-none px-5 py-3.5 text-gray-200 shadow-sm space-y-3">
            <p>Excellent choice! If you loved Inception and want a recent mind-bending sci-fi thriller, I highly recommend:</p>
            <div className="bg-background/50 p-3 rounded-lg border border-white/5">
              <h4 className="font-semibold text-white">Tenet (2020)</h4>
              <p className="text-sm text-gray-400 mt-1">Also directed by Christopher Nolan, it deals with time manipulation and espionage in a highly complex narrative.</p>
            </div>
            <p>Would you like to hear more about this one, or should I suggest something else?</p>
          </div>
        </div>

      </div>

      {/* Input Area */}
      <div className="p-4 bg-background border-t border-white/10">
        <div className="relative flex items-center">
          <input
            type="text"
            placeholder="Type your message..."
            className="w-full bg-surface border border-white/10 rounded-full pl-6 pr-14 py-4 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-transparent transition-all"
            disabled
          />
          <button 
            className="absolute right-2 p-2.5 bg-primary hover:bg-primaryHover text-white rounded-full transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            disabled
          >
            <Send className="w-5 h-5 ml-0.5" />
          </button>
        </div>
        <div className="text-center mt-2">
          <span className="text-xs text-gray-600">UI Preview Only - AI integration pending</span>
        </div>
      </div>

    </div>
  );
}
