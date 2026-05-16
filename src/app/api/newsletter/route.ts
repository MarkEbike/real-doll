import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  try {
    const { email } = await req.json();
    if (!email) {
      return NextResponse.json({ error: 'Email is required' }, { status: 400 });
    }

    const serviceKey = process.env.SUPABASE_SERVICE_KEY;
    if (!serviceKey) {
      console.log('Newsletter subscription:', email);
      return NextResponse.json({ success: true, message: 'Subscribed (dev mode)' });
    }

    const { createClient } = await import('@supabase/supabase-js');
    const supabase = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://eberhuaumjgmcdnvevaq.supabase.co',
      serviceKey
    );

    const { error } = await supabase.from('rd_newsletter_subscribers').upsert(
      { email, subscribed: true },
      { onConflict: 'email' }
    );

    if (error) throw error;
    return NextResponse.json({ success: true, message: 'Successfully subscribed' });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
