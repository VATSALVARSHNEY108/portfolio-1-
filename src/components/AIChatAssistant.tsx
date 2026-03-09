'use client';

import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  MessageSquare, 
  X, 
  Send, 
  Bot, 
  Loader2,
  Minimize2,
  Maximize2,
  Sparkles
} from 'lucide-react';

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

const quickQuestions = [
  "Who is Vatsal Varshney?",
  "What AI systems has he built?",
  "Tell me about his projects",
  "What are his technical skills?",
  "Tell me about Skillkug"
];

export default function AIChatAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { 
      role: 'assistant', 
      content: "Hi! I'm Vatsal's AI assistant. I can tell you about his AI/ML expertise, projects, skills, and experience. What would you like to know?" 
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const sendMessage = async (content: string) => {
    if (!content.trim() || isLoading) return;

    const userMessage: Message = { role: 'user', content };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const history = messages.slice(-6);
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: content, history })
      });

      const data = await response.json();
      
      if (data.reply) {
        setMessages(prev => [...prev, { role: 'assistant', content: data.reply }]);
      } else {
        setMessages(prev => [...prev, { role: 'assistant', content: "I apologize, but I couldn't generate a response. Please try again." }]);
      }
    } catch (error) {
      console.error('Chat error:', error);
      setMessages(prev => [...prev, { role: 'assistant', content: "Sorry, I encountered an error. Please try again." }]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage(input);
    }
  };

  return (
    <>
      {/* Chat Toggle Button */}
      <motion.button
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        whileHover={{ scale: 1.1 }}
        onClick={() => setIsOpen(true)}
        className={`fixed bottom-6 right-6 z-50 p-4 bg-gradient-to-r from-ai-accent to-ai-accent-secondary rounded-full shadow-lg shadow-ai-accent/30 hover:shadow-ai-accent/50 transition-all ${isOpen ? 'hidden' : 'flex'}`}
      >
        <Bot className="w-6 h-6 text-ai-dark" />
        <span className="absolute -top-1 -right-1 w-3 h-3 bg-green-400 rounded-full animate-pulse" />
      </motion.button>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className={`fixed z-50 ${isMinimized ? 'bottom-6 right-6 w-80' : 'bottom-6 right-6 w-96 h-[500px]'}`}
          >
            <div className="bg-ai-dark-secondary border border-ai-2xl overflow-border rounded-xl shadow-hidden flex flex-col">
              {/* Header */}
              <div className="bg-gradient-to-r from-ai-accent/20 to-ai-accent-secondary/20 p-4 border-b border-ai-border flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-ai-accent/20 rounded-lg">
                    <Sparkles className="w-5 h-5 text-ai-accent" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-ai-text">AI Assistant</h3>
                    <p className="text-xs text-ai-text-muted">Ask about Vatsal's portfolio</p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => setIsMinimized(!isMinimized)}
                    className="p-1 hover:bg-ai-border rounded-lg transition-colors"
                  >
                    {isMinimized ? <Maximize2 className="w-4 h-4 text-ai-text-muted" /> : <Minimize2 className="w-4 h-4 text-ai-text-muted" />}
                  </button>
                  <button
                    onClick={() => setIsOpen(false)}
                    className="p-1 hover:bg-ai-border rounded-lg transition-colors"
                  >
                    <X className="w-4 h-4 text-ai-text-muted" />
                  </button>
                </div>
              </div>

              {!isMinimized && (
                <>
                  {/* Messages */}
                  <div className="flex-1 overflow-y-auto p-4 space-y-4">
                    {messages.map((msg, idx) => (
                      <motion.div
                        key={idx}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                      >
                        <div className={`max-w-[80%] rounded-xl p-3 ${
                          msg.role === 'user' 
                            ? 'bg-ai-accent text-ai-dark' 
                            : 'bg-ai-dark border border-ai-border text-ai-text'
                        }`}>
                          <p className="text-sm whitespace-pre-wrap">{msg.content}</p>
                        </div>
                      </motion.div>
                    ))}
                    {isLoading && (
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="flex justify-start"
                      >
                        <div className="bg-ai-dark border border-ai-border rounded-xl p-3 flex items-center space-x-2">
                          <Loader2 className="w-4 h-4 text-ai-accent animate-spin" />
                          <span className="text-sm text-ai-text-muted">Thinking...</span>
                        </div>
                      </motion.div>
                    )}
                    <div ref={messagesEndRef} />
                  </div>

                  {/* Quick Questions */}
                  <div className="px-4 pb-2 flex flex-wrap gap-2">
                    {quickQuestions.map((q, idx) => (
                      <button
                        key={idx}
                        onClick={() => sendMessage(q)}
                        className="text-xs px-3 py-1 bg-ai-dark border border-ai-border rounded-full text-ai-text-muted hover:text-ai-accent hover:border-ai-accent/50 transition-colors"
                      >
                        {q}
                      </button>
                    ))}
                  </div>

                  {/* Input */}
                  <div className="p-4 border-t border-ai-border">
                    <div className="flex items-center space-x-2">
                      <input
                        type="text"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyPress={handleKeyPress}
                        placeholder="Ask me anything..."
                        className="flex-1 bg-ai-dark border border-ai-border rounded-lg px-4 py-2 text-ai-text text-sm focus:outline-none focus:border-ai-accent/50 transition-colors"
                      />
                      <button
                        onClick={() => sendMessage(input)}
                        disabled={!input.trim() || isLoading}
                        className="p-2 bg-ai-accent text-ai-dark rounded-lg hover:bg-ai-accent/90 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                      >
                        <Send className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                </>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

