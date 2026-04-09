'use client';
import { useState } from 'react';

export default function Chatbot() {
  const [messages, setMessages] = useState([{ role: 'bot', content: 'Hello! I am your AI Legal Compliance Assistant. Ask me anything about Indian regulations.' }]);
  const [input, setInput] = useState('');

  const sendMsg = async () => {
    if (!input) return;
    const userMsg = { role: 'user', content: input };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    // Mock call for now since we don't have the API route up yet, but we will wire it.
    try {
      const res = await fetch('/api/chat', { method: 'POST', body: JSON.stringify({ query: input }), headers: { 'Content-Type': 'application/json'} });
      const data = await res.json();
      setMessages(prev => [...prev, { role: 'bot', content: data.reply }]);
    } catch (e) {
      setMessages(prev => [...prev, { role: 'bot', content: 'Connection error.' }]);
    }
  };

  return (
    <div>
      <h2>AI Assistant</h2>
      <div className="chatbot-container">
        <div className="chat-messages">
          {messages.map((m, i) => (
            <div key={i} className={`message ${m.role}`}>
              <strong>{m.role === 'bot' ? 'AI' : 'You'}: </strong>{m.content}
            </div>
          ))}
        </div>
        <div className="chat-input-area">
          <input className="chat-input" value={input} onChange={e => setInput(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && sendMsg()} placeholder="Ask about recent RBI updates..." />
          <button className="btn btn-primary" onClick={sendMsg}>Send</button>
        </div>
      </div>
    </div>
  );
}
