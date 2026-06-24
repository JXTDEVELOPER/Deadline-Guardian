'use client';

import { useState } from 'react';
import Markdown from 'react-markdown';
import { Send, Loader2, Shield } from 'lucide-react';

export default function Page() {
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [loading, setLoading] = useState(false);

  const handleProcess = async () => {
    if (!input.trim()) return;
    setLoading(true);
    try {
      const res = await fetch('/api/guardian', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: input }),
      });
      const data = await res.json();
      if (data.markdown) {
        setOutput(data.markdown);
      } else {
        setOutput('Error processing brain dump.');
      }
    } catch (err) {
      console.error(err);
      setOutput('Connection error.');
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) {
      handleProcess();
    }
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-zinc-950 text-zinc-50 font-sans selection:bg-rose-500/30">
      {/* LEFT COLUMN: Input Area */}
      <div className="w-full md:w-[40%] border-b md:border-b-0 md:border-r border-zinc-800 bg-zinc-900/30 p-6 md:p-10 flex flex-col relative h-[50vh] md:h-screen md:sticky top-0">
        <div className="flex items-center gap-4 mb-10">
          <div className="bg-rose-500/10 p-3 rounded-xl text-rose-500 border border-rose-500/20 shadow-[0_0_15px_-3px_rgba(225,29,72,0.2)]">
            <Shield className="w-7 h-7" />
          </div>
          <div>
            <h1 className="font-semibold tracking-tight text-xl text-zinc-100">Deadline Guardian</h1>
            <p className="text-zinc-500 text-xs font-mono tracking-wider mt-1">YOUR AI CHIEF OF STAFF</p>
          </div>
        </div>

        <div className="flex-1 flex flex-col min-h-[300px]">
          <div className="flex items-center justify-between mb-4">
            <label htmlFor="braindump" className="text-xs font-semibold text-zinc-400 uppercase tracking-widest font-mono">
              Brain Dump
            </label>
            <span className="text-[10px] text-zinc-600 font-mono tracking-widest uppercase">System Active</span>
          </div>
          
          <textarea
            id="braindump"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Dump everything on your mind... tasks, vague deadlines, looming dread..."
            className="flex-1 w-full bg-zinc-950 border border-zinc-800/80 rounded-xl p-5 text-sm text-zinc-200 placeholder:text-zinc-600 focus:outline-none focus:ring-1 focus:ring-rose-500/50 focus:border-rose-500/50 resize-none transition-all duration-300 font-mono leading-relaxed shadow-inner"
          />
          
          <div className="mt-6 flex flex-col sm:flex-row items-center gap-4">
            <button
              onClick={handleProcess}
              disabled={loading || !input.trim()}
              className="w-full bg-zinc-100 hover:bg-white disabled:bg-zinc-800 disabled:text-zinc-500 disabled:cursor-not-allowed text-zinc-950 px-5 py-3.5 rounded-lg font-medium transition-all duration-200 flex items-center justify-center gap-3 group shadow-md disabled:shadow-none"
            >
              {loading ? (
                <Loader2 className="w-5 h-5 animate-spin text-zinc-500" />
              ) : (
                <Send className="w-5 h-5 group-hover:translate-x-0.5 transition-transform" />
              )}
              {loading ? 'Processing...' : 'Engage Guardian'}
            </button>
            <div className="shrink-0 hidden sm:flex items-center justify-center border border-zinc-800 bg-zinc-900 text-zinc-500 rounded px-2 py-1 text-[10px] font-mono tracking-wider">
              CMD + ENTER
            </div>
          </div>
        </div>
      </div>

      {/* RIGHT COLUMN: Output Dashboard */}
      <div className="w-full md:w-[60%] p-6 md:p-14 h-[50vh] md:h-screen overflow-y-auto custom-scrollbar bg-zinc-950 relative">
        {/* Subtle grid background */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none opacity-50" />
        
        <div className="relative z-10 max-w-3xl mx-auto">
          {output ? (
            <div className="prose prose-invert prose-zinc max-w-none 
              prose-h1:text-rose-500 prose-h1:text-2xl prose-h1:tracking-tight prose-h1:font-semibold prose-h1:mb-2
              prose-h2:text-zinc-300 prose-h2:text-lg prose-h2:tracking-tight prose-h2:font-medium prose-h2:uppercase prose-h2:mt-12 prose-h2:mb-6
              prose-hr:border-zinc-800/80 prose-hr:my-8
              prose-a:text-rose-400 prose-a:no-underline hover:prose-a:underline
              prose-pre:bg-zinc-900/50 prose-pre:border prose-pre:border-zinc-800 prose-pre:text-zinc-300 prose-pre:font-mono prose-pre:text-sm prose-pre:shadow-sm
              prose-li:my-2 prose-strong:text-zinc-100 prose-strong:font-medium
              prose-em:text-zinc-400 prose-em:not-italic
              prose-p:text-zinc-300 prose-p:leading-relaxed text-base">
              <Markdown>{output}</Markdown>
            </div>
          ) : (
            <div className="h-full min-h-[400px] flex flex-col items-center justify-center text-center max-w-md mx-auto opacity-40 transition-opacity duration-500">
              <Shield className="w-20 h-20 text-zinc-700 mb-8 stroke-[1.5]" />
              <h2 className="text-xl font-medium text-zinc-300 mb-3 tracking-tight">System Standby</h2>
              <p className="text-zinc-500 text-sm leading-relaxed font-mono">
                Awaiting cognitive offload. Dump your chaotic tasks, deadlines, and dread. The Guardian will extract, prioritize, and return a structured protocol.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
