import heroPanImg from '../assets/images/hero_sizzling_pan_1798608983225.jpg';
import courtyardImg from '../assets/images/garden_courtyard_1798608983588.jpg';
import interiorImg from '../assets/images/story_interior_1798608984165.jpg';
import breakfastPlateImg from '../assets/images/menu_breakfast_plate_1798608984136.jpg';
import snacksPlateImg from '../assets/images/menu_snacks_plate_1798608984089.jpg';
import dinnerPlateImg from '../assets/images/menu_dinner_plate_1798608983834.jpg';

export type DietType = 'veg' | 'non-veg';

export type MenuCategoryId = 'breakfast' | 'snacks' | 'dinner';

export type ServiceId = 'events' | 'special-menus' | 'delivery';

export interface MenuDish {
  id: string;
  name: string;
  price: number;
  description: string;
  diet: DietType;
  note?: string;
}

export interface MenuCategory {
  id: MenuCategoryId;
  title: string;
  displayHeading: string;
  description: string;
  image: string;
  imageAlt: string;
  imageSide: 'left' | 'right';
  servingTime: string;
  dishes: MenuDish[];
}

export interface PopularDish {
  id: string;
  name: string;
  price: number;
  description: string;
  diet: DietType;
  image: string;
  imageAlt: string;
  imagePosition: string;
}

export interface ServiceItem {
  id: ServiceId;
  label: string;
  kicker: string;
  title: string;
  description: string;
  highlightTitle: string;
  highlightMeta: string;
  highlightSubnote: string;
  image: string;
  imageAlt: string;
  imagePosition: string;
}

export interface ReviewItem {
  id: string;
  author: string;
  rating: number;
  text: string;
  visitLabel: string;
}

export const AANGAN_ASSETS = {
  heroPan: heroPanImg,
  courtyard: courtyardImg,
  interior: interiorImg,
  breakfastPlate: breakfastPlateImg,
  snacksPlate: snacksPlateImg,
  dinnerPlate: dinnerPlateImg,
} as const;

export const AANGAN_CONTACT = {
  brand: 'Aangan',
  address: '14 Neem Courtyard, Hauz Khas Village, New Delhi',
  hours: 'Mon to Sun 8:00 AM – 11:30 PM',
  phone: '+91 98104 72018',
  email: 'namaste@aangandemo.in',
} as const;

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Menu', href: '#menu' },
  { label: 'Events', href: '#events' },
  { label: 'Reservation', href: '#reservation' },
] as const;

export const MENU_CATEGORIES: MenuCategory[] = [
  {
    id: 'breakfast',
    title: 'Breakfast',
    displayHeading: 'Slow-mornings breakfast',
    description:
      'Served from sunrise through late morning beneath the neem pergola, pairing crisp griddled classics with farm eggs and spiced preserves.',
    image: AANGAN_ASSETS.breakfastPlate,
    imageAlt: 'Round white plate with herbed flatbread tart, poached egg, and blistered cherry tomatoes',
    imageSide: 'left',
    servingTime: '8:00 AM – 12:00 PM',
    dishes: [
      {
        id: 'bf-1',
        name: 'Garden Herb Flatbread & Poached Egg',
        price: 420,
        description: 'Crisp millet-wheat crust topped with wilted greens, blistered tomatoes, toasted sesame, and a soft-poached egg.',
        diet: 'non-veg',
      },
      {
        id: 'bf-2',
        name: 'Podi Ghee Masala Uttapam',
        price: 340,
        description: 'Fermented rice-lentil griddle cake finished with roasted curry leaf podi, shallots, and coconut chutney.',
        diet: 'veg',
      },
      {
        id: 'bf-3',
        name: 'Smoked Tomato & Stracciatella Tartine',
        price: 390,
        description: 'Charred sourdough layered with fresh house curd cheese, charred cherry tomatoes, basil oil, and sea salt.',
        diet: 'veg',
      },
      {
        id: 'bf-4',
        name: 'Irani Keema & Buttered Pav',
        price: 480,
        description: 'Slow-braised spiced minced lamb with sweet green peas, pickled pearl onions, and toasted brioche pav.',
        diet: 'non-veg',
      },
      {
        id: 'bf-5',
        name: 'Cardamom Jaggery Millet Porridge',
        price: 310,
        description: 'Warm steel-cut bajra simmered in almond milk with caramelized figs, pistachios, and crushed green cardamom.',
        diet: 'veg',
      },
      {
        id: 'bf-6',
        name: 'Courtyard Masala Omelette',
        price: 330,
        description: 'Three farm eggs whisked with green chilli, coriander, shallots, and aged cheddar alongside herb potatoes.',
        diet: 'non-veg',
      },
    ],
  },
  {
    id: 'snacks',
    title: 'Snacks',
    displayHeading: 'Courtyard snacks',
    description:
      'Small plates crafted for lingering afternoons — seasonal citrus, house-pressed cheeses, roasted nuts, and crisp street-inspired bites.',
    image: AANGAN_ASSETS.snacksPlate,
    imageAlt: 'Round white plate with charred citrus, strawberries, herbed paneer crumble, and roasted nuts',
    imageSide: 'right',
    servingTime: '12:30 PM – 6:30 PM',
    dishes: [
      {
        id: 'sn-1',
        name: 'Charred Citrus & Malai Paneer Board',
        price: 460,
        description: 'Fresh mint-dressed paneer crumble paired with spiced orange wedges, berries, and roasted pistachios.',
        diet: 'veg',
      },
      {
        id: 'sn-2',
        name: 'Crisp Lotus Stem Chaat',
        price: 380,
        description: 'Honey-tamarind glazed nadru shards with whipped yogurt, pomegranate pearls, and toasted cumin dust.',
        diet: 'veg',
      },
      {
        id: 'sn-3',
        name: 'Tellicherry Pepper Chicken Skewers',
        price: 520,
        description: 'Charcoal-grilled morsels glazed in black peppercorn butter, served with smoky coriander-lime dip.',
        diet: 'non-veg',
      },
      {
        id: 'sn-4',
        name: 'Truffle Wild Mushroom Kulcha',
        price: 440,
        description: 'Tandoor-blistered stuffed flatbread brushed with garlic ghee, thyme, and roasted forest mushrooms.',
        diet: 'veg',
      },
      {
        id: 'sn-5',
        name: 'Konkan Prawn Koliwada Bites',
        price: 610,
        description: 'Crisp ajwain-spiced coastal prawns finished with curry leaves, lemon zest, and green chilli mayo.',
        diet: 'non-veg',
      },
      {
        id: 'sn-6',
        name: 'Roasted Beet & Goat Cheese Galouti',
        price: 420,
        description: 'Melt-in-mouth spiced beetroot medallions crowned with tangy chèvre over crisp saffron parotta discs.',
        diet: 'veg',
      },
    ],
  },
  {
    id: 'dinner',
    title: 'Dinner',
    displayHeading: 'Evening fire dinner',
    description:
      'Bringing together heirloom vegetarian harvests and slow-roasted meats over wood charcoal, finished with aromatic saffron and herbs.',
    image: AANGAN_ASSETS.dinnerPlate,
    imageAlt: 'Round black stoneware plate with saffron-glazed chicken over golden rice, green beans, and carrots',
    imageSide: 'left',
    servingTime: '7:00 PM – 11:30 PM',
    dishes: [
      {
        id: 'dn-1',
        name: 'Saffron Glazed Chicken & Cashew Pilaf',
        price: 780,
        description: 'Char-roasted breast brushed with saffron butter over aged basmati pilaf, blistered beans, and honey carrots.',
        diet: 'non-veg',
      },
      {
        id: 'dn-2',
        name: '24-Hour Black Dal Aangan',
        price: 560,
        description: 'Whole urad lentils slow-simmered overnight over glowing embers with white butter, cream, and kasuri methi.',
        diet: 'veg',
      },
      {
        id: 'dn-3',
        name: 'Cast-Iron Herb Roast Chicken',
        price: 890,
        description: 'Half spring chicken seared in cast iron with baby potatoes, rosemary, blistered tomatoes, and garlic jus.',
        diet: 'non-veg',
      },
      {
        id: 'dn-4',
        name: 'Smoked Jackfruit & Saffron Biryani',
        price: 640,
        description: 'Young kathal slow-steamed beneath saffron basmati, caramelized onions, fresh mint, and burhani raita.',
        diet: 'veg',
      },
      {
        id: 'dn-5',
        name: 'Charred Aubergine & Cashew Salan',
        price: 590,
        description: 'Open-flame roasted eggplant dressed in silky peanut-sesame gravy, pickled mustard greens, and crisp curry leaf.',
        diet: 'veg',
      },
      {
        id: 'dn-6',
        name: 'Awadhi Slow-Braised Lamb Shank',
        price: 1120,
        description: 'Tender marrow shank simmered with whole cardamom, mace, and roasted shallots alongside flaky warqi paratha.',
        diet: 'non-veg',
      },
    ],
  },
];

export const POPULAR_DISHES: PopularDish[] = [
  {
    id: 'pop-1',
    name: 'Cast-Iron Herb Chicken',
    price: 890,
    description: 'Seared in melted garlic butter with rosemary, baby potatoes, and blistered vine tomatoes.',
    diet: 'non-veg',
    image: AANGAN_ASSETS.heroPan,
    imageAlt: 'Cast-iron skillet with charred herb chicken, baby potatoes, and tomatoes',
    imagePosition: 'object-center',
  },
  {
    id: 'pop-2',
    name: 'Citrus Malai Paneer',
    price: 460,
    description: 'Mint-dressed house paneer crumble with charred orange, fresh strawberries, and roasted pistachios.',
    diet: 'veg',
    image: AANGAN_ASSETS.snacksPlate,
    imageAlt: 'Round plate with herbed paneer crumble, charred citrus wedge, strawberries, and roasted nuts',
    imagePosition: 'object-center',
  },
  {
    id: 'pop-3',
    name: 'Saffron Chicken Pilaf',
    price: 780,
    description: 'Fragrant golden basmati rice paired with charred beans, glazed baby carrots, and rich herb jus.',
    diet: 'non-veg',
    image: AANGAN_ASSETS.dinnerPlate,
    imageAlt: 'Saffron-glazed chicken on golden basmati pilaf with carrots and green beans',
    imagePosition: 'object-center',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'events',
    label: 'Events',
    kicker: 'Discover',
    title: 'Upcoming Events',
    description:
      'Spend golden evenings under the bougainvillea pergola with acoustic sitar sessions, seasonal tasting menus, and live charcoal grill counters.',
    highlightTitle: 'Courtyard Grill Night',
    highlightMeta: '18 January · Neem Pergola',
    highlightSubnote: 'Hosted every Saturday from 7:30 PM (sample schedule)',
    image: AANGAN_ASSETS.courtyard,
    imageAlt: 'Warm sunlit courtyard dining tables beneath stone arches and green vines',
    imagePosition: 'object-center',
  },
  {
    id: 'special-menus',
    label: 'Special Menus',
    kicker: 'Curated For You',
    title: 'Seasonal Tasting Menus',
    description:
      'Five-course and seven-course journeys celebrating regional harvests, heirloom grains, and wood-fire preparations tailored for vegetarian or non-vegetarian tables.',
    highlightTitle: 'Winter Harvest Table',
    highlightMeta: '₹1,850 per guest · Pre-book',
    highlightSubnote: 'Available Wednesday to Sunday evenings (sample offer)',
    image: AANGAN_ASSETS.dinnerPlate,
    imageAlt: 'Black ceramic plate featuring saffron chicken over golden rice and vegetables',
    imagePosition: 'object-center',
  },
  {
    id: 'delivery',
    label: 'Delivery',
    kicker: 'At Your Door',
    title: 'Kitchen To Home Delivery',
    description:
      'Enjoy Aangan signatures wrapped in insulated terracotta-toned keepsake boxes, sealed fresh off the grill and dispatched within 45 minutes across South Delhi.',
    highlightTitle: 'Weekend Courtyard Box',
    highlightMeta: '12:00 PM – 10:30 PM · 4–6 Guests',
    highlightSubnote: 'Demo showcase only — online ordering is not active',
    image: AANGAN_ASSETS.snacksPlate,
    imageAlt: 'Artisanal plate with citrus, herbed cheese, strawberries, and roasted nuts',
    imagePosition: 'object-center',
  },
];

export const SAMPLE_REVIEWS: ReviewItem[] = [
  {
    id: 'rev-1',
    author: 'Meera Nair',
    rating: 5,
    text: 'We lingered for three hours under the courtyard vines. The cast-iron herb chicken arrived sizzling and aromatic, and every dish felt calm and unhurried.',
    visitLabel: 'Dinner · Sample review',
  },
  {
    id: 'rev-2',
    author: 'Rohan Kulkarni',
    rating: 5,
    text: 'One of the warmest spaces in the city. Soft lantern light, thoughtful vegetarian choices like the lotus stem chaat, and genuinely attentive hosts.',
    visitLabel: 'Courtyard · Sample review',
  },
  {
    id: 'rev-3',
    author: 'Ananya Sen',
    rating: 4,
    text: 'Came for a slow Sunday breakfast and ended up ordering half the snacks menu. The cardamom millet porridge and citrus paneer board stood out immediately.',
    visitLabel: 'Breakfast · Sample review',
  },
  {
    id: 'rev-4',
    author: 'Vikramaditya Rao',
    rating: 5,
    text: 'Hosted our anniversary dinner in the pergola room. Quiet acoustic music, golden lighting, and the saffron pilaf paired beautifully with the herb jus.',
    visitLabel: 'Celebration · Sample review',
  },
];
