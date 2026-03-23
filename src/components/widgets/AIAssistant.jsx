import React, { useState, useRef, useEffect } from 'react';
import { Sparkles, ArrowUp, User, Bot } from 'lucide-react';
import './Widgets.css';

const AIAssistant = () => {
  const [query, setQuery] = useState('');
  const [messages, setMessages] = useState([
    { role: 'assistant', text: 'Hi! Ask me anything about your dashboard.' }
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const generateMockResponse = (input) => {
    const lowerInput = input.toLowerCase();
    
    if (lowerInput.includes('profit') || lowerInput.includes('money')) {
      return "Your total profit is $446.7K, up 24.4% from the last period. The trend is looking great!";
    }
    if (lowerInput.includes('customer') || lowerInput.includes('users') || lowerInput.includes('visitor')) {
      return "You have 6,225 visitors and 2,884 active retailers. The repeat customer rate is steady at 68%.";
    }
    if (lowerInput.includes('product') || lowerInput.includes('sell') || lowerInput.includes('top')) {
      return "Your best selling product is the Hybrid Active Noise Cancelling Headphones with 2,310 sales, bringing in $124,839.";
    }
    if (lowerInput.includes('active') || lowerInput.includes('day')) {
      return "Tuesday is currently your most active day with 8,162 interactions.";
    }
    if (lowerInput.includes('hi') || lowerInput.includes('hello')) {
      return "Hello! How can I help you analyze your data today?";
    }
    
    return "I am an AI assistant simulating responses for this dashboard. Try asking about your profit, customers, best selling products, or active days!";
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!query.trim()) return;

    const userMessage = { role: 'user', text: query };
    setMessages(prev => [...prev, userMessage]);
    setQuery('');
    setIsTyping(true);

    setTimeout(() => {
      const aiResponse = { role: 'assistant', text: generateMockResponse(userMessage.text) };
      setMessages(prev => [...prev, aiResponse]);
      setIsTyping(false);
    }, 1200);
  };

  return (
    <div className="widget-card ai-assistant" style={{ height: '360px' }}>
      <div className="widget-header" style={{ marginBottom: '10px' }}>
        <h3 className="widget-title">AI Assistant</h3>
        <span className="widget-action"><Sparkles size={16} /></span>
      </div>
      
      <div className="chat-container">
        {messages.map((msg, idx) => (
          <div key={idx} className={`chat-bubble ${msg.role}`}>
            <div className="chat-avatar" style={{ minWidth: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              {msg.role === 'assistant' ? <Bot size={14} /> : <User size={14} />}
            </div>
            <div className="chat-text">{msg.text}</div>
          </div>
        ))}
        {isTyping && (
           <div className="chat-bubble assistant typing">
             <div className="chat-avatar" style={{ minWidth: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
               <Bot size={14} />
             </div>
             <div className="chat-text" style={{ display: 'flex', alignItems: 'center', height: '36px' }}>
               <div className="typing-dots">
                 <span></span><span></span><span></span>
               </div>
             </div>
           </div>
        )}
        <div ref={messagesEndRef} />
      </div>
      
      <form className="ai-input-container" onSubmit={handleSubmit}>
        <div className="ai-brain-icon" style={{ marginLeft: '8px', display: 'flex', alignItems: 'center' }}>
           <Sparkles size={16} color="var(--accent-blue)" />
        </div>
        <input 
          type="text" 
          placeholder="Ask me anything..." 
          className="ai-input" 
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <button type="submit" className="ai-submit-btn" disabled={isTyping || !query.trim()}>
          <ArrowUp size={16} color="#ffffff" />
        </button>
      </form>
    </div>
  );
};
export default AIAssistant;
