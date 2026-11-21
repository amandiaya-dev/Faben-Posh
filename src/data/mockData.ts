import type { Category, Product } from '../types';

export const categories: Category[] = [
  { id: 'all', name: 'All Items' },
  { id: '1', name: 'GTP & Ankara' },
  { id: '2', name: 'Kente' },
  { id: '3', name: 'Ready-Made Women' },
  { id: '4', name: 'Ready-Made Men' },
  { id: '5', name: 'Kids Traditional' }
];

const IMG = "https://commons.wikimedia.org/wiki/Special:FilePath/";

export const products: Product[] = [
  {
    id: '1',
    name: 'Premium GTP Wax Print (Full 6 Yards)',
    slug: 'gtp-big-star',
    description: 'Authentic "Big Star" guaranteed wax print. Vibrant, colourfast, perfect for Kaba and Slit or men\'s shirts.',
    price: 180,
    unit: 'piece',
    category_id: '1',
    colours: ['Gold/Black', 'Blue'],
    in_stock: true,
    image: IMG + 'Picture_of_an_African_fabric_called_Big_Star.jpg?width=400'
  },
  {
    id: '2',
    name: 'Kpotuba Wax Print (Per Yard)',
    slug: 'kpotuba-yard',
    description: 'Classic "Kpotuba" Dutch-style wax print, sold per yard. Minimum 3 yards for a full outfit.',
    price: 65,
    unit: 'yard',
    category_id: '1',
    colours: ['Mixed'],
    in_stock: true,
    image: IMG + 'Picture_of_an_African_fabric_called_Kpotuba.jpg?width=400'
  },
  {
    id: '3',
    name: 'Authentic Handwoven Kente (Bonwire)',
    slug: 'kente-bonwire',
    description: 'Genuine hand-woven Kente from Bonwire, Ashanti Region. Rich, colourful strips of silk and cotton.',
    price: 1200,
    unit: 'piece',
    category_id: '2',
    colours: ['Gold/Green/Red'],
    in_stock: true,
    image: IMG + 'Kente_cloth_is_colorful.jpg?width=400'
  },
  {
    id: '4',
    name: 'Ewe Kente (Volta Region)',
    slug: 'kente-ewe',
    description: 'Traditional Ewe Kente from Tafi Atome in the Volta Region. Distinctive patterns, hand-loomed.',
    price: 950,
    unit: 'piece',
    category_id: '2',
    colours: ['Yellow/Blue'],
    in_stock: true,
    image: IMG + 'Traditional_Kente_of_Volta_region.jpg?width=400'
  },
  {
    id: '5',
    name: 'Men\'s Fugu Smock (Handwoven)',
    slug: 'mens-fugu',
    description: 'Hand-spun cotton Fugu (Batakari) smock woven in Northern Ghana. Culturally significant and comfortable.',
    price: 699,
    unit: 'item',
    category_id: '4',
    colours: ['Indigo Stripes', 'Earth Brown'],
    in_stock: true,
    image: IMG + 'A_Ghanaian_Dressed_in_a_local_smock_in_Northern_Ghana_01.jpg?width=400'
  },
  {
    id: '6',
    name: 'Women\'s Batakari Smock',
    slug: 'female-smock',
    description: 'Elegant female smock from Northern Ghana, intricately hand-woven and embroidered.',
    price: 550,
    unit: 'item',
    category_id: '3',
    colours: ['Traditional'],
    in_stock: true,
    image: IMG + 'A_female_smock_from_Northern_Ghana.jpg?width=400'
  }
];