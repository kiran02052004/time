import React from 'react';

export const CodeCard: React.FC = () => {
  return (
    <div className="w-full max-w-md mx-auto my-12 transform hover:scale-105 transition-transform duration-300">
      <div className="bg-[#282a36] rounded-xl shadow-2xl overflow-hidden border border-slate-700">
        {/* Window Controls */}
        <div className="bg-[#191a21] px-4 py-2 flex items-center gap-2 border-b border-slate-700">
          <div className="w-3 h-3 rounded-full bg-[#ff5f56]"></div>
          <div className="w-3 h-3 rounded-full bg-[#ffbd2e]"></div>
          <div className="w-3 h-3 rounded-full bg-[#27c93f]"></div>
          <span className="ml-2 text-xs text-slate-400 font-mono">bhumi_identity.json</span>
        </div>
        
        {/* Code Content */}
        <div className="p-6 overflow-x-auto">
          <pre className="font-mono text-sm md:text-base text-[#f8f8f2] leading-relaxed">
            <code>
              <span className="text-[#ff79c6]">{'{'}</span>
              {'\n'}  <span className="text-[#8be9fd]">"class"</span>: <span className="text-[#f1fa8c]">"Bhumi"</span>,
              {'\n'}  <span className="text-[#8be9fd]">"version"</span>: <span className="text-[#bd93f9]">2026</span>,
              {'\n'}  <span className="text-[#8be9fd]">"environment"</span>: <span className="text-[#f1fa8c]">"Real World 🌍"</span>,
              {'\n'}  <span className="text-[#8be9fd]">"traits"</span>: [
              {'\n'}    <span className="text-[#f1fa8c]">"Kind"</span>, <span className="text-[#f1fa8c]">"Smart"</span>, 
              {'\n'}    <span className="text-[#f1fa8c]">"Funny"</span>, <span className="text-[#f1fa8c]">"Caring"</span>
              {'\n'}  ],
              {'\n'}  <span className="text-[#8be9fd]">"bugs"</span>: <span className="text-[#ff79c6]">null</span>, <span className="text-[#6272a4]">// None found</span>
              {'\n'}  <span className="text-[#8be9fd]">"status"</span>: <span className="text-[#f1fa8c]">"Irreplaceable 💖"</span>
              {'\n'}<span className="text-[#ff79c6]">{'}'}</span>
            </code>
          </pre>
        </div>
      </div>
      <p className="text-center text-slate-400 text-sm mt-2 font-mono opacity-70">
        // System Status: Optimized for happiness
      </p>
    </div>
  );
};