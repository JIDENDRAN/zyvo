import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DB_PATH = path.join(__dirname, 'db.json');

const SEED_DATA = {
  brand: {
    name: 'ZYVO',
    tagline: 'Where Elegance Meets Tradition.',
    heroHeadline: 'Elegance in Every Detail',
    heroSubheadline: 'Tradition in Every Touch.',
    story: [
      'At ZYVO, we believe every piece of jewellery tells a story — a story of grace, beauty, and timeless tradition.',
      'Inspired by the richness of tradition and the charm of modern elegance, we bring you thoughtfully curated jewellery that makes every moment feel special.',
      'More than just jewellery, it’s an expression of who you are.'
    ],
    palette: {
      dustyPurple: '#6B587C',
      charcoal: '#2C2830',
      gold: '#F3BF4C'
    },
    divisions: [
      {
        id: 'adorn',
        name: 'Adorn',
        status: 'open',
        subtitle: 'Thoughtfully curated traditional & bridal jewellery',
        categories: [
          { id: 'neckpiece', name: 'Neckpiece', description: 'Regal chokers and collar necklaces crafted with kundan, polki & pearls.' },
          { id: 'haaram', name: 'Haaram', description: 'Heirloom-inspired temple & long haarams rich with heritage motifs.' },
          { id: 'bangles', name: 'Bangles', description: 'Hand-finished jadau kadas and stacked bridal bangles.' },
          { id: 'earrings', name: 'Earrings', description: 'Sculpted jhumkas, chandbalis, and bridal ear drops.' },
          { id: 'bridal-rental-sets', name: 'Bridal Rental Sets', description: 'Complete royal bridal suites available for your wedding dates.' },
          { id: 'my-bridal-set', name: 'My Bridal Set', description: 'Curate your own bespoke bridal ensemble with 10% set privilege.' }
        ]
      },
      {
        id: 'attire',
        name: 'Attire',
        status: 'coming_soon',
        badge: 'Not Opened Yet',
        subtitle: 'Heritage weaves, bridal lehengas & silk ensembles — arriving soon.'
      }
    ]
  },
  products: [
    {
      id: 'np-01',
      name: 'Rajwada Ruby Kundan Choker',
      category: 'neckpiece',
      division: 'adorn',
      price: 18500,
      rentalPricePerDay: 2400,
      isRentable: true,
      material: '22K Gold-Plated Brass, Kemp Rubies & Freshwater Pearls',
      finish: 'Antique Matte Gold',
      weight: '115g',
      description: 'A sculpted royal collar choker set with hand-cut kemp rubies, luminous pearls, and intricate meenakari backing for effortless bridal comfort.',
      image: '/images/neckpiece.jpg',
      featured: true,
      inStock: true,
      tags: ['Bridal', 'Kundan', 'Signature']
    },
    {
      id: 'np-02',
      name: 'Noor Pearl Polki Neckpiece',
      category: 'neckpiece',
      division: 'adorn',
      price: 14900,
      rentalPricePerDay: 1900,
      isRentable: true,
      material: 'Uncut Polki Glass, Gold Foil & Pearl Drops',
      finish: 'Warm Heritage Gold',
      weight: '88g',
      description: 'Delicate floral polki medallions linked with multi-strand ivory pearls, ideal for receptions and sangeet evenings.',
      image: '/images/neckpiece.jpg',
      featured: false,
      inStock: true,
      tags: ['Reception', 'Polki', 'Pearl']
    },
    {
      id: 'np-03',
      name: 'Aadhya Temple Collar Neckpiece',
      category: 'neckpiece',
      division: 'adorn',
      price: 16200,
      rentalPricePerDay: 2100,
      isRentable: true,
      material: 'Temple Silver-Alloy with 24K Gold Micron Plating',
      finish: 'Temple Antique',
      weight: '96g',
      description: 'Inspired by classical South Indian architecture with peacock motifs and crimson cabochon accents.',
      image: '/images/hero-jewellery.jpg',
      featured: true,
      inStock: true,
      tags: ['Temple', 'Muhurtham', 'Classic']
    },
    {
      id: 'hr-01',
      name: 'Mahalakshmi Heritage Long Haaram',
      category: 'haaram',
      division: 'adorn',
      price: 26500,
      rentalPricePerDay: 3500,
      isRentable: true,
      material: '24K Micron Gold-Plated Heritage Alloy & Kemp Stones',
      finish: 'Deep Temple Gold',
      weight: '165g',
      description: 'A breathtaking long haaram featuring sacred Lakshmi medallions, ruby-red kemp petals, and cascading golden ghungroo drops.',
      image: '/images/haaram.jpg',
      featured: true,
      inStock: true,
      tags: ['Temple', 'Bridal', 'Heirloom']
    },
    {
      id: 'hr-02',
      name: 'Veda Kasu Mala Haaram',
      category: 'haaram',
      division: 'adorn',
      price: 22400,
      rentalPricePerDay: 2900,
      isRentable: true,
      material: 'Gold-Plated Coin Links & South Sea Shell Pearls',
      finish: 'Satin Gold',
      weight: '140g',
      description: 'Overlapping heritage coin links culminating in a grand lotus pendant — timeless grace for every traditional ceremony.',
      image: '/images/haaram.jpg',
      featured: false,
      inStock: true,
      tags: ['Kasu Mala', 'Traditional', 'Gold']
    },
    {
      id: 'hr-03',
      name: 'Zoya Emerald-Ruby Rani Haar',
      category: 'haaram',
      division: 'adorn',
      price: 29800,
      rentalPricePerDay: 3800,
      isRentable: true,
      material: 'Jadau Kundan, Pearl Strands & Gem-Tone Stones',
      finish: 'Royal Antique Gold',
      weight: '172g',
      description: 'Three-layered pearl rani haar anchored by an heirloom jadau centerpiece that pairs effortlessly with chokers.',
      image: '/images/bridal-rental.jpg',
      featured: false,
      inStock: true,
      tags: ['Rani Haar', 'Jadau', 'Royal']
    },
    {
      id: 'bg-01',
      name: 'Padmini Jadau Polki Kadas (Pair)',
      category: 'bangles',
      division: 'adorn',
      price: 11800,
      rentalPricePerDay: 1500,
      isRentable: true,
      material: '22K Gold-Plated Brass, Uncut Polki & Meenakari',
      finish: 'Antique Gold',
      weight: '92g',
      description: 'Hand-set polki kadas with concealed screw clasps and delicate floral enamel work on the inner rim.',
      image: '/images/bangles.jpg',
      featured: true,
      inStock: true,
      tags: ['Jadau', 'Kadas', 'Pair']
    },
    {
      id: 'bg-02',
      name: 'Kaveri Kemp Bridal Bangle Stack (Set of 6)',
      category: 'bangles',
      division: 'adorn',
      price: 9600,
      rentalPricePerDay: 1200,
      isRentable: true,
      material: 'Temple Gold-Plated Copper & Ruby Kemp',
      finish: 'Temple Matte',
      weight: '110g',
      description: 'A harmonious six-bangle bridal stack combining bold statement kadas with slender pearl-beaded patlas.',
      image: '/images/bangles.jpg',
      featured: false,
      inStock: true,
      tags: ['Stack', 'Kemp', 'Bridal']
    },
    {
      id: 'er-01',
      name: 'Meenakshi Royal Dome Jhumkas',
      category: 'earrings',
      division: 'adorn',
      price: 6800,
      rentalPricePerDay: 900,
      isRentable: true,
      material: 'Gold-Plated Alloy, Kemp Stones & Pearl Clusters',
      finish: 'Antique Matte Gold',
      weight: '42g',
      description: 'Iconic bell-shaped temple jhumkas crowned with floral studs and rhythmic pearl fringes.',
      image: '/images/earrings.jpg',
      featured: true,
      inStock: true,
      tags: ['Jhumka', 'Bestseller', 'Bridal']
    },
    {
      id: 'er-02',
      name: 'Chandni Crescent Pearl Chandbalis',
      category: 'earrings',
      division: 'adorn',
      price: 7400,
      rentalPricePerDay: 1000,
      isRentable: true,
      material: 'Kundan Polki & Hand-Strung Seed Pearls',
      finish: 'Warm Gold',
      weight: '38g',
      description: 'Luminous crescent-moon chandbalis that frame the face with gentle movement and soft pearl shimmer.',
      image: '/images/earrings.jpg',
      featured: false,
      inStock: true,
      tags: ['Chandbali', 'Sangeet', 'Pearl']
    },
    {
      id: 'br-01',
      name: 'The Maharani Complete Bridal Suite',
      category: 'bridal-rental-sets',
      division: 'adorn',
      price: 54000,
      rentalPricePerDay: 6500,
      isRentable: true,
      material: 'Full 6-Piece Suite: Choker, Long Haaram, Jhumkas, Maang Tikka, Bajuband & Bangles',
      finish: 'Royal Temple & Kundan Gold',
      weight: '480g (Full Suite)',
      description: 'Our signature complete bridal rental suite — thoughtfully matched from head-piece to bangles for a cohesive, regal wedding look.',
      image: '/images/bridal-rental.jpg',
      featured: true,
      inStock: true,
      tags: ['Full Suite', 'Rental Favorite', '6-Piece']
    },
    {
      id: 'br-02',
      name: 'Nizam Velvet & Polki Bridal Ensemble',
      category: 'bridal-rental-sets',
      division: 'adorn',
      price: 48500,
      rentalPricePerDay: 5800,
      isRentable: true,
      material: 'Full 5-Piece Suite: Polki Collar, Rani Haar, Chandbalis, Passa & Kadas',
      finish: 'Heritage Polki Gold',
      weight: '420g (Full Suite)',
      description: 'Regal Nizam-inspired polki and pearl bridal set curated for grand receptions and nikah ceremonies.',
      image: '/images/hero-jewellery.jpg',
      featured: true,
      inStock: true,
      tags: ['Polki Suite', 'Reception', '5-Piece']
    },
    {
      id: 'br-03',
      name: 'Dakshin Muhurtham Temple Rental Set',
      category: 'bridal-rental-sets',
      division: 'adorn',
      price: 44000,
      rentalPricePerDay: 5200,
      isRentable: true,
      material: 'Full 6-Piece Suite: Temple Choker, Lakshmi Haaram, Jhumkas, Oddiyanam, Netti Chutti & Bangles',
      finish: 'Deep Temple Gold',
      weight: '460g (Full Suite)',
      description: 'Authentic South Indian muhurtham bridal suite including waist belt (oddiyanam) and forehead ornament.',
      image: '/images/haaram.jpg',
      featured: false,
      inStock: true,
      tags: ['Muhurtham', 'South Indian', '6-Piece']
    }
  ],
  customSets: [],
  bookings: [],
  waitlist: [],
  inquiries: [],
  orders: []
};

function ensureDb() {
  if (!fs.existsSync(DB_PATH)) {
    fs.writeFileSync(DB_PATH, JSON.stringify(SEED_DATA, null, 2), 'utf-8');
  }
}

export function readDb() {
  ensureDb();
  const raw = fs.readFileSync(DB_PATH, 'utf-8');
  return JSON.parse(raw);
}

export function writeDb(data) {
  fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2), 'utf-8');
}
