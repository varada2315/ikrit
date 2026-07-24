export const PRODUCT_CATEGORIES = [
  { 
    id: 'ms-channel', 
    name: 'MS TELESCOPIC CHANNEL', 
    subtitle: 'Heavy-duty black coated mild steel telescopic runner with integrated lock system and ball bearings.',
    image: '/images/ikrit_ms_channel_black.jpg',
    colSpan: 'md:col-span-6',
    height: 'h-[420px]'
  },
  { 
    id: '3d-hinge', 
    name: 'HYDRAULIC CLIPON 3D AUTO HINGES', 
    subtitle: 'High precision stainless steel hydraulic clip-on hinge stamped with official iKRiT logo in 0°, 8°, and 15° models.',
    image: '/images/ikrit_3d_hinge_stamped.jpg',
    colSpan: 'md:col-span-6',
    height: 'h-[420px]'
  }
];

export const OFFICIAL_PRODUCTS = {
  telescopicChannel: {
    id: 'ik-ms-channel',
    name: 'MS TELESCOPIC CHANNEL',
    category: 'ms-channel',
    material: 'MS (Mild Steel)',
    finish: 'Black Coated',
    weightSpec: '75 Gram per Inch',
    feature: 'Lock System',
    ratePerInch: 28,
    currency: '₹',
    sizes: [10, 12, 14, 16, 18, 20], // in inches
    formulaNote: 'MRP Formula: ₹28 × Length (inches) | Price is per pair',
    badges: [
      { label: '75 g', sub: 'PER INCH', icon: 'fitness_center' },
      { label: 'BLACK', sub: 'COATED', icon: 'shield' },
      { label: 'LOCK', sub: 'SYSTEM', icon: 'lock' },
      { label: 'STRONG &', sub: 'DURABLE', icon: 'layers' }
    ],
    image: '/images/ikrit_ms_channel_black.jpg',
    description: 'Black coated heavy mild steel telescopic channel with 75g per inch load strength and safety lock system. Available in lengths 10" to 20".'
  },
  hydraulicHinge: {
    id: 'ik-3d-hinge',
    name: 'HYDRAULIC CLIPON 3D AUTO HINGES',
    category: '3d-hinge',
    material: 'Stainless Steel',
    weightSpec: '240 gm / Set',
    setBreakdown: '2 PC Hinges + Screw + Cover',
    pricePerPc: 300,
    currency: '₹',
    models: [
      { degree: '0°', type: 'Full Overlay (Crank 0°)', mrp: 300 },
      { degree: '8°', type: 'Half Overlay (Crank 8°)', mrp: 300 },
      { degree: '15°', type: 'Inset Door (Crank 15°)', mrp: 300 }
    ],
    setIncludes: [
      { label: '2 PC HINGES', desc: 'Stamped with official iKRiT logo' },
      { label: 'SCREWS', desc: 'Mounting wood screws set' },
      { label: 'COVERS', desc: 'Stainless steel arm cover caps' }
    ],
    image: '/images/ikrit_3d_hinge_stamped.jpg',
    setImage: '/images/ikrit_hinge_set_contents.jpg',
    description: 'Precision hydraulic clip-on 3D auto hinges crafted in high grade stainless steel with 240g set weight and 3D eccentric adjustment.'
  }
};

export const FOOTNOTE_NOTES = [
  'All prices are MRP (Maximum Retail Price).',
  'GST as applicable.',
  'Prices are subject to change without prior notice.',
  'Bulk order pricing available. Please contact us.'
];
