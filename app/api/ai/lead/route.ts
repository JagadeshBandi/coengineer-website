import { NextRequest, NextResponse } from 'next/server';
import { LeadCapture } from '@/types/ai-agent';

const leads: LeadCapture[] = [];

export async function POST(request: NextRequest) {
  try {
    const leadData: LeadCapture = await request.json();

    // Validate required fields
    if (!leadData.name || !leadData.email) {
      return NextResponse.json(
        { error: 'Name and email are required fields' },
        { status: 400 }
      );
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(leadData.email)) {
      return NextResponse.json(
        { error: 'Invalid email format' },
        { status: 400 }
      );
    }

    // Check for consent
    if (!leadData.consent) {
      return NextResponse.json(
        { error: 'Consent is required to proceed' },
        { status: 400 }
      );
    }

    // Create lead with timestamp
    const newLead: LeadCapture = {
      ...leadData,
      id: `lead_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
    };

    // Store lead (in production, this would go to a CRM/database)
    leads.push(newLead);

    // Log for demonstration (remove in production)
    console.log('New lead captured:', newLead);

    // Send notification (in production, this would email sales team)
    const notificationData = {
      lead: newLead,
      timestamp: new Date().toISOString(),
      source: 'AI Chat Agent',
      urgency: leadData.timeline === 'asap' ? 'high' : 'normal'
    };

    console.log('Sales notification:', notificationData);

    return NextResponse.json({
      success: true,
      message: 'Thank you for your inquiry. Our team will contact you within 24 hours.',
      leadId: newLead.id,
      nextSteps: [
        'Initial review by our technical team',
        'Consultation call scheduling',
        'Detailed proposal preparation'
      ]
    });

  } catch (error) {
    console.error('Lead capture error:', error);
    return NextResponse.json(
      { error: 'Failed to process your request. Please try again.' },
      { status: 500 }
    );
  }
}

export async function GET() {
  // For demonstration purposes only (remove in production)
  return NextResponse.json({
    leads: leads.map(lead => ({
      ...lead,
      email: lead.email.replace(/(.{2}).*(@.*)/, '$1***$2') // Mask emails for privacy
    })),
    total: leads.length
  });
}
