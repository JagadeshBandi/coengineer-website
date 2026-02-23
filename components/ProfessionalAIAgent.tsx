'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { 
  Message, 
  ChatSession, 
  AIResponse, 
  APIError, 
  ChatConfig, 
  LeadCapture,
  UserAnalytics 
} from '@/types/ai-agent';
import { 
  ChatBubbleLeftRightIcon, 
  XMarkIcon, 
  MinusIcon, 
  PaperAirplaneIcon,
  MicrophoneIcon,
  PaperClipIcon,
  UserIcon,
  BuildingOfficeIcon,
  PhoneIcon,
  CalendarIcon,
  CurrencyDollarIcon,
  DocumentTextIcon,
  SparklesIcon,
  CheckCircleIcon,
  ClockIcon
} from '@heroicons/react/24/outline';
import { StarIcon } from '@heroicons/react/24/solid';

const ProfessionalAIAgent: React.FC = () => {
  const [config, setConfig] = useState<ChatConfig>({
    isOpen: false,
    isMinimized: false,
    soundEnabled: true,
    position: 'bottom-right',
    theme: 'light',
    language: 'en',
    voiceEnabled: false
  });
  
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [sessionId, setSessionId] = useState<string>('');
  const [isRecording, setIsRecording] = useState(false);
  const [showLeadCapture, setShowLeadCapture] = useState(false);
  const [leadData, setLeadData] = useState<LeadCapture>({
    name: '',
    email: '',
    company: '',
    phone: '',
    projectDescription: '',
    budget: '',
    timeline: '',
    consent: false
  });
  
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const storedSession = localStorage.getItem('ai-chat-session');
    if (storedSession) {
      const session: ChatSession = JSON.parse(storedSession);
      setSessionId(session.id);
      setMessages(session.messages);
    } else {
      initializeNewSession();
    }
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    if (config.isOpen && !config.isMinimized && inputRef.current) {
      inputRef.current.focus();
    }
  }, [config.isOpen, config.isMinimized]);

  const initializeNewSession = () => {
    const newSessionId = `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    setSessionId(newSessionId);
    
    const welcomeMessage: Message = {
      id: `msg_${Date.now()}`,
      content: `Welcome to CoEngineer Professional AI Assistant. I'm here to help you with expert software development solutions, technical consulting, and system integration services.

Our team has delivered 100+ projects for 50+ clients worldwide, including industry leaders like Sky, Betfair, and HMRC.

How may I assist you today?`,
      role: 'assistant',
      timestamp: new Date(),
      priority: 'high'
    };
    setMessages([welcomeMessage]);
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const saveSession = useCallback((updatedMessages: Message[]) => {
    const session: ChatSession = {
      id: sessionId,
      messages: updatedMessages,
      createdAt: new Date(),
      lastActivity: new Date(),
      leadScore: calculateLeadScore(updatedMessages),
      tags: extractTags(updatedMessages)
    };
    localStorage.setItem('ai-chat-session', JSON.stringify(session));
  }, [sessionId]);

  const calculateLeadScore = (messages: Message[]): number => {
    let score = 0;
    const userMessages = messages.filter(m => m.role === 'user');
    
    userMessages.forEach(msg => {
      const content = msg.content.toLowerCase();
      if (content.includes('price') || content.includes('cost')) score += 10;
      if (content.includes('project')) score += 15;
      if (content.includes('company') || content.includes('business')) score += 10;
      if (content.includes('urgent') || content.includes('asap')) score += 10;
      if (content.includes('contact') || content.includes('talk')) score += 20;
    });
    
    return Math.min(score, 100);
  };

  const extractTags = (messages: Message[]): string[] => {
    const tags = new Set<string>();
    const allText = messages.map(m => m.content).join(' ').toLowerCase();
    
    if (allText.includes('mobile') || allText.includes('app')) tags.add('mobile');
    if (allText.includes('web') || allText.includes('website')) tags.add('web');
    if (allText.includes('enterprise')) tags.add('enterprise');
    if (allText.includes('startup')) tags.add('startup');
    if (allText.includes('consulting')) tags.add('consulting');
    if (allText.includes('integration')) tags.add('integration');
    
    return Array.from(tags);
  };

  const handleSendMessage = async () => {
    if (!inputValue.trim() || isLoading) return;

    const userMessage: Message = {
      id: `msg_${Date.now()}`,
      content: inputValue.trim(),
      role: 'user',
      timestamp: new Date(),
      priority: inputValue.includes('urgent') ? 'high' : 'medium'
    };

    const updatedMessages = [...messages, userMessage];
    setMessages(updatedMessages);
    setInputValue('');
    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch('/api/ai/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message: inputValue.trim(),
          sessionId: sessionId,
          conversationHistory: updatedMessages.slice(-10),
          professionalMode: true
        }),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data: AIResponse = await response.json();

      const assistantMessage: Message = {
        id: `msg_${Date.now() + 1}`,
        content: data.message,
        role: 'assistant',
        timestamp: new Date(),
        priority: 'medium'
      };

      const finalMessages = [...updatedMessages, assistantMessage];
      setMessages(finalMessages);
      saveSession(finalMessages);

      // Show lead capture if high engagement
      if (calculateLeadScore(finalMessages) > 50 && !showLeadCapture) {
        setTimeout(() => setShowLeadCapture(true), 2000);
      }

    } catch (err) {
      console.error('Chat API Error:', err);
      setError('Service temporarily unavailable. Please try again later.');
      
      const errorMessage: Message = {
        id: `msg_${Date.now() + 1}`,
        content: 'I apologize for the technical difficulty. Our team has been notified. For immediate assistance, please contact us directly at info@coengineer.com or call +44 20 7123 4567.',
        role: 'assistant',
        timestamp: new Date(),
        priority: 'high'
      };
      
      const finalMessages = [...updatedMessages, errorMessage];
      setMessages(finalMessages);
      saveSession(finalMessages);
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

  const handleVoiceToggle = () => {
    if (!config.voiceEnabled) {
      setConfig(prev => ({ ...prev, voiceEnabled: true }));
    }
    setIsRecording(!isRecording);
  };

  const handleFileUpload = () => {
    fileInputRef.current?.click();
  };

  const handleLeadSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      const response = await fetch('/api/ai/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ leadData, sessionId })
      });

      if (response.ok) {
        const confirmationMessage: Message = {
          id: `msg_${Date.now()}`,
          content: `Thank you, ${leadData.name}! I've received your information and our team will contact you within 24 hours. Your project requirements have been prioritized for review.

Next steps:
• Senior consultant will review your project
• You'll receive a detailed proposal within 2-3 business days
• Initial consultation call scheduled at your convenience

Is there anything specific you'd like to discuss in our consultation?`,
          role: 'assistant',
          timestamp: new Date(),
          priority: 'high'
        };
        
        setMessages(prev => [...prev, confirmationMessage]);
        setShowLeadCapture(false);
        setLeadData({
          name: '',
          email: '',
          company: '',
          phone: '',
          projectDescription: '',
          budget: '',
          timeline: '',
          consent: false
        });
      }
    } catch (error) {
      console.error('Lead submission error:', error);
    }
  };

  if (!config.isOpen) {
    return (
      <div className="fixed bottom-6 right-6 z-50">
        <div className="relative group">
          <button
            onClick={() => setConfig(prev => ({ ...prev, isOpen: true }))}
            className="bg-gradient-to-r from-primary-600 to-primary-700 hover:from-primary-700 hover:to-primary-800 text-white rounded-full p-4 shadow-2xl hover:shadow-3xl transition-all duration-300 hover:scale-110 relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-white/20 animate-pulse rounded-full"></div>
            <ChatBubbleLeftRightIcon className="w-6 h-6 relative z-10" />
            <div className="absolute -top-1 -right-1 w-3 h-3 bg-green-500 rounded-full border-2 border-white animate-pulse"></div>
          </button>
          <div className="absolute bottom-full right-0 mb-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none">
            <div className="bg-gray-900 text-white text-sm px-3 py-2 rounded-lg whitespace-nowrap">
              <div className="flex items-center gap-2">
                <SparklesIcon className="w-4 h-4 text-yellow-400" />
                <span>AI Assistant Online</span>
              </div>
              <div className="text-xs text-gray-300 mt-1">Average response time: 2 seconds</div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`fixed bottom-6 right-6 z-50 transition-all duration-300 ${
      config.isMinimized ? 'w-80' : 'w-[420px] h-[700px]'
    }`}>
      <div className="bg-white rounded-3xl shadow-2xl border border-gray-200 h-full flex flex-col overflow-hidden backdrop-blur-xl bg-white/95">
        {/* Professional Header */}
        <div className="bg-gradient-to-r from-primary-700 via-primary-600 to-primary-700 text-white p-6 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent"></div>
          <div className="relative z-10">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-4">
                <div className="relative">
                  <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
                    <ChatBubbleLeftRightIcon className="w-6 h-6" />
                  </div>
                  <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-white flex items-center justify-center">
                    <div className="w-2 h-2 bg-white rounded-full"></div>
                  </div>
                </div>
                <div>
                  <h3 className="font-bold text-lg">CoEngineer AI</h3>
                  <div className="flex items-center gap-2 text-xs text-white/80">
                    <div className="flex items-center gap-1">
                      <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                      <span>Online</span>
                    </div>
                    <span>•</span>
                    <span>Expert Assistant</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setConfig(prev => ({ ...prev, isMinimized: !prev.isMinimized }))}
                  className="p-2 hover:bg-white/20 rounded-lg transition-colors"
                >
                  <MinusIcon className="w-5 h-5" />
                </button>
                <button
                  onClick={() => setConfig(prev => ({ ...prev, isOpen: false }))}
                  className="p-2 hover:bg-white/20 rounded-lg transition-colors"
                >
                  <XMarkIcon className="w-5 h-5" />
                </button>
              </div>
            </div>
            
            <div className="flex items-center gap-4 text-sm">
              <div className="flex items-center gap-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <StarIcon key={star} className="w-4 h-4 text-yellow-400" />
                ))}
              </div>
              <span className="text-white/80">4.9/5 (247 reviews)</span>
            </div>
          </div>
        </div>

        {!config.isMinimized && (
          <>
            {/* Lead Capture Modal */}
            {showLeadCapture && (
              <div className="absolute inset-0 bg-white/95 backdrop-blur-sm z-20 flex items-center justify-center p-6">
                <div className="bg-white rounded-2xl p-6 w-full max-w-sm border border-gray-200 shadow-xl">
                  <h4 className="font-bold text-lg mb-4">Request a Consultation</h4>
                  <form onSubmit={handleLeadSubmit} className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        <UserIcon className="w-4 h-4 inline mr-1" />
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={leadData.name}
                        onChange={(e) => setLeadData(prev => ({ ...prev, name: e.target.value }))}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Email *
                      </label>
                      <input
                        type="email"
                        required
                        value={leadData.email}
                        onChange={(e) => setLeadData(prev => ({ ...prev, email: e.target.value }))}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        <BuildingOfficeIcon className="w-4 h-4 inline mr-1" />
                        Company
                      </label>
                      <input
                        type="text"
                        value={leadData.company}
                        onChange={(e) => setLeadData(prev => ({ ...prev, company: e.target.value }))}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        <PhoneIcon className="w-4 h-4 inline mr-1" />
                        Phone
                      </label>
                      <input
                        type="tel"
                        value={leadData.phone}
                        onChange={(e) => setLeadData(prev => ({ ...prev, phone: e.target.value }))}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        <DocumentTextIcon className="w-4 h-4 inline mr-1" />
                        Project Description
                      </label>
                      <textarea
                        value={leadData.projectDescription}
                        onChange={(e) => setLeadData(prev => ({ ...prev, projectDescription: e.target.value }))}
                        rows={3}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      />
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          <CurrencyDollarIcon className="w-4 h-4 inline mr-1" />
                          Budget
                        </label>
                        <select
                          value={leadData.budget}
                          onChange={(e) => setLeadData(prev => ({ ...prev, budget: e.target.value }))}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                        >
                          <option value="">Select range</option>
                          <option value="10k-25k">$10K - $25K</option>
                          <option value="25k-50k">$25K - $50K</option>
                          <option value="50k-100k">$50K - $100K</option>
                          <option value="100k+">$100K+</option>
                        </select>
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          <CalendarIcon className="w-4 h-4 inline mr-1" />
                          Timeline
                        </label>
                        <select
                          value={leadData.timeline}
                          onChange={(e) => setLeadData(prev => ({ ...prev, timeline: e.target.value }))}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                        >
                          <option value="">Select timeline</option>
                          <option value="asap">ASAP</option>
                          <option value="1-3months">1-3 months</option>
                          <option value="3-6months">3-6 months</option>
                          <option value="6+months">6+ months</option>
                        </select>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        id="consent"
                        required
                        checked={leadData.consent}
                        onChange={(e) => setLeadData(prev => ({ ...prev, consent: e.target.checked }))}
                        className="rounded border-gray-300 text-primary-600 focus:ring-primary-500"
                      />
                      <label htmlFor="consent" className="text-sm text-gray-600">
                        I agree to be contacted about this inquiry
                      </label>
                    </div>
                    
                    <div className="flex gap-3 pt-2">
                      <button
                        type="submit"
                        className="flex-1 bg-primary-600 hover:bg-primary-700 text-white py-2 px-4 rounded-lg transition-colors font-medium"
                      >
                        Submit Request
                      </button>
                      <button
                        type="button"
                        onClick={() => setShowLeadCapture(false)}
                        className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-800 py-2 px-4 rounded-lg transition-colors font-medium"
                      >
                        Cancel
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            )}

            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-gradient-to-b from-gray-50 to-white">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'} group`}
                >
                  <div className={`max-w-[85%] rounded-2xl px-4 py-3 relative ${
                    message.role === 'user'
                      ? 'bg-gradient-to-r from-primary-600 to-primary-700 text-white shadow-lg'
                      : 'bg-white border border-gray-200 text-gray-800 shadow-sm'
                  }`}>
                    {message.priority === 'high' && (
                      <div className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 rounded-full flex items-center justify-center">
                        <SparklesIcon className="w-3 h-3 text-white" />
                      </div>
                    )}
                    
                    <p className="text-sm leading-relaxed whitespace-pre-line">{message.content}</p>
                    
                    <div className={`flex items-center justify-between mt-2 ${
                      message.role === 'user' ? 'text-white/70' : 'text-gray-400'
                    }`}>
                      <p className="text-xs">
                        {new Date(message.timestamp).toLocaleTimeString([], {
                          hour: '2-digit',
                          minute: '2-digit'
                        })}
                      </p>
                      {message.role === 'assistant' && (
                        <div className="flex items-center gap-1">
                          <CheckCircleIcon className="w-3 h-3" />
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
              
              {isLoading && (
                <div className="flex justify-start">
                  <div className="bg-white border border-gray-200 rounded-2xl px-4 py-3 shadow-sm">
                    <div className="flex items-center gap-2">
                      <div className="flex space-x-1">
                        <div className="w-2 h-2 bg-primary-600 rounded-full animate-bounce"></div>
                        <div className="w-2 h-2 bg-primary-600 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                        <div className="w-2 h-2 bg-primary-600 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                      </div>
                      <span className="text-sm text-gray-500">Analyzing your request...</span>
                    </div>
                  </div>
                </div>
              )}
              
              {error && (
                <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                  <div className="flex items-start gap-3">
                    <div className="w-5 h-5 bg-red-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <XMarkIcon className="w-3 h-3 text-red-600" />
                    </div>
                    <div>
                      <p className="text-sm text-red-800 font-medium">Service Unavailable</p>
                      <p className="text-sm text-red-600 mt-1">{error}</p>
                    </div>
                  </div>
                </div>
              )}
              
              <div ref={messagesEndRef} />
            </div>

            {/* Professional Input Area */}
            <div className="p-4 bg-white border-t border-gray-200">
              <div className="flex items-center gap-2 mb-3">
                <button
                  onClick={handleFileUpload}
                  className="p-2 text-gray-500 hover:text-primary-600 hover:bg-primary-50 rounded-lg transition-colors"
                  title="Attach file"
                >
                  <PaperClipIcon className="w-5 h-5" />
                </button>
                <button
                  onClick={handleVoiceToggle}
                  className={`p-2 rounded-lg transition-colors ${
                    isRecording 
                      ? 'text-red-600 bg-red-50 animate-pulse' 
                      : 'text-gray-500 hover:text-primary-600 hover:bg-primary-50'
                  }`}
                  title={isRecording ? 'Stop recording' : 'Voice input'}
                >
                  <MicrophoneIcon className="w-5 h-5" />
                </button>
                <div className="flex-1 relative">
                  <input
                    ref={inputRef}
                    type="text"
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    onKeyPress={handleKeyPress}
                    placeholder="Type your professional inquiry..."
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent pr-12"
                    disabled={isLoading}
                  />
                  <div className="absolute right-2 top-1/2 -translate-y-1/2 text-xs text-gray-400">
                    {inputValue.length}/1000
                  </div>
                </div>
                <button
                  onClick={handleSendMessage}
                  disabled={!inputValue.trim() || isLoading}
                  className="bg-primary-600 hover:bg-primary-700 disabled:bg-gray-300 text-white p-3 rounded-xl transition-all duration-200 disabled:cursor-not-allowed hover:scale-105 active:scale-95"
                >
                  <PaperAirplaneIcon className="w-5 h-5" />
                </button>
              </div>
              
              <div className="flex items-center justify-between text-xs text-gray-500">
                <div className="flex items-center gap-4">
                  <button
                    onClick={() => setShowLeadCapture(true)}
                    className="hover:text-primary-600 transition-colors font-medium"
                  >
                    Request Consultation
                  </button>
                  <button className="hover:text-primary-600 transition-colors">
                    Schedule Call
                  </button>
                </div>
                <div className="flex items-center gap-2">
                  <ClockIcon className="w-3 h-3" />
                  <span>Powered by CoEngineer AI</span>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
      
      <input
        ref={fileInputRef}
        type="file"
        className="hidden"
        accept=".pdf,.doc,.docx,.txt,.jpg,.png"
        onChange={(e) => {
          // Handle file upload
          console.log('File uploaded:', e.target.files);
        }}
      />
    </div>
  );
};

export default ProfessionalAIAgent;
