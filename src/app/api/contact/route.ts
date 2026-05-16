import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  try {
    const { name, email, subject, message } = await req.json();
    if (!email || !message) {
      return NextResponse.json({ error: 'Email and message are required' }, { status: 400 });
    }

    const serviceKey = process.env.SUPABASE_SERVICE_KEY;
    if (!serviceKey) {
      console.log('Contact form submission:', { name, email, subject, message });
      return NextResponse.json({ success: true, message: 'Message received (dev mode)' });
    }

    const { createClient } = await import('@supabase/supabase-js');
    const supabase = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://eberhuaumjgmcdnvevaq.supabase.co',
      serviceKey
    );

    const { error } = await supabase.from('rd_contacts').insert({
      name: name || '',
      email,
      subject: subject || 'General Inquiry',
      message,
    });

    if (error) throw error;
    return NextResponse.json({ success: true, message: 'Message sent successfully' });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
