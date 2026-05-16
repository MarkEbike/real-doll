import { NextRequest, NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const category = searchParams.get('category')
  const slug = searchParams.get('slug')
  const limit = parseInt(searchParams.get('limit') || '50')
  const page = parseInt(searchParams.get('page') || '1')

  try {
    if (slug) {
      const { data, error } = await supabase.from('rd_products').select('*').eq('slug', slug).single()

      if (error) {
        return NextResponse.json({ success: false, error: error.message }, { status: 500 })
      }

      const [{ data: specs }, { data: tiers }, { data: galleries }] = await Promise.all([
        supabase.from('rd_product_specs').select('*').eq('product_slug', slug).order('sort_order'),
        supabase.from('rd_price_tiers').select('*').eq('product_slug', slug),
        supabase.from('rd_product_galleries').select('*').eq('product_slug', slug).order('sort_order'),
      ])

      return NextResponse.json({
        success: true,
        data: { ...data, specs, price_tiers: tiers, galleries },
      })
    }

    const from = (page - 1) * limit
    const to = from + limit - 1
    let query = supabase.from('rd_products').select('*').range(from, to).order('price', { ascending: true })
    if (category) query = query.eq('category', category)

    const { data, error } = await query

    if (error) {
      return NextResponse.json({ success: false, error: error.message }, { status: 500 })
    }

    return NextResponse.json({ success: true, data })
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 })
  }
}
