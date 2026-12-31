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
    price: '₹249',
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
    price: '₹279',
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
    price: '₹229',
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
    price: '₹299',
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
    price: '₹219',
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
    price: '₹189',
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
    price: '₹59',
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
    price: '₹89',
    accent: '#f8bd2c',
    tint: '#ffe07e',
    frames: 69,
    still: 5,
  },
];

export const MARQUEE = [
  ['Dum Pukht', 'Saffron', 'Sealed in Copper', 'Charcoal', 'Tandoor', 'Ninety Minutes'],
  ['இன்னொரு பிளேட்', 'Basmati', 'Ghee', 'Kewra', 'Mirchi ka Salan', 'Burani Raita'],
];

// {img:n} marks one of the small inline pictures; *word* is the italic saffron emphasis.
export const DUM_TEXT =
  'Every handi starts the night before. Meat rests in {img:0} yoghurt and red chilli, basmati is washed until the water runs clear, and {img:1} eleven whole spices are toasted until the kitchen smells like a wedding. Then we layer it, seal the lid with dough, and leave it *alone* on low fire. {img:2} That is *dum* — the oldest trick in Hyderabad, and the only one we use.';

export const STEPS = [
  {
    title: 'Marinate',
    ta: 'மசாலா',
    desc: 'Twelve hours in hung curd, ginger, garlic, Kashmiri chilli and fried onion. The meat goes in raw — the dum does the cooking.',
    seq: 'd3',
    range: [0, 62],
  },
  {
    title: 'Parboil',
    ta: 'அரிசி',
    desc: 'Aged basmati boiled in salted, spiced water and pulled at seventy percent. A grain should snap, not bend.',
    img: 'img/parboil.webp',
  },
  {
    title: 'Layer',
    ta: 'அடுக்கு',
    desc: 'Meat below, rice above, then saffron milk, mint, coriander, birista and a spoon of ghee over every layer.',
    seq: 'spice',
    range: [0, 27],
  },
  {
    title: 'Seal',
    ta: 'தம்',
    desc: 'A rope of atta dough closes the lid. Nothing escapes — the steam has nowhere to go but back into the rice.',
    seq: 'd1',
    range: [0, 5],
  },
  {
    title: 'Lift',
    ta: 'மணம்',
    desc: 'The seal breaks at the pass. That first rush of saffron and kewra is the reason we do it this way.',
    img: 'img/lift.webp',
  },
];

export const SPICES = [
  { name: 'Saffron', ta: 'குங்குமப்பூ', tr: 'Kungumapoo', desc: 'Bloomed in warm milk, drizzled over the top layer. It is where the gold comes from.' },
  { name: 'Green Cardamom', ta: 'ஏலக்காய்', tr: 'Elakkai', desc: 'Cracked, never ground. The first thing you smell when the lid comes off.' },
  { name: 'Black Cardamom', ta: 'கருப்பு ஏலக்காய்', tr: 'Karuppu Elakkai', desc: 'Smoky and camphor-cool. One pod per handi, no more.' },
  { name: 'Clove', ta: 'கிராம்பு', tr: 'Kirambu', desc: 'Warmth at the back of the throat, a second after you swallow.' },
  { name: 'Cinnamon', ta: 'பட்டை', tr: 'Pattai', desc: 'Cassia bark, broken into the rice water so every grain carries it.' },
  { name: 'Star Anise', ta: 'அன்னாசிப்பூ', tr: 'Annasipoo', desc: 'A quiet liquorice sweetness that balances the chilli.' },
  { name: 'Bay Leaf', ta: 'பிரியாணி இலை', tr: 'Biryani Ilai', desc: 'Two leaves, fried in the ghee first. They perfume the fat that coats the rice.' },
  { name: 'Mace', ta: 'ஜாதிபத்திரி', tr: 'Jathipathiri', desc: 'The Hyderabadi signature. Floral, delicate, unmistakable.' },
  { name: 'Shahi Jeera', ta: 'ஷாஜீரா', tr: 'Shahjeera', desc: 'Thinner and sweeter than common cumin. Worth the hunt.' },
  { name: 'Black Pepper', ta: 'மிளகு', tr: 'Milagu', desc: 'Cracked coarse, for heat that arrives late and stays.' },
  { name: 'Kewra', ta: 'தாழம்பூ', tr: 'Thazhampoo', desc: 'A few drops before sealing. The scent of every biryani you remember.' },
];

// v: true marks a vegetarian item.
export const MENU = [
  {
    tab: 'Biryani',
    items: [
      { n: 'Chicken Dum Biryani', d: 'Bone-in chicken, saffron basmati, birista, salan & raita', p: '₹249' },
      { n: 'Lamb Dum Biryani', d: 'Slow-marinated lamb shoulder, kacchi style', p: '₹329' },
      { n: 'Goat Dum Biryani', d: 'On the bone, the way Hyderabad likes it', p: '₹349' },
      { n: 'Chicken 65 Biryani', d: 'Fried Chicken 65 folded through spiced rice', p: '₹269' },
      { n: 'Egg Dum Biryani', d: 'Masala-roasted eggs, saffron rice', p: '₹199' },
      { n: 'Paneer Dum Biryani', d: 'Paneer tikka layered with mint and fried onion', p: '₹229', v: true },
      { n: 'Vegetable Dum Biryani', d: 'Seasonal vegetables, whole spices, kewra', p: '₹189', v: true },
      { n: 'Family Handi', d: 'Sealed copper handi for four — opened at your table', p: '₹899' },
    ],
  },
  {
    tab: 'Tandoor',
    items: [
      { n: 'Tandoori Chicken', d: 'Overnight marinade, charcoal fire, lemon and onion', p: '₹229' },
      { n: 'Lamb Seekh Kebab', d: 'Hand-minced lamb on iron skewers, green chutney', p: '₹299' },
      { n: 'Chicken Malai Tikka', d: 'Cream, cardamom and white pepper, barely coloured', p: '₹279' },
      { n: 'Tandoori Lamb Chops', d: 'Raw papaya and black cumin, served pink', p: '₹449' },
      { n: 'Paneer Tikka', d: 'Fresh paneer, capsicum & onion, ajwain marinade', p: '₹219', v: true },
      { n: 'Tandoori Mushroom', d: 'Hung curd, kasuri methi, a squeeze of lime', p: '₹199', v: true },
    ],
  },
  {
    tab: 'Curries',
    items: [
      { n: 'Butter Chicken', d: 'Tandoor-charred chicken, tomato-makhani, a cube of white butter', p: '₹279' },
      { n: 'Lamb Rogan Josh', d: 'Shoulder on the bone, Kashmiri chilli, fennel', p: '₹329' },
      { n: 'Hyderabadi Goat Curry', d: 'Slow-cooked with browned onion and whole spice', p: '₹349' },
      { n: 'Dal Makhani', d: 'Black lentils simmered overnight, cream, butter', p: '₹189', v: true },
      { n: 'Palak Paneer', d: 'Fresh spinach, garlic tempered in ghee', p: '₹219', v: true },
      { n: 'Bagara Baingan', d: 'Baby eggplant in peanut, sesame and tamarind', p: '₹199', v: true },
    ],
  },
  {
    tab: 'Breads',
    items: [
      { n: 'Garlic Butter Naan', d: 'Blistered on the tandoor wall, garlic, coriander', p: '₹59', v: true },
      { n: 'Plain Naan', d: 'Soft, charred at the edges', p: '₹45', v: true },
      { n: 'Butter Roti', d: 'Whole wheat, brushed with ghee', p: '₹35', v: true },
      { n: 'Cheese Naan', d: 'Stuffed, stretched and baked to order', p: '₹79', v: true },
      { n: 'Lachha Paratha', d: 'Layered and flaky, finished on the coals', p: '₹55', v: true },
    ],
  },
  {
    tab: 'Sides & Sweets',
    items: [
      { n: 'Mirchi ka Salan', d: 'Long chillies in a peanut and sesame gravy', p: '₹69', v: true },
      { n: 'Burani Raita', d: 'Thick curd, roasted garlic, a pinch of chilli', p: '₹49', v: true },
      { n: 'Onion Salad', d: 'Red onion, green chilli, lemon', p: '₹39', v: true },
      { n: 'Double ka Meetha', d: 'Hyderabadi bread pudding, saffron and almonds', p: '₹109', v: true },
      { n: 'Gulab Jamun', d: 'Served warm, two to a plate', p: '₹89', v: true },
    ],
  },
  {
    tab: 'Drinks',
    items: [
      { n: 'Mango Lassi', d: 'Alphonso mango, thick curd, cardamom & pistachio', p: '₹89', v: true },
      { n: 'Salt Lassi', d: 'Roasted cumin and mint', p: '₹69', v: true },
      { n: 'Irani Chai', d: 'Slow-brewed, sweet and milky', p: '₹39', v: true },
      { n: 'Masala Chai', d: 'Ginger, cardamom, black tea', p: '₹35', v: true },
      { n: 'Fresh Lime Soda', d: 'Sweet, salted or both', p: '₹59', v: true },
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
