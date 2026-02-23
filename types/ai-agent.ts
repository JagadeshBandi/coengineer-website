export interface Message {
  id: string;
  content: string;
  role: 'user' | 'assistant';
  timestamp: Date;
  typing?: boolean;
  attachments?: Attachment[];
  sentiment?: 'positive' | 'neutral' | 'negative';
  priority?: 'low' | 'medium' | 'high';
}

export interface Attachment {
  id: string;
  type: 'file' | 'image' | 'document';
  name: string;
  url: string;
  size: number;
}

export interface ChatSession {
  id: string;
  messages: Message[];
  createdAt: Date;
  lastActivity: Date;
  userId?: string;
  userEmail?: string;
  userName?: string;
  leadScore?: number;
  tags?: string[];
}

export interface AIResponse {
  message: string;
  suggestions?: string[];
  actions?: Array<{
    label: string;
    action: string;
    href?: string;
    icon?: string;
  }>;
  confidence?: number;
  category?: 'general' | 'sales' | 'support' | 'technical' | 'pricing';
  followUpQuestions?: string[];
}

export interface ChatConfig {
  isOpen: boolean;
  isMinimized: boolean;
  soundEnabled: boolean;
  position: 'bottom-right' | 'bottom-left';
  theme: 'light' | 'dark' | 'auto';
  language: string;
  voiceEnabled: boolean;
}

export interface RateLimitInfo {
  remaining: number;
  resetTime: Date;
  limit: number;
}

export interface APIError {
  code: string;
  message: string;
  details?: any;
}

export interface UserAnalytics {
  sessionId: string;
  userId?: string;
  startTime: Date;
  endTime?: Date;
  messageCount: number;
  engagementScore: number;
  conversionEvents: string[];
  userAgent: string;
  ipLocation?: string;
  referrer?: string;
}

export interface LeadCapture {
  name: string;
  email: string;
  company?: string;
  phone?: string;
  projectDescription?: string;
  budget?: string;
  timeline?: string;
  consent: boolean;
}
