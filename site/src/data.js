// All copy and numbers for the site live here.

export const DISHES = [
  {
    word: 'Biriyani',
    tag: 'Signature · Dum',
    l1: 'Chicken Dum',
    l2: 'Biryani',
    name: 'Chicken Dum Biryani',
    desc: 'Bone-in chicken and saffron basmati, sealed under dough and slow-cooked for ninety minutes. Served with salan and raita.',
    short: 'Bone-in chicken, saffron basmati, birista, salan & raita',
    pill: 'Signature',
    price: '$21.90',
    accent: '#f6a233',
    tint: '#ffc56f',
    frames: 78,
    still: 70,
  },
  {
    word: 'Makhani',
    tag: 'Most ordered',
    l1: 'Butter',
    l2: 'Chicken',
    name: 'Butter Chicken',
    desc: 'Tandoor-charred chicken folded into a velvet tomato-makhani, finished with a cube of white butter.',
    short: 'Tandoor-charred chicken, tomato-makhani, a cube of white butter',
    pill: 'Most ordered',
    price: '$22.90',
    accent: '#ef5b2b',
    tint: '#ffbfa6',
    frames: 70,
    still: 4,
  },
  {
    word: 'Tandoori',
    tag: 'From the tandoor',
    l1: 'Tandoori',
    l2: 'Chicken',
    name: 'Tandoori Chicken',
    desc: 'Twelve-hour marinade, Kashmiri chilli, charcoal fire. Charred at the edges, juicy to the bone.',
    short: 'Overnight marinade, charcoal fire, lemon and onion',
    pill: 'From the tandoor',
    price: '$16.90',
    accent: '#ea4a2e',
    tint: '#ffb39d',
    frames: 70,
    still: 6,
  },
  {
    word: 'Seekh',
    tag: 'Charcoal grill',
    l1: 'Lamb Seekh',
    l2: 'Kebab',
    name: 'Lamb Seekh Kebab',
    desc: 'Hand-minced lamb pressed onto iron skewers, kissed with ghee the moment it leaves the fire.',
    short: 'Hand-minced lamb on iron skewers, green chutney',
    pill: 'Charcoal',
    price: '$18.90',
    accent: '#e08a3c',
    tint: '#ffd3ab',
    frames: 71,
    still: 6,
  },
  {
    word: 'Tikka',
    tag: 'Vegetarian',
    l1: 'Paneer',
    l2: 'Tikka',
    name: 'Paneer Tikka',
    desc: 'Fresh paneer, capsicum and onion in an ajwain marinade. Smoky outside, soft inside.',
    short: 'Fresh paneer, capsicum & onion, ajwain marinade',
    pill: 'Vegetarian',
    price: '$17.90',
    accent: '#f3b33f',
    tint: '#ffe0a0',
    frames: 69,
    still: 8,
  },
  {
    word: 'Dal',
    tag: 'Slow-cooked overnight',
    l1: 'Dal',
    l2: 'Makhani',
    name: 'Dal Makhani',
    desc: 'Black lentils simmered on the lowest flame all night, swirled with cream and white butter.',
    short: 'Black lentils simmered overnight, cream, butter',
    pill: 'Slow-cooked',
    price: '$17.90',
    accent: '#d9763f',
    tint: '#f6c5ad',
    frames: 70,
    still: 4,
  },
  {
    word: 'Naan',
    tag: 'From the clay oven',
    l1: 'Garlic Butter',
    l2: 'Naan',
    name: 'Garlic Butter Naan',
    desc: 'Blistered against the tandoor wall, brushed with garlic butter and fresh coriander.',
    short: 'Blistered on the tandoor wall, garlic, coriander',
    pill: 'Bread',
    price: '$5.50',
    accent: '#ecae4c',
    tint: '#ffe2ae',
    frames: 72,
    still: 6,
  },
  {
    word: 'Lassi',
    tag: 'To cool down',
    l1: 'Mango',
    l2: 'Lassi',
    name: 'Mango Lassi',
    desc: 'Alphonso mango churned with thick curd, cardamom and pistachio. The only way to end.',
    short: 'Alphonso mango, thick curd, cardamom & pistachio',
    pill: 'To cool down',
    price: '$7.50',
    accent: '#f8bd2c',
    tint: '#ffe07e',
    frames: 69,
    still: 5,
  },
];

export const MARQUEE = [
  ['Dum Pukht', 'Saffron', 'Sealed in Copper', 'Charcoal', 'Tandoor', 'Ninety Minutes'],
  ['Ek Plate Aur', 'Basmati', 'Ghee', 'Kewra', 'Mirchi ka Salan', 'Burani Raita'],
];

// {img:n} marks one of the small inline pictures; *word* is the italic saffron emphasis.
export const DUM_TEXT =
  'Every handi starts the night before. Meat rests in {img:0} yoghurt and red chilli, basmati is washed until the water runs clear, and {img:1} eleven whole spices are toasted until the kitchen smells like a wedding. Then we layer it, seal the lid with dough, and leave it *alone* on low fire. {img:2} That is *dum* — the oldest trick in Hyderabad, and the only one we use.';

export const STEPS = [
  {
    title: 'Marinate',
    hi: 'मसाला',
    desc: 'Twelve hours in hung curd, ginger, garlic, Kashmiri chilli and fried onion. The meat goes in raw — the dum does the cooking.',
    seq: 'd3',
    range: [0, 62],
  },
  {
    title: 'Parboil',
    hi: 'चावल',
    desc: 'Aged basmati boiled in salted, spiced water and pulled at seventy percent. A grain should snap, not bend.',
    img: 'img/parboil.webp',
  },
  {
    title: 'Layer',
    hi: 'परत',
    desc: 'Meat below, rice above, then saffron milk, mint, coriander, birista and a spoon of ghee over every layer.',
    seq: 'spice',
    range: [0, 27],
  },
  {
    title: 'Seal',
    hi: 'दम',
    desc: 'A rope of atta dough closes the lid. Nothing escapes — the steam has nowhere to go but back into the rice.',
    seq: 'd1',
    range: [0, 5],
  },
  {
    title: 'Lift',
    hi: 'खुशबू',
    desc: 'The seal breaks at the pass. That first rush of saffron and kewra is the reason we do it this way.',
    img: 'img/lift.webp',
  },
];

export const SPICES = [
  { name: 'Saffron', hi: 'केसर', tr: 'Kesar', desc: 'Bloomed in warm milk, drizzled over the top layer. It is where the gold comes from.' },
  { name: 'Green Cardamom', hi: 'इलायची', tr: 'Elaichi', desc: 'Cracked, never ground. The first thing you smell when the lid comes off.' },
  { name: 'Black Cardamom', hi: 'बड़ी इलायची', tr: 'Badi Elaichi', desc: 'Smoky and camphor-cool. One pod per handi, no more.' },
  { name: 'Clove', hi: 'लौंग', tr: 'Laung', desc: 'Warmth at the back of the throat, a second after you swallow.' },
  { name: 'Cinnamon', hi: 'दालचीनी', tr: 'Dalchini', desc: 'Cassia bark, broken into the rice water so every grain carries it.' },
  { name: 'Star Anise', hi: 'चक्र फूल', tr: 'Chakra Phool', desc: 'A quiet liquorice sweetness that balances the chilli.' },
  { name: 'Bay Leaf', hi: 'तेज पत्ता', tr: 'Tej Patta', desc: 'Two leaves, fried in the ghee first. They perfume the fat that coats the rice.' },
  { name: 'Mace', hi: 'जावित्री', tr: 'Javitri', desc: 'The Hyderabadi signature. Floral, delicate, unmistakable.' },
  { name: 'Shahi Jeera', hi: 'शाही जीरा', tr: 'Royal Cumin', desc: 'Thinner and sweeter than common cumin. Worth the hunt.' },
  { name: 'Black Pepper', hi: 'काली मिर्च', tr: 'Kali Mirch', desc: 'Cracked coarse, for heat that arrives late and stays.' },
  { name: 'Kewra', hi: 'केवड़ा', tr: 'Screwpine', desc: 'A few drops before sealing. The scent of every biryani you remember.' },
];

// v: true marks a vegetarian item.
export const MENU = [
  {
    tab: 'Biryani',
    items: [
      { n: 'Chicken Dum Biryani', d: 'Bone-in chicken, saffron basmati, birista, salan & raita', p: '$21.90' },
      { n: 'Lamb Dum Biryani', d: 'Slow-marinated lamb shoulder, kacchi style', p: '$24.90' },
      { n: 'Goat Dum Biryani', d: 'On the bone, the way Hyderabad likes it', p: '$25.90' },
      { n: 'Chicken 65 Biryani', d: 'Fried Chicken 65 folded through spiced rice', p: '$22.90' },
      { n: 'Egg Dum Biryani', d: 'Masala-roasted eggs, saffron rice', p: '$18.90' },
      { n: 'Paneer Dum Biryani', d: 'Paneer tikka layered with mint and fried onion', p: '$19.90', v: true },
      { n: 'Vegetable Dum Biryani', d: 'Seasonal vegetables, whole spices, kewra', p: '$18.90', v: true },
      { n: 'Family Handi', d: 'Sealed copper handi for four — opened at your table', p: '$79.00' },
    ],
  },
  {
    tab: 'Tandoor',
    items: [
      { n: 'Tandoori Chicken', d: 'Overnight marinade, charcoal fire, lemon and onion', p: '$16.90' },
      { n: 'Lamb Seekh Kebab', d: 'Hand-minced lamb on iron skewers, green chutney', p: '$18.90' },
      { n: 'Chicken Malai Tikka', d: 'Cream, cardamom and white pepper, barely coloured', p: '$18.90' },
      { n: 'Tandoori Lamb Chops', d: 'Raw papaya and black cumin, served pink', p: '$27.90' },
      { n: 'Paneer Tikka', d: 'Fresh paneer, capsicum & onion, ajwain marinade', p: '$17.90', v: true },
      { n: 'Tandoori Mushroom', d: 'Hung curd, kasuri methi, a squeeze of lime', p: '$16.90', v: true },
    ],
  },
  {
    tab: 'Curries',
    items: [
      { n: 'Butter Chicken', d: 'Tandoor-charred chicken, tomato-makhani, a cube of white butter', p: '$22.90' },
      { n: 'Lamb Rogan Josh', d: 'Shoulder on the bone, Kashmiri chilli, fennel', p: '$24.90' },
      { n: 'Hyderabadi Goat Curry', d: 'Slow-cooked with browned onion and whole spice', p: '$25.90' },
      { n: 'Dal Makhani', d: 'Black lentils simmered overnight, cream, butter', p: '$17.90', v: true },
      { n: 'Palak Paneer', d: 'Fresh spinach, garlic tempered in ghee', p: '$18.90', v: true },
      { n: 'Bagara Baingan', d: 'Baby eggplant in peanut, sesame and tamarind', p: '$17.90', v: true },
    ],
  },
  {
    tab: 'Breads',
    items: [
      { n: 'Garlic Butter Naan', d: 'Blistered on the tandoor wall, garlic, coriander', p: '$5.50', v: true },
      { n: 'Plain Naan', d: 'Soft, charred at the edges', p: '$4.50', v: true },
      { n: 'Butter Roti', d: 'Whole wheat, brushed with ghee', p: '$4.00', v: true },
      { n: 'Cheese Naan', d: 'Stuffed, stretched and baked to order', p: '$6.50', v: true },
      { n: 'Lachha Paratha', d: 'Layered and flaky, finished on the coals', p: '$5.50', v: true },
    ],
  },
  {
    tab: 'Sides & Sweets',
    items: [
      { n: 'Mirchi ka Salan', d: 'Long chillies in a peanut and sesame gravy', p: '$5.90', v: true },
      { n: 'Burani Raita', d: 'Thick curd, roasted garlic, a pinch of chilli', p: '$4.90', v: true },
      { n: 'Onion Salad', d: 'Red onion, green chilli, lemon', p: '$3.50', v: true },
      { n: 'Double ka Meetha', d: 'Hyderabadi bread pudding, saffron and almonds', p: '$8.90', v: true },
      { n: 'Gulab Jamun', d: 'Served warm, two to a plate', p: '$7.90', v: true },
    ],
  },
  {
    tab: 'Drinks',
    items: [
      { n: 'Mango Lassi', d: 'Alphonso mango, thick curd, cardamom & pistachio', p: '$7.50', v: true },
      { n: 'Salt Lassi', d: 'Roasted cumin and mint', p: '$6.50', v: true },
      { n: 'Irani Chai', d: 'Slow-brewed, sweet and milky', p: '$4.90', v: true },
      { n: 'Masala Chai', d: 'Ginger, cardamom, black tea', p: '$4.50', v: true },
      { n: 'Fresh Lime Soda', d: 'Sweet, salted or both', p: '$5.50', v: true },
    ],
  },
];

export const TANDOOR = [
  { title: 'Tandoori Chicken', desc: 'Half or full, charred at the edges.', seq: 'd3', range: [0, 62], ax: 0.42, ay: 0.55 },
  { title: 'Seekh Kebab', desc: 'A spoon of ghee, a second of sizzle.', seq: 'd4', range: [0, 62], ax: 0.5, ay: 0.6 },
  { title: 'Paneer Tikka', desc: 'Smoked, soft, never rubbery.', seq: 'd5', range: [0, 60], ax: 0.5, ay: 0.55 },
];

// Cards that drift up through the ghee scene. x and w are in vw; a card starts just below the
// screen once progress passes `from`, then climbs `rate` vh per unit of progress.
export const FLOATERS = [
  { label: 'Butter Chicken', src: 'seq/d2/006.webp', x: 5.5, w: 18, from: 0.5, rate: 190, pos: '50% 62%' },
  { label: 'Dal Makhani', src: 'seq/d6/004.webp', x: 76, w: 17, from: 0.5, rate: 186, pos: '50% 55%' },
  { label: 'Garlic Naan', src: 'seq/d7/006.webp', x: 14, w: 17, from: 0.7, rate: 130, pos: '45% 60%' },
  { label: 'Mango Lassi', src: 'seq/d8/005.webp', x: 73, w: 12.5, from: 0.66, rate: 138, pos: '50% 45%', tall: true },
];

export const RULES = [
  'No handi leaves the kitchen until it has rested ten minutes off the fire.',
  'The seal is broken at your table. Never in the kitchen, never before.',
  'If a grain of rice breaks, the pot starts again.',
  'Nothing here has ever seen the inside of a microwave.',
];

export const STATS = [
  { n: '90', u: 'min', l: 'On dum, every handi' },
  { n: '11', u: '', l: 'Whole spices' },
  { n: '480', u: '°C', l: 'Tandoor heat' },
  { n: '12', u: 'hrs', l: 'Marinade, minimum' },
];

export const HOURS = { open: [11, 30], close: [23, 0], tz: 'Australia/Adelaide' };
