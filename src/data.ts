import { Property, Review, BlogPost } from './types';

export const SERVICES = [
  {
    id: 'buying-assistance',
    title: 'Property Buying Assistance',
    description: 'Expert guidance through finding, evaluating, and purchasing your ideal residential, commercial, or industrial space in Hisar.',
    icon: 'SearchCode'
  },
  {
    id: 'selling-services',
    title: 'Property Selling Services',
    description: 'Premium marketing, staging advice, and negotiation expertise to sell your properties in Haryana at top market value.',
    icon: 'BadgeCheck'
  },
  {
    id: 'res-management',
    title: 'Residential Property Management',
    description: 'Hassle-free oversight of villas, duplexes, and independent houses including rent collection, maintenance, and tenant screening.',
    icon: 'Home'
  },
  {
    id: 'comm-management',
    title: 'Commercial Property Management',
    description: 'Maximized returns on office complexes, retail showrooms, and shopping blocks via leasing, cleaning, and facilities care.',
    icon: 'Building2'
  },
  {
    id: 'ind-management',
    title: 'Industrial Property Management',
    description: 'Comprehensive administration and security coordination for industrial plots, warehouses, and storage sheds near Hisar Bypass.',
    icon: 'Warehouse'
  },
  {
    id: 'rental-management',
    title: 'Rental Property Management',
    description: 'End-to-end management from listing properties, handling agreement paperwork under Haryana tenancy rules, to exit inspections.',
    icon: 'KeyRound'
  },
  {
    id: 'investment-consulting',
    title: 'Property Investment Consulting',
    description: 'Data-driven insights on future development zones in Hisar, upcoming flyovers, highway corridors, and high ROI sectors.',
    icon: 'TrendingUp'
  },
  {
    id: 'property-inspections',
    title: 'Property Inspections',
    description: 'Rigorous structural, architectural, electrical, and cosmetic validation to ensure a clear, accident-free property purchase.',
    icon: 'ShieldCheck'
  },
  {
    id: 'hoa-management',
    title: 'Homeowner Association Management',
    description: 'Full administrative support for gated community associations in Hisar, handling compliance, bills, and harmony.',
    icon: 'Users2'
  },
  {
    id: 'apartment-condo-mgmt',
    title: 'Apartment & Condo Management',
    description: 'Specialized maintenance, common utility billing, and 24/7 supervisor services for modern multi-story flat developments.',
    icon: 'LayoutGrid'
  }
];

export const PROPERTIES: Property[] = [
  {
    id: 'prop-1',
    title: 'Ultra-Luxury 5 BHK Independent Villa',
    category: 'residential',
    price: 32000000,
    formattedPrice: '₹3.2 Crore',
    location: 'Sector 13, Hisar',
    bedrooms: 5,
    bathrooms: 5,
    area: '250 Sq. Yards',
    type: 'Luxury Villa',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80',
    isVerified: true,
    tag: 'Premium Listing',
    description: 'A designer double-story residential villa located in the posh Sector 13 locality of Hisar. Features premium Italian marble flooring, complete teak-wood woodwork, smart modern modular kitchen, and an expansive landscaped front lawn. Just 2 minutes away from local parks and markets.',
    features: ['Teak Wood Doors', 'Modular Kitchen', 'Front Garden', 'Italian Marble', '24/7 Security', '2 Car Parking']
  },
  {
    id: 'prop-2',
    title: 'Double-Sided Commercial Showroom in Main Market',
    category: 'commercial',
    price: 65000000,
    formattedPrice: '₹6.5 Crore',
    location: 'Sector 13 Shopping Complex, Hisar',
    area: '150 Sq. Yards',
    type: 'Commercial Showroom',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80',
    isVerified: true,
    tag: 'High ROI',
    description: 'High visibility double-sided commercial showroom with basement and triple-story construction. Perfect for premium retail brands, banks, jewelry stores, or franchise restaurants. Located in the absolute crown jewel commercial zone of Sector 13, Hisar with excellent footfall directory.',
    features: ['Vastu Compliant', 'Basement Parking', 'Glass Elevation', 'High Footfall Area', 'Dual Entrances', '100% Power Backup']
  },
  {
    id: 'prop-3',
    title: 'Modern 3 BHK Luxury Builder Floor',
    category: 'residential',
    price: 13500000,
    formattedPrice: '₹1.35 Crore',
    location: 'PLA Sector, Near Town Park, Hisar',
    bedrooms: 3,
    bathrooms: 3,
    area: '180 Sq. Yards',
    type: 'Builder Floor',
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80',
    isVerified: true,
    tag: 'Newly Built',
    description: 'Gorgeously constructed 3 BHK luxury builder floor apartment with private lift access. Generous balcony layouts overlook the beautiful greenery of Town Park nearby. Equipped with modular wardrobe units, false ceilings with LED lighting, and premium fixtures.',
    features: ['Private Lift', 'Vast Balcony', 'Imported Sanitaryware', 'False Ceilings', 'Walk-in Closets', 'Close to Town Park']
  },
  {
    id: 'prop-4',
    title: 'Industrial Plot on Delhi-Sirsa Bypass Road',
    category: 'industrial',
    price: 42000000,
    formattedPrice: '₹4.2 Crore',
    location: 'Industrial Area Phase II, Hisar',
    area: '1200 Sq. Yards',
    type: 'Industrial Plot',
    image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=800&q=80',
    isVerified: true,
    tag: 'Industrial Corridor',
    description: 'Prime wide-front industrial plot connected directly to the major national highway bypass. Ideal for setting up heavy warehousing, agro-processing units, manufacturing facilities, or heavy transport logistcs centers. Cleared of all municipal and environmental permits under Haryana single-window.',
    features: ['Wide Frontage Address', '3-Phase Power Capable', 'Heavy Transport Access', 'Clear Title', 'Haryana RERA Compliant']
  },
  {
    id: 'prop-5',
    title: 'Posh 4 BHK Independent Residential House',
    category: 'investment',
    price: 26000000,
    formattedPrice: '₹2.6 Crore',
    location: 'Sector 15, Hisar',
    bedrooms: 4,
    bathrooms: 4,
    area: '220 Sq. Yards',
    type: 'Independent House',
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80',
    isVerified: true,
    tag: 'Hot Investment',
    description: 'A beautifully constructed independent residential house in Hisar\'s popular Sector 15. Known for high rental yields and steady 12% year-on-year capital appreciation. Built with Vastu alignment and high grade seasoned timber carvings.',
    features: ['Vastu Aligned', 'Duplex Architecture', 'Servant Quarter', 'Borewell & Water Storage', 'Posh Locality']
  },
  {
    id: 'prop-6',
    title: 'Spacious 2 BHK Semi-Furnished Ground Floor apartment',
    category: 'rental',
    price: 18500, // Monthly rental in INR
    formattedPrice: '₹18,500/mo',
    location: 'Urban Estate, Hisar',
    bedrooms: 2,
    bathrooms: 2,
    area: '120 Sq. Yards',
    type: 'Rental Flat',
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80',
    isVerified: true,
    tag: 'Ready to Move',
    description: 'Extremely clean, newly painted 2 BHK semi-furnished ground floor flat available for rent in the green lanes of Urban Estate, Hisar. Perfect for working professionals, doctor families, or defense sector personnel. Gated security and zero water-logging issues.',
    features: ['Ground Floor Ease', 'Separate Electricity Meter', 'Gated Community', 'Car Parking Reserved', 'Pooja Room']
  },
  {
    id: 'prop-7',
    title: 'Commercial Office Space in Plaza Corridors',
    category: 'commercial',
    price: 8500000,
    formattedPrice: '₹85 Lakh',
    location: 'Red Square Market, Hisar',
    area: '900 Sq. Ft.',
    type: 'Office Space',
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80',
    isVerified: true,
    tag: 'High ROI Rental yielding',
    description: 'Fully furnished, modern plug-and-play commercial office space with air-conditioned cabins, manager desks, storage and high-speed network layout. Excellent for corporate agencies, lawyers, CA consultancies, or startup office bases near old court area.',
    features: ['Fully Furnished Layout', 'Reception Cabin Floor', 'Separate Washroom', 'Air Conditioned', 'Prime Center Market']
  },
  {
    id: 'prop-8',
    title: '3 BHK High-End Premium Penthouse Apartment',
    category: 'investment',
    price: 19500000,
    formattedPrice: '₹1.95 Crore',
    location: 'Delhi Bypass Heights, Hisar',
    bedrooms: 3,
    bathrooms: 3,
    area: '2400 Sq. Ft.',
    type: 'Penthouse Apartment',
    image: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=800&q=80',
    isVerified: true,
    tag: 'Luxury Skyline',
    description: 'Stunning premium skyway penthouse featuring high-ceiling configurations, private wrap-around terrace deck with dynamic panoramic views of Hisar skyline. High brand fittings, private lounge bar counter, and direct elevator connectivity to standard club facilities.',
    features: ['Wrap-around Terrace', 'Panoramic City Views', 'High-Ceiling Lounge', 'Double Car Garage', 'Clubhouse Membership Included']
  }
];

export const REVIEWS: Review[] = [
  {
    id: 'rev-1',
    name: 'Rajinder Kumar',
    rating: 5,
    text: 'Very nice adviser, best property dealer in Hisar. Honest dealing and detailed attention to document checking.',
    date: '3 weeks ago',
    avatar: 'RK'
  },
  {
    id: 'rev-2',
    name: 'Sandeep Sheoran',
    rating: 5,
    text: 'A place where you get fair property deals. Unlike other agents in Hisar, Lamba ji explains pros and cons clearly, keeping dealing transparent.',
    date: '1 month ago',
    avatar: 'SS'
  },
  {
    id: 'rev-3',
    name: 'Meena Sharma',
    rating: 5,
    text: 'Reliable and trustworthy person in property dealings. Bought a 3 BHK in Sector 13; the entire registration was smoothly managed by their team.',
    date: '2 months ago',
    avatar: 'MS'
  },
  {
    id: 'rev-4',
    name: 'Anil Jangra',
    rating: 5,
    text: 'Absolute professionals. They manage my rented commercial block with supreme care. Never have to worry about rent collections or repair works!',
    date: '3 months ago',
    avatar: 'AJ'
  }
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'blog-1',
    title: 'Why Hisar is Becoming the Next Real Estate Hotspot in Haryana',
    excerpt: 'Explore how rapid bypass connectivity, RERA regulations, and massive expansion in luxury sectors are shooting up ROI in Hisar real estate.',
    content: 'The property market in Hisar, Haryana has witnessed unprecedented growth in the last few years. Primarily known as an educational and industrial center, Hisar is now expanding outwards because of major infrastructural overhauls. Real-estate investments in Sector 13, PLA Sector, and along the national bypass are seeing massive appreciations. Investors from Delhi, Gurugram, and Chandigarh are targeting residential sectors and industrial layouts in Hisar because of high yields and reasonable rates compared to national capitals. With state-of-the-art flyovers, robust local security, and Haryana RERA assuring full protection, there has never been a safer time to invest in land holdings here.',
    category: 'Market Trends',
    date: 'June 10, 2026',
    readTime: '4 min read',
    image: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=800&q=80',
    tags: ['Hisar Real Estate', 'Property Investment', 'Haryana Growth']
  },
  {
    id: 'blog-2',
    title: '5 Crucial Document Checklists Before Buying Land in Haryana',
    excerpt: 'Avoid disputes! Make sure you audit the Jamabandi, Inteqal, RERA Registries, and Occupation Certificate correctly. Read our guide.',
    content: 'Buying a property can be an emotional yet massive financial decision. In Hisar, land transactions must be conducted with extreme vigilance. Key documents to verify include the "Jamabandi" (Record of Rights for lands), "Inteqal" (Mutation registers validating current ownership transfer), Haryana RERA details for high-rise buildings, and the complete title deed trail going back 30 years. Working with verified, local consulting partners like Lamba Properties helps you skip legal loopholes completely through transparent pre-screenings of every file before token money transitions.',
    category: 'Buying Guides',
    date: 'May 24, 2026',
    readTime: '6 min read',
    image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=800&q=80',
    tags: ['Legal Documentation', 'RERA Haryana', 'Land Registry']
  },
  {
    id: 'blog-3',
    title: 'Commercial vs. Residential Properties: Which yields better rental returns?',
    excerpt: 'A detailed breakdown of monthly lease gains, capital appreciations, and maintenance structures based on local Hisar Sector market data.',
    content: 'Determining where to invest depends heavily on your investment goals. In commercial districts like Red Square Market and Sector 13 Commercial Shopping Plaza in Hisar, rental yields usually hover around 6% to 9% annually, combined with corporate lease tenures of 3 to 10 years. On the other hand, residential builder floors in PLA or Sector 15 offer yields of 3.5% to 5% with standard 11-month tenant turnovers, but offer unmatched liquidity and lower ticket margins. Discover how you can co-invest in high yielding commercial complexes under property management programs.',
    category: 'Investment Advisory',
    date: 'April 15, 2026',
    readTime: '5 min read',
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80',
    tags: ['Rental Yield', 'Commercial Real Estate', 'Wealth Creation']
  }
];

export const LAND_INVESTMENTS = [
  {
    title: 'Haryana RERA Approved Group Housing Plots',
    description: 'Fully certified, clear zoning for multi-unit gated complexes near major educational institutes of Hisar. Features dedicated sewerage grids and direct wide asphalt access roads.',
    roi: '12% Projected Yield',
    risk: 'Low-Medium'
  },
  {
    title: 'Premium Sector-13 Shopping Complex Spaces',
    description: 'Pre-leased retail zones with premier high-converting showroom fronts. Assured passive income starting immediately upon registry. Backed by corporate brand lease guidelines.',
    roi: '8.5% Immediate Cashflow',
    risk: 'Very Low'
  },
  {
    title: 'Bypass Expressway Industrial Plots',
    description: 'Strategically located inside industrial blocks with dedicated direct connection clearances. Prime accessibility to Punjab, Delhi and Rajasthan roadways for heavy logistcs.',
    roi: '15% High Capital Appreciation',
    risk: 'Medium'
  },
  {
    title: 'Sector-15 Multi-Family Residential Builder Plots',
    description: 'Affordable entry plots ready for 4-story construction layouts. High localized demand guaranteed to drive immediate floor-wise selling or rental returns.',
    roi: '10.5% Stable Rental Yield',
    risk: 'Low'
  }
];
