import React, { useState } from 'react';
import { User, Send, Search, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

const MOCK_CONTACTS = [
  { id: 1, name: "HR @ TechNova", status: "Active Now", lastMessage: "We'd love to schedule an interview.", unread: 2 },
  { id: 2, name: "Marcus Chen", status: "Active 1h ago", lastMessage: "Can you review my PR?", unread: 0 },
  { id: 3, name: "Elena Rodriguez", status: "Offline", lastMessage: "The Figma files are ready.", unread: 0 },
];

const MOCK_MESSAGES = [
  { id: 1, senderId: 1, text: "Hi there! We reviewed your portfolio and were very impressed.", time: "10:00 AM" },
  { id: 2, senderId: 'me', text: "Thank you! I'm really excited about the opportunity.", time: "10:02 AM" },
  { id: 3, senderId: 1, text: "We'd love to schedule an interview. Are you free tomorrow at 2 PM?", time: "10:05 AM" },
];

const Messages = () => {
  const [activeContact, setActiveContact] = useState(MOCK_CONTACTS[0]);
  const [message, setMessage] = useState('');

  return (
    <div className="max-w-[1400px] w-full mx-auto px-4 pb-16 mt-8 relative z-10">
      <div className="flex items-center gap-4 mb-8">
        <Link to="/feed" className="bg-[#f4f4f4] text-[#0c0c0c] ink-border p-3 hover:bg-[#f7bf00] transition-colors">
          <ArrowLeft size={24} />
        </Link>
        <h1 className="font-bangers text-5xl md:text-6xl text-white uppercase text-3d-white transform -rotate-1">
          DIRECT TRANSMISSIONS
        </h1>
      </div>

      <div className="bg-[#f4f4f4] ink-border-thick marvel-shadow-red flex flex-col md:flex-row h-[70vh] overflow-hidden clip-diagonal">
        
        {/* Contacts Sidebar */}
        <div className="w-full md:w-1/3 bg-white border-r-4 border-[#0c0c0c] flex flex-col">
          <div className="p-4 border-b-4 border-[#0c0c0c] bg-[#e23636]">
            <div className="relative">
              <Search className="absolute left-3 top-3 text-[#0c0c0c]" size={20} />
              <input 
                type="text" 
                placeholder="SEARCH ALLIES..." 
                className="w-full bg-white text-[#0c0c0c] ink-border py-2 pl-10 pr-4 font-bangers text-xl focus:outline-none"
              />
            </div>
          </div>
          
          <div className="overflow-y-auto flex-1">
            {MOCK_CONTACTS.map(contact => (
              <div 
                key={contact.id} 
                onClick={() => setActiveContact(contact)}
                className={`p-4 border-b-4 border-[#0c0c0c] flex items-center justify-between cursor-pointer transition-colors ${activeContact.id === contact.id ? 'bg-[#f7bf00]' : 'hover:bg-gray-100'}`}
              >
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-[#0c0c0c] ink-border flex items-center justify-center">
                    <User className="text-white" size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg text-[#0c0c0c] leading-tight uppercase">{contact.name}</h3>
                    <p className="text-sm font-bold text-gray-600 truncate max-w-[150px]">{contact.lastMessage}</p>
                  </div>
                </div>
                {contact.unread > 0 && (
                  <div className="bg-[#e23636] text-white font-bangers text-xl px-2 py-0.5 ink-border">
                    {contact.unread}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Chat Area */}
        <div className="w-full md:w-2/3 flex flex-col bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] bg-gray-100">
          {/* Chat Header */}
          <div className="p-4 bg-[#0b2242] border-b-4 border-[#0c0c0c] flex items-center gap-4">
            <div className="w-12 h-12 bg-white ink-border flex items-center justify-center">
              <User className="text-[#0c0c0c]" size={24} />
            </div>
            <div>
              <h2 className="font-bangers text-2xl text-white uppercase">{activeContact.name}</h2>
              <p className="text-sm font-bold text-[#f7bf00]">{activeContact.status}</p>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            {MOCK_MESSAGES.map(msg => {
              const isMe = msg.senderId === 'me';
              return (
                <div key={msg.id} className={`flex flex-col ${isMe ? 'items-end' : 'items-start'}`}>
                  <div className={`p-4 max-w-[80%] ink-border text-lg font-bold text-[#0c0c0c] ${isMe ? 'bg-[#f7bf00] clip-panel-alt' : 'bg-white clip-panel'}`}>
                    {msg.text}
                  </div>
                  <span className="text-xs font-bold text-gray-500 mt-1 uppercase">{msg.time}</span>
                </div>
              );
            })}
          </div>

          {/* Input Area */}
          <div className="p-4 bg-white border-t-4 border-[#0c0c0c]">
            <div className="flex gap-4">
              <input 
                type="text" 
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="TYPE YOUR MESSAGE..." 
                className="flex-1 bg-[#f4f4f4] text-[#0c0c0c] ink-border px-4 py-3 font-bold text-lg focus:outline-none focus:bg-white"
              />
              <button className="bg-[#e23636] text-white p-3 ink-border hover:bg-[#0c0c0c] transition-colors">
                <Send size={24} />
              </button>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Messages;
