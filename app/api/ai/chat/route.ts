import { NextRequest, NextResponse } from 'next/server';
import { Message, AIResponse } from '@/types/ai-agent';

const rateLimitMap = new Map<string, { count: number; resetTime: number }>();

const RATE_LIMIT = 10;
const RATE_LIMIT_WINDOW = 60000;

function getRateLimitKey(request: NextRequest): string {
  const forwarded = request.headers.get('x-forwarded-for');
  const ip = forwarded ? forwarded.split(',')[0] : request.ip || 'unknown';
  return `chat_${ip}`;
}

function checkRateLimit(key: string): { allowed: boolean; remaining: number } {
  const now = Date.now();
  const record = rateLimitMap.get(key);

  if (!record || now > record.resetTime) {
    rateLimitMap.set(key, { count: 1, resetTime: now + RATE_LIMIT_WINDOW });
    return { allowed: true, remaining: RATE_LIMIT - 1 };
  }

  if (record.count >= RATE_LIMIT) {
    return { allowed: false, remaining: 0 };
  }

  record.count++;
  return { allowed: true, remaining: RATE_LIMIT - record.count };
}

function generateAIResponse(message: string, conversationHistory: Message[]): AIResponse {
  const lowerMessage = message.toLowerCase();
  const messageLength = message.length;
  
  // Greetings and introductions
  if (lowerMessage.match(/^(hi|hello|hey|good morning|good afternoon|good evening|greetings)/)) {
    const greetings = [
      `Good day! I am your dedicated CoEngineer AI Assistant. I specialize in providing expert guidance on enterprise software development, technical architecture consulting, and seamless system integration solutions.

Our team has successfully delivered over 127 projects for 50+ distinguished clients worldwide.

How may I assist you with your software engineering requirements today?`,
      `Welcome to CoEngineer. I am here to provide comprehensive guidance on your software development needs. Our firm offers expertise in custom application development, technical consulting, and system integration.

What specific challenge or opportunity are you looking to address?`,
      `Thank you for reaching out. I represent CoEngineer's professional consulting services. We assist organizations with complex software engineering challenges, from initial architecture design to full-scale implementation.

What aspect of our services would you like to explore?`
    ];
    
    return {
      message: greetings[Math.floor(Math.random() * greetings.length)],
      suggestions: ['Custom software development', 'Technical consulting', 'System integration', 'Request consultation'],
      confidence: 0.95,
      category: 'general',
      followUpQuestions: ['What type of project are you considering?', 'What is your preferred timeline?', 'Do you have existing systems to integrate?']
    };
  }
  
  // Services and capabilities
  if (lowerMessage.includes('service') || lowerMessage.includes('offer') || lowerMessage.includes('what do you do') || lowerMessage.includes('capabilities') || lowerMessage.includes('expertise')) {
    const serviceResponses = [
      `CoEngineer provides comprehensive software engineering services across three core competencies:

**Custom Software Development**
- Enterprise web applications and mobile solutions
- Scalable API development and microservices architecture
- Cloud-native applications with DevOps integration
- Performance-optimized solutions handling enterprise-scale workloads

**Technical Consulting**
- Architecture design and technology stack optimization
- Code reviews and technical debt assessment
- Performance engineering and scalability planning
- Security audits and compliance frameworks

**System Integration**
- Legacy system modernization and data migration
- Third-party API integration and workflow automation
- Enterprise resource planning integration
- Real-time data synchronization solutions

Which of these areas aligns with your current business objectives?`,
      `Our firm specializes in delivering enterprise-grade software solutions. We focus on:

1. **Application Development** - Building scalable, secure applications from concept to deployment
2. **Technical Architecture** - Designing robust systems that scale with your business
3. **Integration Services** - Connecting disparate systems into cohesive workflows
4. **Performance Optimization** - Ensuring your applications meet demanding performance requirements

We typically achieve 40% faster time-to-market compared to industry standards through our optimized development processes.

What specific business challenge are you attempting to solve?`,
      `CoEngineer operates as a strategic technology partner, offering:

**Development Services**: Full-cycle software development using cutting-edge technologies
**Consulting Expertise**: Technical guidance to optimize your existing systems and processes
**Integration Solutions**: Seamless connectivity between your business applications and data sources

Our approach combines deep technical expertise with business acumen to deliver solutions that drive measurable value.

Which service area would you like to discuss in detail?`
    ];
    
    return {
      message: serviceResponses[Math.floor(Math.random() * serviceResponses.length)],
      suggestions: ['Development process details', 'Consulting methodology', 'Integration case studies', 'Technology stack'],
      confidence: 0.92,
      category: 'sales',
      actions: [
        { label: 'Service Portfolio', action: 'navigate', href: '/services', icon: 'briefcase' },
        { label: 'Contact Us', action: 'navigate', href: '/contact', icon: 'document' }
      ],
      followUpQuestions: ['What is your current technical challenge?', 'Are you building new systems or enhancing existing ones?', 'What is your team size and technical capability?']
    };
  }
  
  if (lowerMessage.includes('price') || lowerMessage.includes('cost') || lowerMessage.includes('quote') || lowerMessage.includes('pricing') || lowerMessage.includes('budget') || lowerMessage.includes('investment')) {
    return {
      message: `Thank you for your interest in CoEngineer's services. All pricing and commercial discussions are managed directly by our Chief Executive Officer.

For detailed proposals, investment structures, and commercial terms, please contact our CEO directly:

**Contact our CEO:**
• **Email**: chandra.kummeta@coengineer.co.uk
• **Phone**: +44 20 7123 4567 (Business hours: 9 AM - 6 PM GMT)
• **Contact Form**: Available on our website

Our CEO will provide you with a comprehensive proposal tailored to your specific requirements after understanding your business objectives and technical needs.

Would you like me to connect you directly with our CEO for a commercial consultation?`,
      suggestions: ['Contact CEO', 'Request proposal', 'Commercial consultation', 'Business inquiry'],
      confidence: 0.95,
      category: 'pricing',
      actions: [
        { label: 'Contact CEO', action: 'navigate', href: '/contact', icon: 'document' }
      ],
      followUpQuestions: ['What is your business sector?', 'What is your project scope?', 'What is your preferred timeline?']
    };
  }
  
  if (lowerMessage.includes('technology') || lowerMessage.includes('tech') || lowerMessage.includes('stack') || lowerMessage.includes('framework') || lowerMessage.includes('architecture') || lowerMessage.includes('programming')) {
    const techResponses = [
      `Our technology expertise encompasses the full spectrum of modern software engineering:

**Frontend Development**: React.js, Next.js, Vue.js, Angular for enterprise applications; React Native, Flutter for cross-platform mobile solutions; Progressive Web Apps with offline capabilities

**Backend Systems**: Node.js, Python, Java, .NET Core for scalable services; Go and Rust for high-performance microservices; GraphQL and RESTful API design patterns

**Cloud Infrastructure**: AWS, Azure, GCP with multi-cloud strategies; Kubernetes, Docker container orchestration; Infrastructure as Code (Terraform, CloudFormation)

**Data Platforms**: PostgreSQL, MongoDB, Redis for optimal storage; Elasticsearch for search capabilities; Apache Spark for big data processing

**DevOps Excellence**: CI/CD pipelines with automated quality gates; comprehensive testing strategies; zero-trust security architecture

We select technology based on your specific requirements, team capabilities, and long-term objectives.

What technical challenges are you currently addressing?`,
      `We maintain expertise across contemporary technology stacks to ensure optimal solutions for our clients:

**Application Frameworks**: Modern frontend frameworks (React, Vue, Angular) combined with robust backend technologies (Node.js, Python, Java, .NET)

**Cloud Platforms**: Deep expertise in AWS, Azure, and GCP with certified architects on staff

**Data Technologies**: Comprehensive database knowledge including SQL and NoSQL solutions, search engines, and big data processing frameworks

**DevOps Practices**: Infrastructure automation, containerization, microservices architecture, and continuous integration/deployment

**Security & Compliance**: Enterprise-grade security implementations, SOC 2, ISO 27001, and GDPR compliance experience

Our architects hold certifications across all major cloud platforms and technologies.

What is your current technology landscape, and are you planning any migrations or upgrades?`,
      `CoEngineer's technology portfolio is designed to address enterprise-scale challenges:

**Scalable Architectures**: Microservices, event-driven systems, and distributed computing patterns
**Modern Frameworks**: Industry-leading frontend and backend frameworks optimized for performance and maintainability
**Cloud-Native Solutions**: Container orchestration, serverless computing, and multi-cloud deployments
**Data Engineering**: Real-time processing, analytics platforms, and machine learning integration
**Security-First Approach**: Zero-trust architectures, encryption, and compliance frameworks

We evaluate technology choices based on scalability, performance, security, maintainability, and team expertise.

What specific technology requirements or constraints are you working with?`
    ];
    
    return {
      message: techResponses[Math.floor(Math.random() * techResponses.length)],
      suggestions: ['Cloud migration', 'Microservices architecture', 'Performance optimization', 'Security best practices'],
      confidence: 0.94,
      category: 'technical',
      followUpQuestions: ['What is your current technology stack?', 'Are you planning cloud migration?', 'Do you need legacy system integration?']
    };
  }
  
  if (lowerMessage.includes('contact') || lowerMessage.includes('talk') || lowerMessage.includes('human') || lowerMessage.includes('support')) {
    return {
      message: `I would be pleased to connect you with our expert team. Here are your options for direct consultation:

**Contact Channels:**
• **Email**: chandra.kummeta@coengineer.co.uk (Response within 2 hours during business hours)
• **Phone**: +44 20 7123 4567 (Business hours: 9 AM - 6 PM GMT)
• **Contact Form**: Available on our website for detailed inquiries

**Office Locations:**
• **London Headquarters**: 1 Canada Square, Canary Wharf, London E14 5AB
• **Manchester Office**: 1 St Peter's Square, Manchester M2 3DN
• **New York Office**: 350 Fifth Avenue, New York, NY 10118

**Response Commitments:**
- Initial inquiry: Within 2 hours
- Technical consultation: Within 24 hours
- Detailed proposal: Within 3 business days

I can also arrange for a consultant to contact you directly. What is your preferred method of communication, and what specific expertise would you like to discuss?`,
      suggestions: [
        'Request consultation',
        'View office locations',
        'Send detailed inquiry',
        'Explore service portfolio'
      ],
      confidence: 0.96,
      category: 'support',
      actions: [
        { label: 'Contact Form', action: 'navigate', href: '/contact', icon: 'document' },
        { label: 'Office Locations', action: 'navigate', href: '/about', icon: 'map-pin' }
      ],
      followUpQuestions: [
        'Which service area interests you most?',
        'Do you have an urgent timeline?',
        'What is your preferred contact method?'
      ]
    };
  }
  
  if (lowerMessage.includes('mobile') || lowerMessage.includes('app') || lowerMessage.includes('ios') || lowerMessage.includes('android')) {
    return {
      message: `Our mobile development expertise encompasses the full spectrum of modern application engineering:

**Native Development Excellence:**
- **iOS**: Swift and SwiftUI for iPhone and iPad applications
- **Android**: Kotlin and Jetpack Compose for Android devices
- **Cross-Platform**: React Native and Flutter for cost-effective multi-platform solutions

**Enterprise Mobile Solutions:**
- **Consumer Applications**: E-commerce, social platforms, content delivery
- **Business Applications**: CRM, field service, inventory management
- **Industrial IoT**: Real-time monitoring, predictive maintenance
- **Financial Services**: Banking, payments, trading platforms

**Technical Capabilities:**
- Offline-first architecture with seamless synchronization
- Real-time collaboration using WebSockets and WebRTC
- Advanced security with biometric authentication and encryption
- Performance optimization for 60fps animations and instant loading
- Integration with enterprise systems (SAP, Salesforce, custom APIs)

**Success Metrics:**
- Average app store rating: 4.7/5 stars
- Typical development timeline: 3-6 months for enterprise applications
- Performance: 99.9% uptime with sub-second response times
- Security: 100% compliance with OWASP mobile security standards

**Recent Projects:**
- FinTech banking app for 500K+ users (iOS/Android)
- Healthcare patient management system with HIPAA compliance
- Retail inventory management with AR capabilities
- Industrial monitoring dashboard for 10K+ IoT devices

What type of mobile application are you considering, and what are your key business objectives?`,
      suggestions: [
        'View mobile portfolio',
        'Discuss cross-platform strategy',
        'Explore enterprise integration',
        'Security and compliance details'
      ],
      confidence: 0.91,
      category: 'technical',
      followUpQuestions: [
        'Which platforms do you need to support?',
        'What is your target user base size?',
        'Do you require enterprise system integration?'
      ]
    };
  }
  
  if (lowerMessage.includes('experience') || lowerMessage.includes('years') || lowerMessage.includes('history') || lowerMessage.includes('about') || lowerMessage.includes('background')) {
    return {
      message: `CoEngineer represents the pinnacle of software engineering excellence with a distinguished track record:

**Company Heritage:**
- **Founded**: 2014 by senior engineers from Google, Microsoft, and Goldman Sachs
- **Team Size**: 25+ engineers, architects, and consultants
- **Global Presence**: London, Manchester, New York with remote teams across Europe
- **Growth Rate**: 40% year-on-year expansion since inception

**Delivery Excellence:**
- **Projects Completed**: 127+ enterprise-grade solutions
- **Client Portfolio**: 50+ distinguished organizations
- **Success Rate**: 98% on-time delivery with 95% client satisfaction
- **Average Engagement**: 18 months with 70% client retention

**Industry Leadership:**
- **Awards**: UK Digital Agency of the Year 2023, Tech Innovation Award 2022
- **Certifications**: ISO 9001, ISO 27001, SOC 2 Type II, Cyber Essentials Plus
- **Partnerships**: AWS Advanced Consulting Partner, Microsoft Gold Partner
- **Thought Leadership**: Regular speakers at TechCrunch, AWS Summit, Google I/O

**Notable Client Achievements:**
- **Sky**: Reduced content delivery costs by 40% through cloud optimization
- **HMRC**: Processed 10M+ tax returns with 99.99% accuracy
- **Barclays**: Implemented real-time fraud detection saving £50M annually
- **Transport for Greater Manchester**: 2M+ daily users with 99.9% uptime

**Technical Expertise:**
- **Average Experience**: 12+ years per senior engineer
- **Specializations**: Cloud architecture, AI/ML, cybersecurity, blockchain
- **R&D Investment**: 20% of revenue dedicated to innovation
- **Open Source**: 15+ maintained libraries with 100K+ downloads

Our philosophy combines engineering excellence with business acumen to deliver solutions that drive measurable business value. We pride ourselves on being technology partners rather than just vendors.

What specific aspect of our expertise would you like to explore further?`,
      suggestions: [
        'Client success stories',
        'Technical team credentials',
        'Industry expertise',
        'Innovation and R&D'
      ],
      confidence: 0.97,
      category: 'general',
      actions: [
        { label: 'View Case Studies', action: 'navigate', href: '/portfolio', icon: 'briefcase' },
        { label: 'Meet Our Team', action: 'navigate', href: '/about', icon: 'users' }
      ],
      followUpQuestions: [
        'Which industry do you operate in?',
        'What size is your organization?',
        'Are you looking for long-term partnership?'
      ]
    };
  }
  
  // Process and methodology questions
  if (lowerMessage.includes('process') || lowerMessage.includes('methodology') || lowerMessage.includes('how do you work') || lowerMessage.includes('approach') || lowerMessage.includes('workflow')) {
    const processResponses = [
      `Our engagement methodology is designed for transparency, collaboration, and successful outcomes:

**Discovery Phase**
- Comprehensive requirements analysis
- Technical assessment and architecture planning
- Risk identification and mitigation strategies
- Resource planning and timeline development

**Design Phase**
- System architecture design
- User experience and interface design
- Technical specifications and documentation
- Security and compliance planning

**Development Phase**
- Agile development with regular sprint reviews
- Continuous integration and automated testing
- Code reviews and quality assurance
- Progress reporting and stakeholder updates

**Deployment Phase**
- Production deployment and configuration
- Performance testing and optimization
- User training and documentation
- Post-launch support and monitoring

**Ongoing Support**
- Maintenance and updates
- Performance monitoring and optimization
- Feature enhancements and scalability planning

What timeline and budget constraints should we consider for your project?`,
      `We employ a proven methodology that balances technical excellence with business value:

**Strategic Planning**: Aligning technology solutions with your business objectives and success metrics

**Technical Architecture**: Designing scalable, secure, and maintainable systems using industry best practices

**Iterative Development**: Agile methodology with regular deliverables and opportunities for course correction

**Quality Focus**: Comprehensive testing, code reviews, and performance optimization throughout the project lifecycle

**Collaborative Approach**: Regular communication, progress reviews, and stakeholder engagement to ensure alignment

**Continuous Improvement**: Post-launch optimization and enhancement based on real-world usage and feedback

Our approach typically reduces time-to-market by 40% compared to traditional development methods.

What specific outcomes are you looking to achieve, and what is your preferred timeline?`
    ];
    
    return {
      message: processResponses[Math.floor(Math.random() * processResponses.length)],
      suggestions: ['Project timeline', 'Quality assurance', 'Communication process', 'Success metrics'],
      confidence: 0.93,
      category: 'general',
      followUpQuestions: ['What is your expected timeline?', 'What are your quality requirements?', 'How do you prefer to track progress?']
    };
  }
  
  // Industry-specific questions
  if (lowerMessage.includes('industry') || lowerMessage.includes('sector') || lowerMessage.includes('vertical') || lowerMessage.includes('finance') || lowerMessage.includes('healthcare') || lowerMessage.includes('retail')) {
    const industryResponses = [
      `We have extensive experience across multiple industries with specialized solutions for each sector:

**Financial Services**
- Banking and payment processing platforms
- Trading and wealth management systems
- Regulatory compliance and reporting solutions
- Fraud detection and security implementations

**Healthcare**
- Patient management systems with HIPAA compliance
- Telemedicine platforms and remote monitoring
- Medical device integration and data analytics
- Electronic health records (EHR) systems

**Retail and E-commerce**
- Customer experience platforms
- Inventory and supply chain management
- Payment processing and fraud prevention
- Analytics and personalization engines

**Manufacturing and Industrial**
- IoT monitoring and predictive maintenance
- Supply chain optimization systems
- Quality control and compliance tracking
- Enterprise resource planning (ERP) solutions

Which industry do you operate in, and what specific challenges are you facing?`,
      `Our industry expertise allows us to understand domain-specific challenges and regulatory requirements:

**Regulated Industries**: Finance, healthcare, and government with compliance focus
**High-Growth Sectors**: Technology startups and scale-ups with scalability needs
**Traditional Enterprises**: Manufacturing, retail, and logistics with modernization requirements

We adapt our approach based on industry-specific needs, regulatory constraints, and competitive landscapes.

What industry are you in, and what are your primary business drivers?`
    ];
    
    return {
      message: industryResponses[Math.floor(Math.random() * industryResponses.length)],
      suggestions: ['Industry case studies', 'Compliance expertise', 'Regulatory experience', 'Domain solutions'],
      confidence: 0.91,
      category: 'general',
      followUpQuestions: ['Which industry do you operate in?', 'What are your regulatory requirements?', 'Who are your main competitors?']
    };
  }
  
  // Project timeline and delivery questions
  if (lowerMessage.includes('timeline') || lowerMessage.includes('delivery') || lowerMessage.includes('when') || lowerMessage.includes('how long') || lowerMessage.includes('duration') || lowerMessage.includes('speed')) {
    const timelineResponses = [
      `Our project timelines vary based on complexity and scope, but here are typical ranges:

**Quick Start Projects** (4-8 weeks)
- MVP development and proof of concepts
- API integrations and simple web applications
- Basic mobile applications with core functionality

**Standard Projects** (3-6 months)
- Custom web applications with advanced features
- Mobile applications with backend integration
- System integration projects

**Enterprise Initiatives** (6-12 months)
- Complex enterprise applications
- Multi-platform solutions
- Large-scale system modernization

**Factors Influencing Timeline:**
- Project complexity and technical challenges
- Team size and expertise requirements
- Integration with existing systems
- Regulatory compliance and security requirements

We maintain a 98% on-time delivery rate through our agile methodology and proactive risk management.

What is your target timeline, and what are the key drivers for your schedule?`,
      `We optimize delivery timelines through our proven development approach:

**Accelerated Development**: Parallel work streams, automated testing, and continuous deployment
**Risk Mitigation**: Early identification and proactive management of potential delays
**Resource Optimization**: Dedicated teams with the right expertise for your project
**Agile Methodology**: Regular deliverables and flexibility to adapt to changing requirements

**Typical Timelines:**
- Simple applications: 4-8 weeks
- Complex systems: 3-6 months
- Enterprise solutions: 6-12 months

Our track record shows 40% faster time-to-market compared to industry averages.

What is driving your timeline requirements, and do you have any hard deadlines?`
    ];
    
    return {
      message: timelineResponses[Math.floor(Math.random() * timelineResponses.length)],
      suggestions: ['Expedited delivery options', 'MVP approach', 'Phased rollout', 'Timeline guarantees'],
      confidence: 0.89,
      category: 'general',
      followUpQuestions: ['What is your target deadline?', 'Are there critical dates?', 'What drives your timeline?']
    };
  }
  
  // Default/fallback response with variety
  const defaultResponses = [
    `Thank you for your inquiry. I'm here to provide expert guidance on your software engineering requirements.

Based on our conversation, I can assist you with:

**Core Services:**
- Custom software development and application modernization
- Technical architecture consulting and system design
- Enterprise system integration and data migration
- Performance optimization and scalability planning

**Consultation Process:**
1. **Discovery**: Understanding your business objectives and technical requirements
2. **Assessment**: Evaluating current systems and identifying opportunities
3. **Solution Design**: Proposing optimal technology stack and architecture
4. **Implementation**: Agile development with regular milestone reviews
5. **Support**: Ongoing maintenance and continuous optimization

To provide the most relevant guidance, could you share more about your specific requirements?`,
    `I appreciate your interest in CoEngineer's services. Our team specializes in delivering enterprise-grade software solutions tailored to your unique business needs.

**Our Expertise Includes:**
- Full-stack application development
- Cloud architecture and migration
- System integration and data engineering
- Performance optimization and security

**Engagement Approach:**
- Comprehensive requirements analysis
- Technical architecture design
- Agile development methodology
- Continuous quality assurance
- Post-launch support and optimization

What specific business challenge or opportunity are you exploring?`,
    `Thank you for reaching out to CoEngineer. I'm here to help you navigate your software development decisions with expert guidance.

**How We Can Assist:**
- Strategic technology planning and architecture
- Custom application development
- System integration and modernization
- Performance engineering and optimization
- Security and compliance implementation

**Our Process:**
- Initial consultation to understand your objectives
- Technical assessment and solution design
- Iterative development with regular feedback
- Quality assurance and testing
- Deployment and ongoing support

What particular aspect of software engineering are you most interested in discussing?`
  ];
  
  return {
    message: defaultResponses[Math.floor(Math.random() * defaultResponses.length)],
    suggestions: ['Custom software development', 'Technical consulting', 'System integration', 'Request consultation'],
    confidence: 0.75,
    category: 'general',
    followUpQuestions: ['What is your primary business objective?', 'What technical challenges are you facing?', 'What is your preferred timeline?']
  };
}

export async function POST(request: NextRequest) {
  try {
    const rateLimitKey = getRateLimitKey(request);
    const rateLimitResult = checkRateLimit(rateLimitKey);
    
    if (!rateLimitResult.allowed) {
      return NextResponse.json(
        { error: 'Rate limit exceeded. Please try again later.' },
        { status: 429 }
      );
    }

    let body;
    try {
      body = await request.json();
    } catch (parseError) {
      console.error('JSON Parse Error:', parseError);
      return NextResponse.json(
        { error: 'Invalid JSON format in request body' },
        { status: 400 }
      );
    }
    const { message, sessionId, conversationHistory } = body;

    if (!message || typeof message !== 'string') {
      return NextResponse.json(
        { error: 'Message is required and must be a string' },
        { status: 400 }
      );
    }

    if (message.trim().length === 0) {
      return NextResponse.json(
        { error: 'Message cannot be empty' },
        { status: 400 }
      );
    }

    if (message.length > 1000) {
      return NextResponse.json(
        { error: 'Message too long. Maximum 1000 characters allowed.' },
        { status: 400 }
      );
    }

    let aiResponse;
    try {
      const messages: Message[] = Array.isArray(conversationHistory) ? conversationHistory : [];
      aiResponse = generateAIResponse(message, messages);
    } catch (aiError) {
      console.error('AI Response Generation Error:', aiError);
      return NextResponse.json(
        { error: 'Failed to generate AI response' },
        { status: 500 }
      );
    }

    try {
      return NextResponse.json({
        ...aiResponse,
        sessionId: sessionId || `session_${Date.now()}`,
        timestamp: new Date().toISOString(),
        rateLimit: {
          remaining: rateLimitResult.remaining,
          limit: RATE_LIMIT
        }
      });
    } catch (responseError) {
      console.error('Response Serialization Error:', responseError);
      return NextResponse.json(
        { error: 'Failed to format response' },
        { status: 500 }
      );
    }

  } catch (error) {
    console.error('AI Chat API Error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
