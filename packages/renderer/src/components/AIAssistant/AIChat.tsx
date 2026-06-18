import { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, Settings } from 'lucide-react';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
}

export function AIChat() {
  const [messages, setMessages] = useState<Message[]>([
    { id: '1', role: 'assistant', content: 'Hello! I am your MERN Studio AI. How can I help you build your project today?' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [apiKey, setApiKey] = useState(localStorage.getItem('openai_api_key') || '');
  const [showSettings, setShowSettings] = useState(!localStorage.getItem('openai_api_key'));
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSaveKey = () => {
    localStorage.setItem('openai_api_key', apiKey);
    setShowSettings(false);
  };

  const handleSend = async () => {
    if (!input.trim() || !apiKey) return;

    const userMessage: Message = { id: Date.now().toString(), role: 'user', content: input };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const response = await fetch('http://localhost:5000/api/ai/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: input, apiKey })
      });

      const data = await response.json();
      
      const aiMessage: Message = { 
        id: (Date.now() + 1).toString(), 
        role: 'assistant', 
        content: data.reply || 'Sorry, I encountered an error.' 
      };
      
      setMessages(prev => [...prev, aiMessage]);
    } catch (error) {
      console.error(error);
      setMessages(prev => [...prev, { id: Date.now().toString(), role: 'assistant', content: 'Connection failed. Ensure the local server is running.' }]);
    } finally {
      setIsLoading(false);
    }
  };

  if (showSettings) {
    return (
      <div className="p-4 flex flex-col gap-4 h-full">
        <h3 className="text-sm font-semibold text-gray-200">AI Configuration</h3>
        <p className="text-xs text-gray-400">Please enter your OpenAI API Key to start using the assistant.</p>
        <input 
          type="password" 
          value={apiKey} 
          onChange={(e) => setApiKey(e.target.value)}
          placeholder="sk-..."
          className="w-full bg-[#1e1e1e] border border-gray-700 rounded p-2 text-sm text-gray-200 outline-none focus:border-accent"
        />
        <button 
          onClick={handleSaveKey}
          disabled={!apiKey}
          className="w-full bg-accent text-white py-2 rounded text-sm hover:opacity-90 disabled:opacity-50"
        >
          Save Key
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full bg-sidebar">
      <div className="flex justify-between items-center p-2 border-b border-panel">
        <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">MERN AI Assistant</span>
        <button onClick={() => setShowSettings(true)} className="text-gray-500 hover:text-gray-300">
          <Settings size={16} />
        </button>
      </div>
      
      <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-4">
        {messages.map(msg => (
          <div key={msg.id} className={`flex gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
            <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${msg.role === 'user' ? 'bg-accent/20 text-accent' : 'bg-gray-700 text-gray-300'}`}>
              {msg.role === 'user' ? <User size={16} /> : <Bot size={16} />}
            </div>
            <div className={`p-3 rounded-lg text-sm max-w-[85%] ${msg.role === 'user' ? 'bg-accent text-white rounded-tr-none' : 'bg-panel text-gray-300 rounded-tl-none'}`}>
              {msg.content}
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex gap-3">
            <div className="w-8 h-8 rounded-full bg-gray-700 text-gray-300 flex items-center justify-center shrink-0">
              <Bot size={16} />
            </div>
            <div className="p-3 rounded-lg bg-panel text-gray-400 text-sm rounded-tl-none animate-pulse">
              Thinking...
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <div className="p-4 border-t border-panel">
        <div className="relative">
          <textarea 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                handleSend();
              }
            }}
            placeholder="Ask me anything about MERN..."
            className="w-full bg-[#1e1e1e] border border-gray-700 rounded-lg p-3 pr-10 text-sm text-gray-200 outline-none focus:border-accent resize-none min-h-[80px]"
          />
          <button 
            onClick={handleSend}
            disabled={!input.trim() || isLoading}
            className="absolute bottom-3 right-3 p-1.5 bg-accent text-white rounded-md hover:opacity-90 disabled:opacity-50 disabled:bg-gray-600"
          >
            <Send size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}
