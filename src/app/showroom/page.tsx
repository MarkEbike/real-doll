import ShowroomClient from './ShowroomClient';
import { getStaticCatalogProducts, mapProductRecord } from '@/lib/catalog';
import { supabase } from '@/lib/supabase';

export const dynamic = 'force-dynamic';

export default async function ShowroomPage() {
  let products = getStaticCatalogProducts();

  try {
    const { data, error } = await supabase
      .from('rd_products')
      .select('*')
      .order('price', { ascending: true });

    if (!error && data && data.length > 0) {
      products = data.map(mapProductRecord);
    }
  } catch (_) {
    // Fall back to static catalog while the live catalog is still being migrated.
  }

  return <ShowroomClient products={products} />;
}
