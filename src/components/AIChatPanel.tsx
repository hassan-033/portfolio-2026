import { FormEvent, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Bot, Send, Sparkles } from 'lucide-react';
import { AIChatController } from '../hooks/useAIChat';

interface AIChatPanelProps {
  chat: AIChatController;
}

const AIChatPanel = ({ chat }: AIChatPanelProps) => {
  const { messages, isLoading, isOpen, sendMessage, toggleChat } = chat;
  const [draft, setDraft] = useState<string>('');
  const panelRef = useRef<HTMLDivElement | null>(null);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>): Promise<void> => {
    event.preventDefault();
    await sendMessage(draft);
    setDraft('');
    panelRef.current?.scrollTo({ top: panelRef.current.scrollHeight, behavior: 'smooth' });
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <button onClick={toggleChat} className="mb-3 flex items-center gap-2 rounded-full bg-nebula-500 px-5 py-3 text-sm font-medium text-white shadow-neon hover:bg-nebula-400">
        <Sparkles size={16} /> Chat with my AI
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 16 }} className="w-[22rem] rounded-xl border border-space-700 bg-space-900/95">
            <header className="flex items-center gap-2 border-b border-space-700 px-4 py-3 text-sm text-slate-200"><Bot size={16} /> Recruiter Assistant</header>
            <div ref={panelRef} className="h-72 space-y-3 overflow-y-auto px-4 py-3">
              {messages.length === 0 && <p className="text-sm text-slate-400">Ask about Hassan's work, systems, or achievements.</p>}
              {messages.map((message) => (
                <div key={message.id} className={`max-w-[90%] rounded-lg px-3 py-2 text-sm ${message.role === 'user' ? 'ml-auto bg-nebula-500 text-white' : 'bg-space-800 text-slate-200'}`}>
                  <p>{message.content}</p>
                  <span className="mt-1 block text-[10px] opacity-70">{message.timestamp}</span>
                </div>
              ))}
              {isLoading && <p className="text-xs text-nebula-400">Synthesizing response...</p>}
            </div>
            <form onSubmit={handleSubmit} className="flex gap-2 border-t border-space-700 p-3">
              <input value={draft} onChange={(event) => setDraft(event.target.value)} placeholder="Ask a question..." className="flex-1 rounded-lg border border-space-700 bg-space-800 px-3 py-2 text-sm text-slate-100 outline-none focus:border-nebula-400" />
              <button type="submit" className="rounded-lg bg-nebula-500 px-3 text-white hover:bg-nebula-400" aria-label="Send message"><Send size={16} /></button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default AIChatPanel;
