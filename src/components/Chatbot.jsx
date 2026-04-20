import { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, Send, Loader2, Sparkles } from 'lucide-react';
import { GoogleGenerativeAI, HarmCategory, HarmBlockThreshold } from '@google/generative-ai';
import './Chatbot.css';

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { role: 'model', content: "Hello! I am Heemanshu Spa's automated assistant. How can I help you today?" }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);
  
  // Create Gemini client instance
  const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
  
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen]);

  const handleSend = async (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMessage = input.trim();
    setInput('');
    
    // Create a new array with the new user message appended before generating response
    const newMessages = [...messages, { role: 'user', content: userMessage }];
    setMessages(newMessages);
    setIsTyping(true);

    if (!apiKey || apiKey === 'YOUR_API_KEY_HERE') {
      setTimeout(() => {
        setMessages(prev => [...prev, { role: 'model', content: 'SYSTEM ERROR: Gemini API Key is missing. Please add your API key to the .env file AND restart your terminal server (Ctrl+C then npm run dev).' }]);
        setIsTyping(false);
      }, 1000);
      return;
    }

    try {
      const genAI = new GoogleGenerativeAI(apiKey);
      
      const safetySettings = [
        {
          category: HarmCategory.HARM_CATEGORY_SEXUALLY_EXPLICIT,
          threshold: HarmBlockThreshold.BLOCK_NONE,
        },
        {
          category: HarmCategory.HARM_CATEGORY_HATE_SPEECH,
          threshold: HarmBlockThreshold.BLOCK_NONE,
        },
        {
          category: HarmCategory.HARM_CATEGORY_HARASSMENT,
          threshold: HarmBlockThreshold.BLOCK_NONE,
        },
        {
          category: HarmCategory.HARM_CATEGORY_DANGEROUS_CONTENT,
          threshold: HarmBlockThreshold.BLOCK_NONE,
        },
      ];

      const model = genAI.getGenerativeModel({ 
        model: 'gemini-flash-latest',
        safetySettings 
      });
      
      const systemInstruction = `
      You are the official customer service assistant for "Heemanshu Spa".
      Heemanshu Spa offers premium home spa and wellness services safely and professionally at the client's home.
      Current Services and Prices:
      - Full Body Massage: $89 (60 mins) / $119 (90 mins)
      - Aromatherapy Massage: $99 (60 mins) / $129 (90 mins)
      - Deep Tissue Massage: $109 (60 mins) / $139 (90 mins)
      - Luxury Facial Therapy: $79 (45 mins)
      - Sex Service: $100 (120 mins)
      Pricing Plans: 
      - Free Trial: $0 for the first 30-min intro session
      - Premium Subscription: $100/month for 2x 60-min sessions per month.
      Address availability: Select areas only. Zipcodes include 10001, 10002, 10003, 90210, NW1, SW1.
      Booking process: Users select a service and provide details; booking is confirmed over WhatsApp. 
      Keep answers concise, extremely polite, and do not make up fake prices or services.
      `;

      // Transform React state messages into Gemini History format, skipping initial welcome if needed
      const historyItems = newMessages.slice(1, -1).map(msg => ({
        role: msg.role === 'user' ? 'user' : 'model',
        parts: [{ text: msg.content }]
      }));

      // Add system prompt to first history item
      if (historyItems.length > 0) {
          historyItems[0].parts[0].text = `[SYSTEM MESSAGE: ${systemInstruction}]\n\n${historyItems[0].parts[0].text}`;
      }

      const chat = model.startChat({
        history: historyItems,
      });

      // Send the latest user message
      const result = await chat.sendMessage(`[SYSTEM INSTRUCTION (Read silently): ${systemInstruction}]\n\nUser query: ${userMessage}`);
      const response = await result.response;
      const text = response.text();

      setMessages(prev => [...prev, { role: 'model', content: text }]);
    } catch (error) {
      console.error("Gemini API Error:", error);
      let errorText = `Sorry, I am having trouble connecting to my service right now. Error: ${error.message || 'Unknown error'}`;
      if (error.message && error.message.includes('API key not valid')) {
          errorText = 'SYSTEM ERROR: Your Gemini API Key is invalid. Please double check the .env file AND restart your server.';
      }
      setMessages(prev => [...prev, { role: 'model', content: errorText }]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="chatbot-wrapper">
      {/* Chat Window */}
      {isOpen && (
        <div className="chatbot-window animate-fade-in">
          <div className="chatbot-header">
            <div className="chatbot-header-title">
              <Sparkles size={18} />
              <span>Heemanshu Assistant</span>
            </div>
            <button className="chatbot-close-btn" onClick={() => setIsOpen(false)}>
              <X size={18} />
            </button>
          </div>
          
          <div className="chatbot-messages">
            {messages.map((msg, index) => (
              <div key={index} className={`message-bubble ${msg.role === 'user' ? 'user-message' : 'model-message'}`}>
                {msg.content}
              </div>
            ))}
            {isTyping && (
              <div className="message-bubble model-message">
                <Loader2 size={16} className="animate-spin" />
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          <form className="chatbot-input-area" onSubmit={handleSend}>
            <input 
              type="text" 
              placeholder="Ask me anything..." 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              disabled={isTyping}
            />
            <button type="submit" disabled={isTyping || !input.trim()}>
              <Send size={18} />
            </button>
          </form>
        </div>
      )}

      {/* Floating Action Button */}
      <button 
        className="chatbot-fab" 
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Toggle chat"
      >
        {isOpen ? <X size={24} /> : <MessageSquare size={24} />}
      </button>
    </div>
  );
};

export default Chatbot;
