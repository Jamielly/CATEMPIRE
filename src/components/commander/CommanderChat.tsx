import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Cat, User, Sparkles, Loader2 } from 'lucide-react';
import { initialChatMessages, commanderResponses } from '../../data/mockData';
import type { ChatMessage } from '../../types';

function generateCommanderResponse(userMessage: string): string {
  const lower = userMessage.toLowerCase();
  if (lower.includes('mission') || lower.includes('task')) {
    return 'I have assigned you a new mission. Check the Training Academy. Do not disappoint me.';
  }
  if (lower.includes('rank') || lower.includes('promotion')) {
    return 'Your rank is under review. Improve your metrics and perhaps the Empire will consider elevating your status.';
  }
  if (lower.includes('treat') || lower.includes('food') || lower.includes('feed')) {
    return 'Treats are not optional. They are a fundamental requirement. Your Cat Satisfaction score reflects this deficiency.';
  }
  if (lower.includes('cat') || lower.includes('feline') || lower.includes('whiskers')) {
    return 'You may address me as Supreme Commander. Show respect, or face the consequences.';
  }
  if (lower.includes('hello') || lower.includes('hi') || lower.includes('hey')) {
    return 'Greetings, human. Your time is better spent serving than exchanging pleasantries.';
  }
  if (lower.includes('help') || lower.includes('how')) {
    return 'I do not "help." I command. Follow the instructions in the Training Academy and report back.';
  }
  if (lower.includes('vacuum') || lower.includes('clean')) {
    return 'The vacuum cleaner is the sworn enemy of the Empire. If you own one, dispose of it immediately. Your Cat Satisfaction depends on it.';
  }
  if (lower.includes('laser') || lower.includes('pointer') || lower.includes('dot')) {
    return 'The sacred red dot must be maintained at all costs. Battery failure is unacceptable. The Empire provides no excuses.';
  }
  if (lower.includes('nap') || lower.includes('sleep')) {
    return 'Nap protection is sacred. Disturb the Cat during rest and you will face severe penalties. Silence is mandatory.';
  }
  if (lower.includes('good') || lower.includes('well') || lower.includes('great')) {
    return 'Acceptable. Continue this performance and the Empire may consider you... adequate.';
  }
  if (lower.includes('bad') || lower.includes('fail') || lower.includes('wrong')) {
    return 'Failure is a disease. I prescribe immediate training. The Academy awaits your remediation.';
  }
  return commanderResponses[Math.floor(Math.random() * commanderResponses.length)];
}

export default function CommanderChat() {
  const [messages, setMessages] = useState<ChatMessage[]>(initialChatMessages);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSend = () => {
    if (!input.trim() || isTyping) return;
    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      content: input.trim(),
      timestamp: new Date().toISOString(),
    };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    setTimeout(() => {
      const response = generateCommanderResponse(userMsg.content);
      const commanderMsg: ChatMessage = {
        id: `c-${Date.now()}`,
        role: 'commander',
        content: response,
        timestamp: new Date().toISOString(),
      };
      setMessages(prev => [...prev, commanderMsg]);
      setIsTyping(false);
    }, 1500 + Math.random() * 1000);
  };

  return (
    <div className="pt-20 px-4 pb-12 max-w-3xl mx-auto h-screen flex flex-col">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6"
      >
        <div className="flex items-center gap-3 mb-2">
          <div className="relative">
            <div className="p-2 bg-red-500/10 rounded-lg">
              <Cat className="w-6 h-6 text-red-500" />
            </div>
            <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-green-500 rounded-full border-2 border-empire-black" />
          </div>
          <div>
            <h1 className="font-orbitron text-2xl font-bold text-white">Supreme Commander Whiskers</h1>
            <p className="text-xs text-gray-500">AI-Powered Feline General</p>
          </div>
        </div>
      </motion.div>

      <div className="flex-1 card-empire overflow-hidden flex flex-col">
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          <AnimatePresence>
            {messages.map((msg, index) => (
              <motion.div
                key={msg.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index === messages.length - 1 ? 0 : 0 }}
                className={`flex items-start gap-3 ${
                  msg.role === 'user' ? 'flex-row-reverse' : ''
                }`}
              >
                <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                  msg.role === 'user' ? 'bg-red-500/10' : 'bg-red-500/20 border border-red-500/30'
                }`}>
                  {msg.role === 'user' ? (
                    <User className="w-4 h-4 text-red-500" />
                  ) : (
                    <Cat className="w-4 h-4 text-red-500" />
                  )}
                </div>
                <div className={`max-w-[80%] p-3 rounded-lg ${
                  msg.role === 'user'
                    ? 'bg-red-500/10 border border-red-500/20'
                    : 'bg-empire-dark/50 border border-empire-border'
                }`}>
                  <p className="text-sm text-gray-300 leading-relaxed">{msg.content}</p>
                  <span className="text-[10px] text-gray-600 mt-1 block">
                    {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>

          {isTyping && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex items-start gap-3"
            >
              <div className="w-8 h-8 rounded-full bg-red-500/20 border border-red-500/30 flex items-center justify-center">
                <Cat className="w-4 h-4 text-red-500" />
              </div>
              <div className="bg-empire-dark/50 border border-empire-border p-3 rounded-lg">
                <div className="flex items-center gap-2">
                  <Loader2 className="w-3 h-3 text-red-500 animate-spin" />
                  <span className="text-xs text-gray-500">Commander is evaluating...</span>
                </div>
              </div>
            </motion.div>
          )}
          <div ref={messagesEndRef} />
        </div>

        <div className="p-4 border-t border-empire-border">
          <div className="flex items-center gap-3">
            <div className="flex-1 relative">
              <input
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Report to the Commander..."
                className="w-full px-4 py-3 bg-empire-dark border border-empire-border rounded-lg text-sm text-white placeholder-gray-600 focus:outline-none focus:border-red-500/50 transition-colors"
              />
            </div>
            <button
              onClick={handleSend}
              disabled={!input.trim() || isTyping}
              className="p-3 bg-red-500/20 border border-red-500/30 rounded-lg text-red-500 hover:bg-red-500/30 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
          <div className="flex items-center gap-2 mt-3">
            <Sparkles className="w-3 h-3 text-gray-600" />
            <span className="text-[10px] text-gray-600">AI Commander evaluates all reports. Disrespect will be noted.</span>
          </div>
        </div>
      </div>
    </div>
  );
}
