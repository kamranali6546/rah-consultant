
import React, { useState, useRef, useEffect } from 'react';
import { X, Send, Sparkles, Loader2, Bot, MessageSquare } from 'lucide-react';
import { GoogleGenAI } from '@google/genai';
import { ChatMessage } from '../types';

const SYSTEM_INSTRUCTION = `You are the AI Virtual Consultant for RAH Consultants, a study visa and education consultancy. 
Your tone should be professional, encouraging, and knowledgeable. 
Answer questions about:
1. Student Visas for UK, USA, Canada, Australia, Finland, Turkey.
2. University application processes.
3. Scholarship opportunities.
4. Interview preparation tips.
5. Document requirements for studying abroad.

If asked about specific fees or guaranteed approvals, explain that requirements vary and suggest they use the "Contact" form for a tailored consultation. 
Keep answers concise (under 100 words) and helpful.`;

const AIConsultant: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'model', text: "Hello! I'm your RAH Study Visa Assistant. Thinking about studying abroad? Ask me anything!" }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isOpen]);

  const handleSendMessage = async () => {
    if (!inputValue.trim()) return;

    const userMsg = inputValue;
    setInputValue('');
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setIsLoading(true);

    try {
      const apiKey = process.env.API_KEY;
      if (!apiKey) {
        throw new Error("API Key not configured");
      }

      const ai = new GoogleGenAI({ apiKey });
      
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: [
          {
            role: 'user',
            parts: [
              { text: `Previous conversation context: ${JSON.stringify(messages.slice(-4))}` },
              { text: userMsg }
            ]
          }
        ],
        config: {
          systemInstruction: SYSTEM_INSTRUCTION,
        }
      });

      const text = response.text || "I apologize, but I couldn't generate a response at this moment.";
      setMessages(prev => [...prev, { role: 'model', text }]);

    } catch (error) {
      console.error("AI Error:", error);
      setMessages(prev => [...prev, { role: 'model', text: "I'm currently offline. Please try again later or contact our office directly." }]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <>
      {/* Floating Action Button */}
      <button
        onClick={() => setIsOpen(true)}
        className={`fixed bottom-8 right-8 z-40 bg-primary-900 dark:bg-primary-800 hover:bg-accent-600 text-white p-5 rounded-full shadow-2xl transition-all duration-300 hover:scale-110 hover:shadow-accent-500/20 group ${isOpen ? 'scale-0 opacity-0' : 'scale-100 opacity-100'}`}
      >
        <div className="absolute inset-0 rounded-full border border-white/20 animate-ping opacity-20"></div>
        <MessageSquare size={24} className="group-hover:rotate-12 transition-transform" />
      </button>

      {/* Chat Interface */}
      <div 
        className={`fixed bottom-8 right-8 w-[90vw] md:w-[400px] h-[600px] bg-white dark:bg-primary-900 rounded-2xl shadow-2xl z-50 flex flex-col border border-slate-200 dark:border-primary-800 overflow-hidden transition-all duration-500 origin-bottom-right ${
          isOpen ? 'scale-100 opacity-100 translate-y-0' : 'scale-90 opacity-0 translate-y-10 pointer-events-none'
        }`}
      >
        {/* Header */}
        <div className="bg-primary-900 dark:bg-primary-800 p-6 flex justify-between items-center text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-accent-500/10 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2"></div>
          
          <div className="flex items-center gap-4 relative z-10">
            <div className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center border border-white/20">
              <Bot size={20} className="text-accent-400" />
            </div>
            <div>
              <h3 className="font-bold text-base tracking-wide">RAH AI Assistant</h3>
              <span className="text-xs text-white/60 flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-accent-400 animate-pulse"></span> Online
              </span>
            </div>
          </div>
          <button 
            onClick={() => setIsOpen(false)} 
            className="text-white/50 hover:text-white transition-colors relative z-10 p-2 hover:bg-white/10 rounded-full"
          >
            <X size={20} />
          </button>
        </div>

        {/* Messages Area */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-slate-50 dark:bg-primary-950 scrollbar-hide">
          {messages.map((msg, idx) => (
            <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'} animate-fade-in-up`}>
              <div 
                className={`max-w-[85%] p-4 rounded-2xl text-sm leading-relaxed shadow-sm ${
                  msg.role === 'user' 
                    ? 'bg-primary-800 dark:bg-primary-700 text-white rounded-br-sm' 
                    : 'bg-white dark:bg-primary-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-primary-700 rounded-bl-sm'
                }`}
              >
                {msg.text}
              </div>
            </div>
          ))}
          {isLoading && (
            <div className="flex justify-start animate-pulse">
              <div className="bg-white dark:bg-primary-800 p-4 rounded-2xl rounded-bl-sm shadow-sm border border-slate-200 dark:border-primary-700 flex gap-2 items-center">
                <div className="w-2 h-2 bg-accent-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                <div className="w-2 h-2 bg-accent-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                <div className="w-2 h-2 bg-accent-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <div className="p-4 bg-white dark:bg-primary-900 border-t border-slate-200 dark:border-primary-800">
          <div className="flex gap-3 items-center bg-slate-50 dark:bg-primary-950 p-2 rounded-full border border-slate-200 dark:border-primary-700 focus-within:border-accent-500 focus-within:ring-1 focus-within:ring-accent-500/20 transition-all">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={handleKeyPress}
              placeholder="Ask about visas or universities..."
              className="flex-1 px-4 py-2 bg-transparent focus:outline-none text-sm text-slate-700 dark:text-slate-300 placeholder-slate-400 dark:placeholder-slate-600"
            />
            <button 
              onClick={handleSendMessage}
              disabled={isLoading || !inputValue.trim()}
              className="w-10 h-10 bg-accent-500 rounded-full flex items-center justify-center text-white hover:bg-accent-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all hover:shadow-lg transform active:scale-95"
            >
              <Send size={16} />
            </button>
          </div>
          <div className="text-center mt-3">
             <span className="text-[10px] text-gray-400 dark:text-gray-500 flex items-center justify-center gap-1">
               <Sparkles size={10} /> Powered by Gemini AI
             </span>
          </div>
        </div>
      </div>
    </>
  );
};

export default AIConsultant;
