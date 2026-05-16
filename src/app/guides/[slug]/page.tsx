import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { cinzel } from '@/lib/font';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

const guideContent: Record<string, { title: string; desc: string; sections: { heading: string; body: string }[] }> = {
  'first-doll-guide': {
    title: 'How to Choose Your First Companion Doll',
    desc: 'Everything you need to know before purchasing your first companion doll.',
    sections: [
      { heading: 'Set Your Budget', body: 'Companion dolls range from $800 for entry-level TPE models to $10,000+ for fully customized platinum silicone creations. Determine your budget before browsing — this narrows your options significantly. First-time buyers typically spend $1,500–$3,500 for a quality doll that balances realism with value.' },
      { heading: 'TPE vs Silicone', body: 'TPE is softer, lighter, and more affordable — ideal for first-time buyers. Silicone offers superior detail, durability, and hygiene — better for collectors and long-term investment. See our full TPE vs Silicone comparison guide for a detailed breakdown.' },
      { heading: 'Height & Weight', body: 'Dolls range from 148cm to 175cm. Consider storage space and your own physical comfort when handling. A 30kg doll may be manageable for most adults, but 40kg+ requires more effort. Lighter dolls (TPE, 25-30kg) are recommended for first-time owners.' },
      { heading: 'Customization Options', body: 'Most premium dolls offer customization: eye color, hair style/color, skin tone, makeup, and body features. Custom orders take 2-4 weeks longer but ensure your companion matches your preferences exactly.' },
      { heading: 'Storage & Maintenance', body: 'Plan for proper storage before ordering. Dolls should be stored lying down or hanging in a cool, dry place away from direct sunlight. Budget for cleaning supplies: antibacterial soap, renewing powder, and a storage case or stand.' },
    ],
  },
  'care-maintenance': {
    title: 'Doll Care & Maintenance Guide',
    desc: 'Keep your companion doll in pristine condition with proper care.',
    sections: [
      { heading: 'Daily Cleaning', body: 'After each use, clean your doll with mild antibacterial soap and warm water. Use a soft microfiber cloth — never abrasive sponges. For internal cleaning of TPE dolls, use a dedicated irrigation kit. Silicone dolls can be sterilized with boiling water (internal parts only).' },
      { heading: 'Drying', body: 'Pat dry with a soft, lint-free towel. Never rub aggressively — this can damage the material surface. Allow to air dry completely before storage. Moisture trapped in joints or crevices can lead to mold.' },
      { heading: 'Powdering', body: 'Apply renewing powder (cornstarch-based for TPE, specialized silicone powder for silicone dolls) after each cleaning to maintain the soft, lifelike skin texture. Powder prevents stickiness and protects the material.' },
      { heading: 'Storage', body: 'Store your doll lying flat on a soft surface, or hanging from the neck bolt in a closet. Keep away from direct sunlight, heat sources, and dark fabrics that may transfer dye. Use the included storage bag or a dedicated cabinet.' },
      { heading: 'Joint Care', body: 'Articulated skeletons have 32-44 joints. Move joints slowly and smoothly — never force a joint past its natural range. If a joint becomes loose, contact support for adjustment guidance. Do not attempt skeleton repairs yourself.' },
    ],
  },
  'sizing-guide': {
    title: 'Measuring for Lingerie & Clothing',
    desc: 'How to measure your doll for the perfect clothing and lingerie fit.',
    sections: [
      { heading: 'Bust Measurement', body: 'Measure around the fullest part of the bust while the doll is standing or lying flat. Most REAL-DOLL companions have bust sizes ranging from 32B to 36DD. Our lingerie uses stretch fabrics that accommodate a range.' },
      { heading: 'Waist Measurement', body: 'Measure at the narrowest point of the waist, typically just above the navel. Doll waists range from 22" to 26" (56-66cm). Our corsets and belts are adjustable within this range.' },
      { heading: 'Hip Measurement', body: 'Measure around the fullest part of the hips and buttocks. Most dolls measure 34" to 38" (86-97cm). Lingerie bottoms, garters, and hosiery are sized accordingly.' },
      { heading: 'Standard Size Chart', body: 'XS: Bust 30-32", Waist 22-24", Hips 32-34". S: Bust 32-34", Waist 24-26", Hips 34-36". M: Bust 34-36", Waist 26-28", Hips 36-38". L: Bust 36-38", Waist 28-30", Hips 38-40". Most dolls fit size S or M.' },
      { heading: 'Fabric Recommendations', body: 'Stretchy fabrics (lace, mesh, spandex blends) fit best and accommodate measurement variations. Avoid rough fabrics, zippers, or metal embellishments that could scratch the doll surface. Dark dyes in non-colorfast clothing can stain TPE dolls permanently.' },
    ],
  },
  'skeleton-guide': {
    title: 'Understanding Doll Skeletons',
    desc: 'Everything about the internal frameworks that bring companion dolls to life.',
    sections: [
      { heading: 'Types of Skeletons', body: 'Entry-level dolls use a simple steel frame with 12-18 joints for basic posing. Mid-range dolls feature an articulated steel skeleton with 28-32 joints. Premium dolls (like REAL-DOLL) use a stainless steel or titanium alloy skeleton with 36-44 joints for advanced posing.' },
      { heading: 'Joint Mechanisms', body: 'Ball-and-socket joints provide the most natural range of motion (hips, shoulders). Hinge joints handle bending (elbows, knees). Pivot joints enable rotation (neck, wrists). Our advanced skeletons use a combination optimized per body region.' },
      { heading: 'Posing Capabilities', body: 'Premium articulated skeletons allow: standing poses (with stand), seated poses, lying poses, arm/hand positioning, head tilting and rotation, and leg/hip adjustment. Always support the doll when changing poses to avoid joint stress.' },
      { heading: 'Skeleton Materials', body: 'Standard steel: durable but heavier (entry/mid-range). Stainless steel: corrosion-resistant, strong (premium). Titanium alloy: ultra-light, strongest, used in our Platinum line. Skeleton quality directly affects posing realism and longevity.' },
      { heading: 'What to Avoid', body: 'Never force a joint past its stop point. Do not leave dolls in extreme poses for extended periods — this can stress the skeleton. Avoid water immersion above the neck (skeleton entry point). Report any clicking, grinding, or loosening to support immediately.' },
    ],
  },
  'body-safe-guide': {
    title: 'Body-Safe Materials Guide',
    desc: 'Understanding body-safe materials in adult intimate products.',
    sections: [
      { heading: 'Medical-Grade Silicone', body: 'The gold standard. Platinum-cured silicone is hypoallergenic, non-porous, phthalate-free, and body-safe. It can be sterilized by boiling. All REAL-DOLL silicone products use medical-grade platinum silicone certified to ISO 10993 standards.' },
      { heading: 'Premium TPE', body: 'Thermoplastic elastomer is body-safe when manufactured without phthalates or harmful plasticizers. It is porous, so requires thorough cleaning. Our TPE is certified phthalate-free and passes all body-safety standards. Not suitable for boiling — clean with mild soap and water only.' },
      { heading: 'ABS Plastic', body: 'Used for rigid components in intimate toys. ABS is non-porous, body-safe, and easy to clean. It is phthalate-free and commonly used alongside silicone for hybrid devices.' },
      { heading: 'Materials to Avoid', body: 'Jelly/PVC: contains phthalates, porous, impossible to fully clean. TPR/TPR-silicone blends: unclear composition, may contain harmful additives. "Skin-safe rubber": vague term, usually not body-safe. Always verify material certifications before purchasing any intimate product.' },
      { heading: 'How to Verify', body: 'Look for: ISO 10993 certification (medical device biocompatibility), phthalate-free certification, and independent lab test results. REAL-DOLL provides material certificates for every product on request.' },
    ],
  },
  'discreet-shipping-guide': {
    title: 'Discreet Shipping: What to Expect',
    desc: 'Everything you need to know about our 100% discreet delivery process.',
    sections: [
      { heading: 'Packaging', body: 'Every order ships in a plain, unmarked brown box. No branding, no logos, no product names — nothing that indicates the contents. The exterior is completely anonymous. Internal packaging uses opaque wrapping to prevent any visibility during customs inspection.' },
      { heading: 'Shipping Labels', body: 'The return address uses a generic company name ("RD Holdings" or "RD Logistics") — never "REAL-DOLL" or any product-related name. The contents description on customs forms uses neutral terms like "silicone sculpture" or "fashion mannequin".' },
      { heading: 'Delivery Process', body: 'Carriers used: DHL Express, FedEx, UPS (international); USPS, FedEx Ground (domestic US). Signature required on delivery for orders over $500 — the carrier will not disclose contents. You can redirect to a pickup location through the carrier\'s app.' },
      { heading: 'Timeline', body: 'Processing: 1-3 business days for in-stock items. Made-to-order: 2-4 weeks production + shipping. North America: 3-5 days. Europe: 5-8 days. Asia-Pacific: 3-7 days. Middle East: 7-12 days. Tracking number provided within 24 hours of shipment.' },
      { heading: 'Billing Privacy', body: 'Credit card statements show "RD Holdings" — completely discreet. No product names, company names, or identifying information appears on any billing document. Cryptocurrency payments offer complete financial anonymity with no billing descriptor.' },
    ],
  },
};

export async function generateStaticParams() {
  return Object.keys(guideContent).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const guide = guideContent[slug];
  if (!guide) return { title: 'Guide Not Found' };
  return {
    title: `${guide.title} | REAL-DOLL`,
    description: guide.desc,
  };
}

export default async function GuidePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const guide = guideContent[slug];
  if (!guide) notFound();

  return (
    <div className="min-h-screen bg-black text-white">
      <Header />
      <main className="pt-32 min-h-screen">
        <div className="max-w-3xl mx-auto px-6 py-12">
          <Link href="/guides" className="text-[10px] tracking-[0.2em] text-zinc-500 hover:text-gold-light transition-colors uppercase mb-8 inline-block">
            ← Back to Guides
          </Link>
          <h1 className={`${cinzel.className} text-3xl md:text-5xl gold-text mb-4`}>{guide.title}</h1>
          <div className="luxury-divider w-24 mb-8" />
          <p className="text-sm text-zinc-400 mb-12">{guide.desc}</p>

          <div className="space-y-8">
            {guide.sections.map((s, i) => (
              <div key={i} className="glass p-6">
                <h2 className={`${cinzel.className} text-lg gold-text mb-3`}>{s.heading}</h2>
                <p className="text-sm text-zinc-400 leading-relaxed">{s.body}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link href="/guides" className={`${cinzel.className} inline-block px-8 py-3 text-xs tracking-[0.3em] uppercase border border-gold/40 text-gold-light hover:bg-gold/10 transition-all`}>
              View All Guides
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
