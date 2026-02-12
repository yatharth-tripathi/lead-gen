"use client";

import React, { useState } from "react";
import {
  Search,
  Send,
  Paperclip,
  Image,
  MoreVertical,
  Phone,
  Video,
  ArrowLeft,
  Check,
  CheckCheck,
  Shield,
  Package,
  Star,
  DollarSign,
  Clock,
  Smile,
} from "lucide-react";
import PrototypeBanner from "../shared/PrototypeBanner";
import PrototypeWatermark from "../shared/PrototypeWatermark";

interface Conversation {
  id: number;
  name: string;
  avatar: string;
  color: string;
  lastMessage: string;
  time: string;
  unread: number;
  online: boolean;
  role: "buyer" | "seller";
  listing?: string;
}

const CONVERSATIONS: Conversation[] = [
  {
    id: 1,
    name: "Sarah Chen",
    avatar: "SC",
    color: "bg-pink-500",
    lastMessage: "That sounds great! When can we schedule the consultation?",
    time: "2 min ago",
    unread: 2,
    online: true,
    role: "buyer",
    listing: "Kitchen Renovation",
  },
  {
    id: 2,
    name: "Marcus Rivera",
    avatar: "MR",
    color: "bg-emerald-500",
    lastMessage: "The bathroom remodel looks amazing. Thank you!",
    time: "1 hr ago",
    unread: 0,
    online: true,
    role: "buyer",
    listing: "Bathroom Remodel",
  },
  {
    id: 3,
    name: "Emily Watson",
    avatar: "EW",
    color: "bg-amber-500",
    lastMessage: "Can you send me the updated quote with the marble countertop option?",
    time: "3 hrs ago",
    unread: 1,
    online: false,
    role: "buyer",
    listing: "Cabinet Installation",
  },
  {
    id: 4,
    name: "David Park",
    avatar: "DP",
    color: "bg-blue-500",
    lastMessage: "Perfect, I'll confirm the final color by tomorrow.",
    time: "Yesterday",
    unread: 0,
    online: false,
    role: "buyer",
    listing: "Interior Painting",
  },
  {
    id: 5,
    name: "Lisa Thompson",
    avatar: "LT",
    color: "bg-violet-500",
    lastMessage: "Hi! I'm interested in the kitchen renovation. Do you have availability?",
    time: "Yesterday",
    unread: 0,
    online: false,
    role: "buyer",
    listing: "Kitchen Renovation",
  },
  {
    id: 6,
    name: "James Mitchell",
    avatar: "JM",
    color: "bg-cyan-500",
    lastMessage: "Would love to discuss a follow-up project for the deck.",
    time: "2 days ago",
    unread: 0,
    online: false,
    role: "buyer",
    listing: "Deck Installation",
  },
];

interface Message {
  id: number;
  sender: "me" | "them";
  text: string;
  time: string;
  status: "sent" | "delivered" | "read";
}

const CHAT_MESSAGES: Message[] = [
  {
    id: 1,
    sender: "them",
    text: "Hi! I saw your kitchen renovation listing and I'm very interested. We just bought a home and the kitchen really needs an update.",
    time: "10:15 AM",
    status: "read",
  },
  {
    id: 2,
    sender: "me",
    text: "Hello Sarah! Thanks for reaching out. I'd love to help with your kitchen renovation. Can you tell me a bit more about what you're looking for? Size of the kitchen, any specific style preferences?",
    time: "10:18 AM",
    status: "read",
  },
  {
    id: 3,
    sender: "them",
    text: "It's about 150 sq ft. We're thinking modern/minimalist style with white shaker cabinets and quartz countertops. We'd also love to add an island if possible.",
    time: "10:22 AM",
    status: "read",
  },
  {
    id: 4,
    sender: "me",
    text: "That sounds like a great plan! A 150 sq ft kitchen with an island is very doable. For white shaker cabinets with quartz countertops, you're looking at approximately $9,200-$11,500 depending on the specific materials and fixtures you choose.",
    time: "10:25 AM",
    status: "read",
  },
  {
    id: 5,
    sender: "me",
    text: "I'd recommend scheduling an in-home consultation so I can take measurements and discuss the details in person. I have availability this week on Thursday or Friday afternoon. Would either of those work?",
    time: "10:26 AM",
    status: "read",
  },
  {
    id: 6,
    sender: "them",
    text: "That sounds great! When can we schedule the consultation? Thursday afternoon works perfectly for us. What time?",
    time: "10:30 AM",
    status: "read",
  },
];

export default function MessagesTemplate() {
  const [selectedConvo, setSelectedConvo] = useState<number>(1);
  const [messageText, setMessageText] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [showConvoList, setShowConvoList] = useState(true);

  const activeConvo = CONVERSATIONS.find((c) => c.id === selectedConvo);

  return (
    <div className="min-h-screen bg-gray-50">
      <PrototypeBanner />
      <PrototypeWatermark />

      {/* Header */}
      <header className="sticky top-[40px] z-30 bg-white border-b border-gray-200 shadow-sm">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center gap-4">
            <a href="#" className="text-xl font-bold text-gray-900 shrink-0">
              Market<span className="text-indigo-600">Hub</span>
            </a>
            <div className="flex-1" />
            <span className="text-sm font-medium text-gray-600">Messages</span>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6">
        <div className="rounded-xl bg-white border border-gray-200 shadow-sm overflow-hidden h-[calc(100vh-180px)] flex">
          {/* Conversation List */}
          <div
            className={`w-full md:w-80 lg:w-96 border-r border-gray-200 flex flex-col shrink-0 ${
              !showConvoList ? "hidden md:flex" : "flex"
            }`}
          >
            {/* Search */}
            <div className="p-4 border-b border-gray-100">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search conversations..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full rounded-lg border border-gray-200 bg-gray-50 pl-9 pr-3 py-2.5 text-sm text-gray-900 placeholder:text-gray-400 focus:border-indigo-300 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-100"
                />
              </div>
            </div>

            {/* Conversation Items */}
            <div className="flex-1 overflow-y-auto">
              {CONVERSATIONS.map((convo) => (
                <button
                  key={convo.id}
                  onClick={() => {
                    setSelectedConvo(convo.id);
                    setShowConvoList(false);
                  }}
                  className={`w-full text-left px-4 py-3.5 flex items-start gap-3 border-b border-gray-50 hover:bg-gray-50 transition-colors ${
                    selectedConvo === convo.id ? "bg-indigo-50/50" : ""
                  }`}
                >
                  <div className="relative shrink-0">
                    <div className={`${convo.color} h-10 w-10 rounded-full flex items-center justify-center text-xs font-bold text-white`}>
                      {convo.avatar}
                    </div>
                    {convo.online && (
                      <span className="absolute -bottom-0.5 -right-0.5 h-3.5 w-3.5 rounded-full bg-emerald-400 border-2 border-white" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <p className="text-sm font-semibold text-gray-900 truncate">{convo.name}</p>
                      <span className="text-xs text-gray-400 shrink-0 ml-2">{convo.time}</span>
                    </div>
                    <p className="text-xs text-gray-500 mt-0.5 flex items-center gap-1">
                      <Package className="h-3 w-3" />
                      {convo.listing}
                    </p>
                    <p className="text-sm text-gray-500 truncate mt-0.5">{convo.lastMessage}</p>
                  </div>
                  {convo.unread > 0 && (
                    <span className="mt-1 h-5 w-5 shrink-0 rounded-full bg-indigo-600 text-[10px] font-bold text-white flex items-center justify-center">
                      {convo.unread}
                    </span>
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Chat Area */}
          <div
            className={`flex-1 flex flex-col ${
              showConvoList ? "hidden md:flex" : "flex"
            }`}
          >
            {activeConvo ? (
              <>
                {/* Chat Header */}
                <div className="flex items-center justify-between px-4 sm:px-6 py-4 border-b border-gray-200">
                  <div className="flex items-center gap-3">
                    <button
                      className="md:hidden p-1 rounded-lg hover:bg-gray-100"
                      onClick={() => setShowConvoList(true)}
                    >
                      <ArrowLeft className="h-5 w-5 text-gray-600" />
                    </button>
                    <div className="relative">
                      <div className={`${activeConvo.color} h-10 w-10 rounded-full flex items-center justify-center text-xs font-bold text-white`}>
                        {activeConvo.avatar}
                      </div>
                      {activeConvo.online && (
                        <span className="absolute -bottom-0.5 -right-0.5 h-3.5 w-3.5 rounded-full bg-emerald-400 border-2 border-white" />
                      )}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <p className="text-sm font-semibold text-gray-900">{activeConvo.name}</p>
                        <span className="inline-flex items-center rounded-full bg-blue-50 border border-blue-200 px-2 py-0.5 text-[10px] font-medium text-blue-700 capitalize">
                          {activeConvo.role}
                        </span>
                      </div>
                      <p className="text-xs text-gray-500 flex items-center gap-1">
                        <Package className="h-3 w-3" />
                        Re: {activeConvo.listing}
                        {activeConvo.online && (
                          <span className="text-emerald-500 ml-1"> &middot; Online</span>
                        )}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1">
                    <button className="p-2 rounded-lg text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-colors hidden sm:block">
                      <Phone className="h-4 w-4" />
                    </button>
                    <button className="p-2 rounded-lg text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-colors hidden sm:block">
                      <Video className="h-4 w-4" />
                    </button>
                    <button className="p-2 rounded-lg text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-colors">
                      <MoreVertical className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                {/* Listing Context Banner */}
                <div className="px-4 sm:px-6 py-3 bg-gray-50 border-b border-gray-100">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3 text-sm">
                      <div className="h-10 w-10 rounded-lg bg-sky-100 flex items-center justify-center shrink-0">
                        <Package className="h-5 w-5 text-sky-600" />
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">Kitchen Renovation</p>
                        <p className="text-xs text-gray-500 flex items-center gap-2">
                          <span className="flex items-center gap-0.5">
                            <DollarSign className="h-3 w-3" />
                            $8,500+
                          </span>
                          <span className="flex items-center gap-0.5">
                            <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                            4.9
                          </span>
                        </p>
                      </div>
                    </div>
                    <button className="rounded-lg border border-gray-200 bg-white px-3 py-1.5 text-xs font-medium text-gray-700 hover:bg-gray-50 transition-colors">
                      View Listing
                    </button>
                  </div>
                </div>

                {/* Messages */}
                <div className="flex-1 overflow-y-auto px-4 sm:px-6 py-4 space-y-4">
                  {/* Date divider */}
                  <div className="flex items-center gap-3">
                    <div className="flex-1 border-t border-gray-200" />
                    <span className="text-xs text-gray-400 font-medium">Today</span>
                    <div className="flex-1 border-t border-gray-200" />
                  </div>

                  {CHAT_MESSAGES.map((msg) => (
                    <div
                      key={msg.id}
                      className={`flex ${msg.sender === "me" ? "justify-end" : "justify-start"}`}
                    >
                      <div
                        className={`max-w-[75%] sm:max-w-[65%] rounded-2xl px-4 py-2.5 ${
                          msg.sender === "me"
                            ? "bg-indigo-600 text-white rounded-br-md"
                            : "bg-gray-100 text-gray-900 rounded-bl-md"
                        }`}
                      >
                        <p className="text-sm leading-relaxed">{msg.text}</p>
                        <div className={`flex items-center justify-end gap-1 mt-1 ${
                          msg.sender === "me" ? "text-indigo-200" : "text-gray-400"
                        }`}>
                          <span className="text-[10px]">{msg.time}</span>
                          {msg.sender === "me" && (
                            msg.status === "read" ? (
                              <CheckCheck className="h-3 w-3" />
                            ) : (
                              <Check className="h-3 w-3" />
                            )
                          )}
                        </div>
                      </div>
                    </div>
                  ))}

                  {/* Typing indicator */}
                  <div className="flex justify-start">
                    <div className="bg-gray-100 rounded-2xl rounded-bl-md px-4 py-3 flex items-center gap-1.5">
                      <div className="h-2 w-2 rounded-full bg-gray-400 animate-bounce" style={{ animationDelay: "0ms" }} />
                      <div className="h-2 w-2 rounded-full bg-gray-400 animate-bounce" style={{ animationDelay: "150ms" }} />
                      <div className="h-2 w-2 rounded-full bg-gray-400 animate-bounce" style={{ animationDelay: "300ms" }} />
                    </div>
                  </div>
                </div>

                {/* Safety notice */}
                <div className="px-4 sm:px-6 py-2 bg-amber-50 border-t border-amber-100">
                  <p className="text-xs text-amber-700 flex items-center gap-1.5">
                    <Shield className="h-3.5 w-3.5 shrink-0" />
                    For your protection, keep all communication and payments within MarketHub.
                  </p>
                </div>

                {/* Message Input */}
                <div className="px-4 sm:px-6 py-4 border-t border-gray-200 bg-white">
                  <div className="flex items-end gap-2">
                    <div className="flex gap-1">
                      <button className="p-2 rounded-lg text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-colors">
                        <Paperclip className="h-5 w-5" />
                      </button>
                      <button className="p-2 rounded-lg text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-colors">
                        <Image className="h-5 w-5" />
                      </button>
                    </div>
                    <div className="flex-1 relative">
                      <textarea
                        value={messageText}
                        onChange={(e) => setMessageText(e.target.value)}
                        placeholder="Type a message..."
                        rows={1}
                        className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-2.5 pr-10 text-sm text-gray-900 placeholder:text-gray-400 focus:border-indigo-300 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-100 resize-none"
                      />
                      <button className="absolute right-2 top-1/2 -translate-y-1/2 p-1 rounded-lg text-gray-400 hover:text-gray-600">
                        <Smile className="h-5 w-5" />
                      </button>
                    </div>
                    <button className="shrink-0 h-10 w-10 rounded-xl bg-indigo-600 flex items-center justify-center text-white shadow-sm hover:bg-indigo-700 transition-colors">
                      <Send className="h-4 w-4" />
                    </button>
                  </div>
                  <div className="mt-2 flex items-center gap-3">
                    <button className="text-xs text-gray-400 hover:text-gray-600 flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      Schedule message
                    </button>
                    <button className="text-xs text-gray-400 hover:text-gray-600 flex items-center gap-1">
                      <DollarSign className="h-3 w-3" />
                      Send quote
                    </button>
                  </div>
                </div>
              </>
            ) : (
              <div className="flex-1 flex items-center justify-center">
                <div className="text-center">
                  <div className="h-16 w-16 mx-auto rounded-full bg-gray-100 flex items-center justify-center mb-4">
                    <Send className="h-8 w-8 text-gray-300" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900">Select a conversation</h3>
                  <p className="mt-1 text-sm text-gray-500">Choose a conversation from the list to start messaging</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
