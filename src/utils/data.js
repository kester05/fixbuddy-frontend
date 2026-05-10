// src/utils/data.js  –  Mock data for all pages

export const CATEGORIES = [
  { id: 'home-cleaning', label: 'Home Clean', icon: '🏠', count: 8 },
  { id: 'ac-repair',     label: 'AC Repair',  icon: '❄️', count: 6 },
  { id: 'plumbing',      label: 'Plumbing',   icon: '🪛', count: 7 },
  { id: 'electrician',   label: 'Electrician',icon: '⚡', count: 5 },
  { id: 'salon',         label: 'Salon',       icon: '💇', count: 9 },
  { id: 'pet-care',      label: 'Pet Care',    icon: '🐕', count: 4 },
  { id: 'painting',      label: 'Painting',    icon: '🎨', count: 5 },
  { id: 'appliances',    label: 'Appliances',  icon: '🔧', count: 6 },
];

export const SERVICES = {
  'ac-repair': {
    categoryName: 'AC Repair & Services',
    tagline: 'Certified professionals · Same-day availability',
    stats: { rating: '4.8', jobs: '12,000+', response: '60 min' },
    items: [
      { id: 'ac-service',      name: 'AC Service & Gas Refill',        icon: '❄️', desc: 'Full service + refrigerant top-up for optimal cooling', price: 299,  originalPrice: 399, rating: 4.9, reviews: 3200, duration: '45 min', badge: 'popular' },
      { id: 'ac-install',      name: 'AC Installation',                 icon: '🔧', desc: 'Split AC installation with copper piping & bracket',     price: 999,  originalPrice: null, rating: 4.7, reviews: 1800, duration: '2–3 hrs', badge: null },
      { id: 'ac-deep-clean',   name: 'AC Deep Cleaning',                icon: '🧹', desc: 'Foam jet wash of filters, coil & drain tray',            price: 499,  originalPrice: 599, rating: 4.8, reviews: 920,  duration: '1 hr',   badge: 'new' },
      { id: 'ac-repair',       name: 'AC Repair & Diagnosis',           icon: '🛠️', desc: 'Fault diagnosis, PCB repair, compressor check',          price: 349,  originalPrice: null, rating: 4.6, reviews: 2100, duration: '1–2 hrs', badge: null },
      { id: 'ac-uninstall',    name: 'AC Uninstallation',               icon: '📦', desc: 'Safe removal & packing of split or window AC',           price: 399,  originalPrice: null, rating: 4.7, reviews: 740,  duration: '1 hr',   badge: null },
      { id: 'ac-amc',          name: 'Annual Maintenance Contract',     icon: '🌀', desc: '2 services + priority support for 12 months',           price: 799,  originalPrice: 999, rating: 4.9, reviews: 540,  duration: 'Recurring', badge: null },
    ],
  },
  'home-cleaning': {
    categoryName: 'Home Cleaning',
    tagline: 'Trained cleaners · Eco-friendly products',
    stats: { rating: '4.9', jobs: '25,000+', response: '30 min' },
    items: [
      { id: 'home-deep',    name: 'Home Deep Clean',         icon: '🏠', desc: 'Full home deep clean including kitchen & bathrooms', price: 399, originalPrice: 599, rating: 4.8, reviews: 2100, duration: '3–4 hrs', badge: 'popular' },
      { id: 'bathroom',     name: 'Bathroom Cleaning',       icon: '🚿', desc: 'Deep scrub of tiles, commode, basin & fixtures',      price: 199, originalPrice: null, rating: 4.7, reviews: 1400, duration: '1 hr',   badge: null },
      { id: 'kitchen',      name: 'Kitchen Deep Clean',      icon: '🍳', desc: 'Chimney, stove, counters, cabinets & appliances',     price: 299, originalPrice: 399, rating: 4.8, reviews: 980,  duration: '1.5 hrs', badge: null },
      { id: 'sofa',         name: 'Sofa & Carpet Cleaning',  icon: '🛋️', desc: 'Foam cleaning with odour removal treatment',          price: 349, originalPrice: null, rating: 4.6, reviews: 760,  duration: '2 hrs',   badge: 'new' },
    ],
  },
  'plumbing': {
    categoryName: 'Plumbing Services',
    tagline: 'Licensed plumbers · 30-day warranty',
    stats: { rating: '4.7', jobs: '8,000+', response: '45 min' },
    items: [
      { id: 'leak-fix',     name: 'Pipe Leak Repair',        icon: '🪛', desc: 'Fix leaking pipes, joints and connections',           price: 199, originalPrice: null, rating: 4.8, reviews: 1200, duration: '1 hr',   badge: 'popular' },
      { id: 'tap-install',  name: 'Tap / Faucet Install',    icon: '🚰', desc: 'Installation or replacement of taps & mixers',        price: 149, originalPrice: null, rating: 4.6, reviews: 890,  duration: '30 min',  badge: null },
      { id: 'drain-clean',  name: 'Drain Unclogging',        icon: '🌀', desc: 'Clear blocked drains and pipes with hydro jet',       price: 249, originalPrice: 349, rating: 4.7, reviews: 640,  duration: '1 hr',   badge: null },
      { id: 'wc-repair',    name: 'Toilet Repair',           icon: '🚽', desc: 'Fix flush, seat, cistern or full toilet replacement',  price: 299, originalPrice: null, rating: 4.5, reviews: 510,  duration: '1–2 hrs', badge: null },
    ],
  },
};

// Fill remaining categories with placeholder data
['electrician','salon','pet-care','painting','appliances'].forEach(id => {
  if (!SERVICES[id]) {
    SERVICES[id] = {
      categoryName: CATEGORIES.find(c => c.id === id)?.label + ' Services',
      tagline: 'Verified professionals · Quality guaranteed',
      stats: { rating: '4.7', jobs: '5,000+', response: '60 min' },
      items: [
        { id: `${id}-1`, name: 'Standard Service', icon: CATEGORIES.find(c => c.id === id)?.icon, desc: 'Professional service with quality guarantee', price: 299, originalPrice: 399, rating: 4.7, reviews: 800, duration: '1–2 hrs', badge: 'popular' },
        { id: `${id}-2`, name: 'Premium Service',  icon: CATEGORIES.find(c => c.id === id)?.icon, desc: 'Advanced service with extended warranty',      price: 599, originalPrice: null, rating: 4.8, reviews: 420, duration: '2–3 hrs', badge: null },
      ],
    };
  }
});

export const SERVICE_DETAILS = {
  'ac-service': {
    name: 'AC Service & Gas Refill',
    icon: '❄️',
    rating: 4.9,
    reviews: 3200,
    packages: [
      { id: 'split',   label: 'Split AC',   subLabel: '1 unit · 45 min', price: 299 },
      { id: 'window',  label: 'Window AC',  subLabel: '1 unit · 30 min', price: 449 },
      { id: 'cassette',label: 'Cassette AC',subLabel: '1 unit · 1 hr',   price: 799 },
    ],
    includes: [
      'Filter cleaning & sanitisation',
      'Gas level check & top-up (R32/R410)',
      'Coil & drain inspection',
      'Performance & cooling test',
      '30-day service warranty',
    ],
    reviews: [
      { name: 'Suresh K.',   initials: 'SK', rating: 5, time: '2 days ago',  text: 'Very professional. AC is cooling much better now. The technician explained everything clearly.' },
      { name: 'Ananya M.',   initials: 'AM', rating: 5, time: '1 week ago',  text: 'Came on time, finished quickly. Highly recommend FixBuddy for AC service!' },
      { name: 'Ramesh P.',   initials: 'RP', rating: 4, time: '2 weeks ago', text: 'Good service overall. Minor delay but the work quality was excellent.' },
    ],
  },
};

// Default detail for any service not in the map above
export const getServiceDetail = (serviceId, categoryId) => {
  if (SERVICE_DETAILS[serviceId]) return SERVICE_DETAILS[serviceId];
  const cat = SERVICES[categoryId];
  const svc = cat?.items.find(s => s.id === serviceId);
  if (!svc) return null;
  return {
    name: svc.name,
    icon: svc.icon,
    rating: svc.rating,
    reviews: svc.reviews,
    packages: [
      { id: 'basic',    label: 'Basic',    subLabel: '1 unit',   price: svc.price },
      { id: 'standard', label: 'Standard', subLabel: '2 units',  price: Math.round(svc.price * 1.8) },
      { id: 'premium',  label: 'Premium',  subLabel: '3+ units', price: Math.round(svc.price * 2.5) },
    ],
    includes: [
      'Professional assessment',
      'Quality materials used',
      'Cleanup after work',
      '30-day service warranty',
    ],
    reviewsList: [
      { name: 'Priya S.', initials: 'PS', rating: 5, time: '3 days ago',  text: 'Excellent service! Highly professional team.' },
      { name: 'Mohan R.', initials: 'MR', rating: 4, time: '1 week ago',  text: 'Good work, completed on time.' },
    ],
  };
};

export const POPULAR_SERVICES = [
  { id: 'ac-service',  categoryId: 'ac-repair',       name: 'AC Service & Gas Refill', icon: '❄️', rating: 4.9, reviews: '3.2k', price: 299 },
  { id: 'home-deep',   categoryId: 'home-cleaning',   name: 'Home Deep Clean',          icon: '🏠', rating: 4.8, reviews: '2.1k', price: 399 },
  { id: 'leak-fix',    categoryId: 'plumbing',        name: 'Pipe Leak Repair',         icon: '🪛', rating: 4.8, reviews: '1.2k', price: 199 },
  { id: 'ac-install',  categoryId: 'ac-repair',       name: 'AC Installation',          icon: '🔧', rating: 4.7, reviews: '1.8k', price: 999 },
];

export const PROMOS = [
  { tag: 'NEW USER', title: 'Flat 40% off', sub: 'On your first booking · Use FIRST40', code: 'FIRST40' },
  { tag: 'LIMITED',  title: '₹200 cashback', sub: 'On wallet top-up above ₹500',        code: 'WALLET200' },
  { tag: 'BUNDLE',   title: 'Deep Clean Pack', sub: 'Home + Sofa + Bathroom at 30% off', code: 'CLEANPACK' },
];

export const TRANSACTIONS = [
  { id: 1, type: 'credit', icon: '⬇️', name: 'Wallet top-up',      date: 'Mar 20 · UPI',         amount: 500 },
  { id: 2, type: 'debit',  icon: '⬆️', name: 'AC Service payment', date: 'Mar 18 · Wallet',       amount: -299 },
  { id: 3, type: 'credit', icon: '🎁', name: 'Referral cashback',   date: 'Mar 15 · Reward',       amount: 100 },
  { id: 4, type: 'debit',  icon: '⬆️', name: 'Home cleaning',       date: 'Mar 10 · Wallet',       amount: -399 },
  { id: 5, type: 'credit', icon: '⬇️', name: 'Wallet top-up',       date: 'Mar 8 · Net Banking',   amount: 1000 },
  { id: 6, type: 'debit',  icon: '⬆️', name: 'Plumbing Fix',        date: 'Mar 2 · Wallet',        amount: -199 },
];

export const BOOKINGS = [
  { id: 'ORD001', service: 'Home Deep Clean',       date: 'Tue, 25 Mar · 8:00 AM', status: 'confirmed',  price: 268, professional: 'Rajan Kumar' },
  { id: 'ORD002', service: 'AC Service & Gas Refill', date: 'Sat, 22 Mar · 10:00 AM', status: 'completed', price: 299, professional: 'Vikram S.' },
  { id: 'ORD003', service: 'Pipe Leak Repair',      date: 'Mon, 18 Mar · 2:00 PM',  status: 'completed',  price: 199, professional: 'Arjun R.' },
];

export const EMPLOYEE_STATS = {
  earnings: 8420,
  jobs: 34,
  rating: 4.9,
  acceptance: 94,
};

export const EMPLOYEE_JOBS = [
  { id: 'J001', service: 'AC Service',   customer: 'Anita S.', date: 'Mar 22', earned: 299, rating: 5, review: 'Very professional work!' },
  { id: 'J002', service: 'Plumbing Fix', customer: 'Mohan R.', date: 'Mar 20', earned: 199, rating: 4, review: 'Quick and efficient.' },
  { id: 'J003', service: 'AC Deep Clean',customer: 'Priya K.', date: 'Mar 18', earned: 449, rating: 5, review: 'Excellent service, will book again.' },
];

export const ADDRESSES = [
  { id: 'addr1', type: 'Home',  icon: '🏠', address: '42 LB Road, Anna Nagar, Chennai 600040' },
  { id: 'addr2', type: 'Work',  icon: '💼', address: '14 Nungambakkam High Rd, Chennai 600034' },
  { id: 'addr3', type: 'Other', icon: '📍', address: '88 T Nagar, Chennai 600017' },
];
