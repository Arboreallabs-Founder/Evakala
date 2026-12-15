// All catalogue and page data. Edit here, then run `npm run build`.
// Weights and prices come from the existing evakala.com store.

// slug keeps the old evakala.com/product-page/<slug> address so search rankings carry over.
// Optional last value: { metal: '14K' } when not 18K, { pos: '100%' } to shift the photo left or right in cards.
const p = (name, cat, img, slug, desc, stone, gold, gross, price, alt, more) =>
  ({ name, cat, img, slug, desc, stone, gold, gross, price, alt, metal: '18K', pos: '50%', ...more });

// The first pieces in the list, this many, appear in the home page carousel.
export const homeCount = 16;

export const products = [
  p('Blue Topaz Earrings', 'Earrings', 'blue-topaz-earrings', 'blue-topaz-earrings', 'Natural sea-blue topaz earrings set in 18K yellow gold.', '9.25 ct', '1.11 g', '2.96 g', 24000, 'Blue topaz double-drop earrings in 18K gold beneath a green leaf'),
  p('Emerald Eternity Ring', 'Rings', 'emerald-eternity-ring', 'emerald-ring', 'Natural pear-drop cabochon emeralds set in 18K yellow gold.', '4 ct', '0.90 g', '1.70 g', 37500, 'Emerald eternity ring in 18K gold on carved stone'),
  p('Aquamarine Cabochon', 'Pendants', 'aquamarine-cabochon', 'aquamarine-cabochon', 'A natural aquamarine cabochon, bezel set in 18K gold.', '13.75 ct', '1.073 g', '3.823 g (without chain)', 28500, 'Aquamarine cabochon pendant on a gold chain'),
  p('Blue Topaz Eternity Ring', 'Rings', 'blue-topaz-eternity-ring', 'blue-topaz', 'Exceptionally clear blue topaz cabochons set in 18K yellow gold.', '7.16 ct', '0.920 g', '2.352 g', 23000, 'Blue topaz eternity ring in 18K gold on a stone block'),
  p('Tanzanite Rock Pendant', 'Pendants', 'tanzanite-rock-pendant', 'tanzanite-rock-pendant', 'A natural tanzanite rock pendant with a 0.020 ct diamond, set in 18K yellow gold.', '11.080 ct', '0.588 g', '2.808 g (without chain)', 22250, 'Tanzanite rock pendant on a gold chain'),
  p('Multi Sapphire Eternity Ring', 'Rings', 'multi-sapphire-eternity-ring', 'multi-sapphire', 'Natural multi-coloured sapphires connected by a unique band of 18K yellow gold.', '2.38 ct', '0.64 g', '1.119 g', 19500, 'Multi-coloured sapphire eternity ring in 18K gold'),
  p('Ruby Necklace', 'Necklaces', 'ruby-necklace', 'ruby-necklace', 'Elegance defined with rubies in 18K yellow gold.', '8.50 ct', '2.21 g', '3.91 g', 51500, 'Ruby station necklace in 18K gold'),
  p('Hand Carved Amethine', 'Earrings', 'hand-carved-amethine-earrings', 'hand-carved-amethysts', 'Natural purple amethyst and citrine rock, hand carved by our artisans and set in 18K yellow gold.', '35.90 ct', '1.13 g', '8.31 g', 18000, 'Hand-carved amethyst and citrine drop earrings in 18K gold'),
  p('Blue Sapphire Eternity Ring', 'Rings', 'blue-sapphire-eternity-ring', 'blue-sapphire-eternity-ring', 'A double line of oval royal blue sapphires set in 18K yellow gold.', '5.6 ct', '1.08 g', '2.20 g', 30375, 'Double-line blue sapphire eternity ring in 18K gold'),
  p('Ruby Eternity Band', 'Rings', 'ruby-eternity-band', 'ruby-eternity-band', 'A double-line eternity band of rubies set in 18K yellow gold.', '5.45 ct', '1.11 g', '2.20 g', 44750, 'Double-line ruby eternity band in 18K gold'),
  p('Rose Quartz Earrings', 'Earrings', 'rose-quartz-earrings', 'rose-quartz-earrings', 'Natural cut rose quartz earrings set in 18K yellow gold.', '57.37 ct', '1.026 g', '12.506 g', 22650, 'Rose quartz drop earrings in 18K gold'),
  p('Tanzanite Eternity Ring', 'Rings', 'tanzanite-eternity-ring', 'tanzanite-ring', 'Pear-shaped tanzanites set in an 18K yellow gold band.', '4.85 ct', '0.946 g', '1.916 g', 26000, 'Pear-cut tanzanite eternity ring in 18K gold'),
  p('Blue Topaz Drops', 'Necklaces', 'blue-topaz-drops', 'blue-topaz-drops', 'Natural blue topaz cut pears set in 18K yellow gold.', '23.9 ct', '1.73 g', '6.51 g', 40200, 'Blue topaz pear-drop necklace in 18K gold'),
  p('Green Amethyst Earrings', 'Earrings', 'green-amethyst-earrings', 'green-amethyst-earrings', 'Brilliantly cut natural green amethysts set in 18K yellow gold.', '32.1 ct', '0.880 g', '7.300 g', 27800, 'Pear-cut green amethyst earrings in 18K gold'),
  p('Emerald Necklace', 'Necklaces', 'emerald-necklace', 'emerald-necklace', 'Exquisite natural emeralds set in 18K yellow gold.', '7.05 ct', '2.60 g', '4.01 g', 56000, 'Emerald station necklace in 18K gold'),
  p('Ruby Earrings', 'Earrings', 'ruby-earrings', 'ruby-earrings', 'Crimson rubies set in 18K yellow gold.', '6.85 ct', '1.77 g', '3.14 g', 52000, 'Ruby hoop earrings in 18K gold beneath a green leaf'),
  p('Amethyst Cabochon Eternity Ring', 'Rings', 'amethyst-cabochon-eternity-ring', 'amethyst-cabochon-eternity-ring', 'Natural cabochon amethysts set in 18K yellow gold.', '9 ct', '1.13 g', '2.93 g', 24000, 'Amethyst cabochon eternity ring in 18K gold on carved stone', { pos: '100%' }),
  p('Amethyst & Citrine Earrings', 'Earrings', 'amethyst-citrine-earrings', 'amethyst-citrine-earrings', 'Natural amethyst and citrine double drops set in 18K yellow gold.', '15.45 ct (amethyst 6.80 ct, citrine 8.65 ct)', '1.30 g', '4.39 g', 24500, 'Amethyst and citrine double-drop earrings in 18K gold'),
  p('Amethyst Oval Pendant', 'Pendants', 'amethyst-oval-pendant', 'amethyst-oval-pendant', 'A natural oval amethyst set in carved 14K yellow gold.', '20 ct', '3 g', '8.04 g (without chain)', 45000, 'Oval amethyst pendant on a gold chain', { metal: '14K' }),
  p('Amethyst Pear Pendant', 'Pendants', 'amethyst-pear-pendant', 'amethyst-pear-pendant', 'A pear-shaped amethyst pendant set in 18K yellow gold.', '10.20 ct', '1.14 g', '3.18 g (without chain)', 24625, 'Pear-shaped amethyst pendant on a gold chain'),
  p('Amethyst & Rainbow Moonstone Eternity Ring', 'Rings', 'amethyst-rainbow-moonstone-eternity-ring', 'amethyst-rainbow-moonstone-eternity-ring', 'A blissful combination of natural amethyst and rainbow moonstones set in 18K yellow gold.', '5.13 ct', '1.12 g', '2.140 g', 24300, 'Amethyst and rainbow moonstone eternity ring in 18K gold', { pos: '100%' }),
  p('Aquamarine & Rainbow Moonstone Necklace', 'Necklaces', 'aquamarine-rainbow-moonstone-necklace', 'aquamarine-rainbow-moonstone-necklace', 'Natural aquamarine and rainbow moonstones set in 18K yellow gold.', '12.14 ct', '2.202 g', '4.630 g', 40000, 'Aquamarine and rainbow moonstone station necklace in 18K gold'),
  p('Blue Sapphire Eternity Band', 'Rings', 'blue-sapphire-eternity-band', 'blue-sapphire-eternity-band', 'A triple line of oval blue sapphires set in 18K yellow gold.', '8.8 ct', '1.55 g', '3.31 g', 51000, 'Triple-line blue sapphire eternity band in 18K gold'),
  p('Blue Topaz Hand Carved Pendant', 'Pendants', 'blue-topaz-hand-carved-pendant', 'blue-topaz-hand-carved-pendant', 'A beautifully hand-carved blue topaz pendant set in 18K yellow gold.', '34.54 ct', '0.838 g', '7.746 g (without chain)', 26500, 'Hand-carved blue topaz pendant on a gold collar'),
  p('Blue Topaz Marquis Earrings', 'Earrings', 'blue-topaz-marquis-earrings', 'blue-topaz-marquis-earrings', 'Royal marquis-cut blue topaz set in 18K yellow gold.', '7.30 ct', '0.83 g', '2.29 g', 18000, 'Marquis-cut blue topaz earrings in 18K gold against a leaf', { pos: '0%' }),
  p('Citrine Eternity Ring', 'Rings', 'citrine-cut-eternity-ring', 'citrine-cut-eternity-ring', 'Elegant natural citrines, cut and set in 18K yellow gold.', '4.81 ct', '1.079 g', '2.041 g', 21000, 'Cut citrine eternity ring in 18K gold on a stone block', { pos: '100%' }),
  p('Green Amethyst Elegance', 'Earrings', 'citrine-elegance', 'citrine-elegance', 'Brilliantly cut natural drops dangling from 18K yellow gold.', '28.71 ct', '0.549 g', '6.336 g', 17500, 'Pale faceted marquise drop earrings in 18K gold beneath a leaf'),
  p('Dazzling Citrine', 'Earrings', 'dazzling-citrine', 'dazzling-citrine', 'Elegant pear-shaped citrine earrings set in 18K yellow gold.', '6.45 ct', '0.53 g', '1.82 g', 14000, 'Pear-shaped citrine earrings on fine 18K gold chains'),
  p('Emerald Earrings', 'Earrings', 'emerald-earrings', 'emerald-earrings', 'One of our best sellers: natural emeralds set in 18K yellow gold.', '3.95 ct', '1.88 g', '2.67 g', 48000, 'Emerald hoop earrings in 18K gold beneath a palm leaf'),
  p('Emerald Eternity Band', 'Rings', 'emerald-eternity-band', 'emerald-eternity-band', 'A double line of oval emeralds set in 18K yellow gold.', '4.45 ct', '1.09 g', '1.980 g', 42172, 'Double-line emerald eternity band in 18K gold'),
  p('Fiery Opal Necklace', 'Necklaces', 'fiery-opal-necklace', 'fiery-opal-necklace', 'Natural opals with blue-green fire, set in 18K yellow gold.', '6.55 ct', '2.60 g', '3.91 g', 45000, 'Opal station necklace in 18K gold on carved stone'),
  p('Lucky Clover Pendant (with chain)', 'Pendants', 'lucky-clover', 'lucky-clover', 'Lemon topaz, blue topaz and green peridot set as a clover in 18K gold, bound to attract good luck.', '6.68 ct', '1.995 g', '3.331 g (with attached chain)', 35000, 'Three-stone clover pendant on a fine 18K gold chain'),
  p('Multi Sapphire Earrings', 'Earrings', 'multi-sapphire-earrings', 'multi-sapphire-earrings', 'Multi-coloured sapphires dazzling on chains of 18K yellow gold.', '5.95 ct', '1.21 g', '2.40 g', 24000, 'Multi-coloured sapphire chain earrings in 18K gold'),
  p('Multi Sapphire Eternity Band', 'Rings', 'multi-sapphire-eternity-band', 'multi-sapphire-eternity-band', 'Oval multi-coloured sapphires set in 18K yellow gold.', '6.20 ct', '1.19 g', '2.39 g', 32250, 'Multi-coloured oval sapphire eternity band in 18K gold'),
  p('Rainbow Moonstone Eternity Band', 'Rings', 'rainbow-moonstone-eternity-band', 'rainbow-moonstone-eternity-band', 'A triple line of beautiful rainbow moonstones in 18K yellow gold.', '6.6 ct', '2.09 g', '3.45 g', 59000, 'Triple-line rainbow moonstone eternity band in 18K gold'),
  p('Rainbow Moonstone Eternity Ring', 'Rings', 'rainbow-moonstone-eternity-ring', 'rainbow-moonstone-eternity-ring', 'Handpicked cut rainbow moonstones in an 18K yellow gold eternity ring.', '7.22 ct', '1.064 g', '2.508 g', 22000, 'Rainbow moonstone eternity ring in 18K gold'),
  p('Multi Sapphire Square Eternity Ring', 'Rings', 'square-multi-sapphire', 'square-multi-sapphire', 'A unique ring of square-cut multi-coloured sapphires set in 18K yellow gold.', '2.49 ct', '0.842 g', '1.34 g', 24000, 'Square-cut multi-coloured sapphire eternity ring in 18K gold'),
  p('Tanzanite Pendant', 'Pendants', 'tanzanite-pendant', 'tanzanite-pendant', 'A unique natural tanzanite cabochon set in 18K yellow gold.', '28.26 ct', '0.833 g', '6.485 g (without chain)', 38000, 'Tanzanite cabochon pendant on a gold chain'),
  p('Tanzanite & Rainbow Moonstone Eternity Ring', 'Rings', 'tanzanite-rainbow-moonstone-eternity-ring', 'tanzanite-rainbow-moonstone-eternity-ring', 'Natural tanzanite and rainbow moonstones in an 18K yellow gold eternity ring.', '4.450 ct', '1.327 g', '2.217 g', 27500, 'Tanzanite and rainbow moonstone eternity ring in 18K gold'),
  p('Tourmaline Cabochon Eternity Band', 'Rings', 'tourmaline-cabochon-eternity-band', 'tourmaline-cabochon-eternity-band', 'Round multicolour tourmaline cabochons set in 18K yellow gold.', '7.5 ct', '1.56 g', '3.06 g', 37000, 'Multicolour tourmaline cabochon eternity band in 18K gold'),
  p('Tourmaline Eternity Band', 'Rings', 'tourmaline-cut-eternity-band', 'tourmaline-cut-eternity-band', 'A double line of multicolour tourmalines set in 18K yellow gold.', '4.7 ct', '1 g', '1.94 g', 26000, 'Double-line multicolour tourmaline eternity band in 18K gold'),
  p('Tourmaline Eternity Ring', 'Rings', 'tourmaline-eternity-ring', 'tourmaline-eternity-ring', 'Natural multicolour tourmalines set in 18K yellow gold.', '5.20 ct', '0.83 g', '1.93 g', 19500, 'Multicolour tourmaline eternity ring in 18K gold', { pos: '100%' }),
  p('Turquoise Eternity Band', 'Rings', 'turquoise-eternity-band', 'turquoise-eternity-band', 'A triple line of round turquoise cabochons with a unique hue, set in 18K yellow gold.', '9.4 ct', '1.97 g', '3.85 g', 59875, 'Triple-line turquoise eternity band in 18K gold')
];

export const categories = [
  { key: 'Rings', name: 'RINGS', href: 'rings/', img: 'amethyst-eternity-ring', alt: 'Amethyst eternity ring on carved stone' },
  { key: 'Earrings', name: 'EARRINGS', href: 'earrings/', img: 'blue-topaz-marquise-earrings', alt: 'Blue topaz marquise earrings against a leaf' },
  { key: 'Necklaces', name: 'NECKLACES', href: 'necklaces/', img: 'ruby-necklace', alt: 'Ruby station necklace in gold' },
  { key: 'Pendants', name: 'PENDANTS', href: 'pendants/', img: 'blue-topaz-pendant', alt: 'Blue topaz pendant on a gold collar' }
];

const ic = {
  ship: 'M3 7h11v9H3zM14 10h4l3 3v3h-7M7 19a2 2 0 1 0 0-.01M17 19a2 2 0 1 0 0-.01',
  hand: 'M12 3l2.5 5 5.5.8-4 3.9.9 5.5-4.9-2.6-4.9 2.6.9-5.5-4-3.9 5.5-.8z',
  gem: 'M6 3h12l3 6-9 12L3 9zM3 9h18M9 3l3 6 3-6M12 21L9 9M12 21l3-12',
  cal: 'M4 6h16v14H4zM4 10h16M8 3v5M16 3v5M9 15l2 2 4-4',
  swap: 'M4 9h13l-3-3M20 15H7l3 3',
  store: 'M4 10l1-5h14l1 5M4 10h16v10H4zM9 20v-5h6v5',
  chat: 'M4 5h16v11H8l-4 4z'
};

export const services = [
  { title: 'COMPLIMENTARY SHIPPING', copy: 'Free delivery on all orders.', icon: ic.ship },
  { title: 'HANDCRAFTED', copy: 'Every piece is 100% handmade by skilled craftsmen.', icon: ic.hand },
  { title: 'HALLMARKED &amp; CERTIFIED', copy: 'BIS hallmarked gold with lab-certified gemstones and diamonds.', icon: ic.gem },
  { title: 'BY APPOINTMENT', copy: 'A private viewing at our boutique, or in-store pickup.', icon: ic.cal }
];

export const servicesAll = [
  { title: 'COMPLIMENTARY SHIPPING', copy: 'Free delivery on all orders.', icon: ic.ship },
  { title: 'HANDCRAFTED', copy: 'Every product is 100% handmade.', icon: ic.hand },
  { title: 'EXCHANGE &amp; RETURNS', copy: 'A clear exchange and return policy, so you can buy with confidence.', icon: ic.swap },
  { title: 'HALLMARKED &amp; CERTIFIED', copy: 'BIS hallmarked gold and certified diamonds.', icon: ic.gem },
  { title: 'IN-STORE PICKUP', copy: 'Collect your order from our boutique at the Taj President.', icon: ic.store },
  { title: 'BOOK AN APPOINTMENT', copy: 'Reserve a private visit to view the collection.', icon: ic.cal }
];

export const boutiqueServices = [
  { title: 'PRIVATE VIEWINGS', copy: 'Reserve time with us to see and try pieces in person.', icon: ic.cal },
  { title: 'IN-STORE PICKUP', copy: 'Order with us and collect from the boutique.', icon: ic.store },
  { title: 'ENQUIRIES', copy: 'Ask about any piece by phone or WhatsApp.', icon: ic.chat },
  { title: 'EXCHANGE &amp; RETURNS', copy: 'Handled with care, in person or by post.', icon: ic.swap }
];

export const collections = [
  { id: 'art-deco', num: '01 · EUROPEAN · ART DECO', title: 'Art Deco', dir: 'row', img: 'art-deco-diamond-feather-earrings', alt: 'Art Deco diamond feather earrings on textured earth', copy: 'Born in 1920s Paris — clean geometry and pavé brilliance, made modern and light enough to wear often.', href: 'boutique/#appointment', cta: 'BOOK A VIEWING' },
  { id: 'victorian', num: '02 · EUROPEAN · VICTORIAN', title: 'Victorian', dir: 'row-reverse', img: 'victorian-turquoise-diamond-ring', alt: 'Victorian turquoise ring with a diamond halo', copy: 'The romance of 19th-century England — rare gemstones and Polki diamonds in heirloom silhouettes.', href: 'boutique/#appointment', cta: 'BOOK A VIEWING' },
  { id: 'indo-western', num: '03 · EVERYDAY', title: 'Indo-Western', dir: 'row', img: 'blue-topaz-marquise-earrings', alt: 'Blue topaz marquise earrings against a leaf', copy: 'Our lightweight collection — European-inspired gemstone jewellery in gold, made to be worn every day.', href: 'everyday/', cta: 'SHOP EVERYDAY' },
  { id: 'gemstones', num: '04 · GEMSTONES', title: 'Gemstones', dir: 'row-reverse', img: 'blue-sapphire-diamond-ring', alt: 'Blue sapphire ring with diamond shoulders on gold silk', copy: 'Precious stones in contemporary designs — sapphires, emeralds and rubies, each chosen for its colour and fire.', href: 'rings/', cta: 'SHOP GEMSTONE RINGS' },
  { id: 'temple-gold', num: '05 · TEMPLE GOLD', title: 'Temple Gold', dir: 'row', img: 'temple-gold-ganesha-ring', alt: 'Sculpted Temple Gold Ganesha ring on dark stone', copy: 'Gold designs inspired by the temples of South India — sculpted deities, carved motifs and the warm glow of gold.', href: 'boutique/#appointment', cta: 'BOOK A VIEWING' }
];

export const values = [
  { num: '01', title: 'EXQUISITE', copy: 'Rare gemstones and fine detail in every setting.' },
  { num: '02', title: 'CHIC', copy: 'European design, made to be worn every day.' },
  { num: '03', title: 'HANDCRAFTED', copy: 'Every product is made by hand by skilled craftsmen.' },
  { num: '04', title: 'ASSURED', copy: 'BIS hallmarked gold, lab-certified gemstones and diamonds.' }
];

export const instagram = [
  { img: 'red-gemstone-flower-ring', alt: 'Red gemstone flower ring in gold', href: 'https://www.instagram.com/reel/C4JCVBRSBdI/', tags: ['rings'] },
  { img: 'red-gemstone-hoop-earrings', alt: 'Red gemstone hoop earrings beneath a green leaf', href: 'https://www.instagram.com/p/C4QosyrS2bU/', tags: ['earrings'] },
  { img: 'gold-twist-bangle', alt: 'Gold twist bangle with purple and amber stones', href: 'https://www.instagram.com/reel/C3-O6DQt40Z/', tags: ['everyday'] },
  { img: 'gemstone-band-ring', alt: 'Milky gemstone band ring on carved stone', href: 'https://www.instagram.com/p/C37gWxGykH-/', tags: ['rings'] },
  { img: 'amber-marquise-pendant', alt: 'Amber marquise pendant on a fine chain', href: 'https://www.instagram.com/p/C35cF6_SFh8/', tags: ['pendants', 'necklaces'] },
  { img: 'golden-yellow-gemstone-ring', alt: 'Golden-yellow gemstone ring', href: 'https://www.instagram.com/reel/C4fr5AXSNVx/', tags: ['rings'] },
  { img: 'marquise-diamond-gold-ring', alt: 'Sculptural gold ring with marquise diamonds', href: 'https://www.instagram.com/p/C4no5c9oCj_/', tags: ['rings', 'collections'] },
  { img: 'gemstone-eternity-band-palm', alt: 'Gemstone eternity band among stones and palm leaves', href: 'https://www.instagram.com/p/C2opNTtoYWR/', tags: ['rings', 'everyday'] }
];

export const faqs = [
  ['Where is Evakala located?', 'Our flagship store is in Mumbai, at the lobby level of the Taj President (IHCL SeleQtions), 90 Cuffe Parade, Mumbai 400005.'],
  ['What makes Evakala different?', 'We are committed to customer satisfaction, with BIS hallmarked gold and lab-certified gemstones and diamonds. Our craftsmen strive for perfection in every piece while keeping up with the latest trends.'],
  ['How long does delivery take?', 'Delivery is complimentary anywhere in India. Orders take 1–2 days to dispatch, and delivery usually takes between 2 and 7 days depending on your pincode.'],
  ['How does in-store pickup work?', 'You can choose a piece and collect it from the Evakala store. Contact us on WhatsApp or write to contact@evakala.com to arrange your pickup.'],
  ['Can I customise a piece?', 'Yes, we are happy to help with your design requirements. Email contact@evakala.com or call +91 98207 32852 or +91 98220 29142.'],
  ['Do you offer trials of customised orders?', 'Yes, trials of customised orders are available at our store in Mumbai. Call +91 98207 32852 or email contact@evakala.com.'],
  ['What if my piece does not fit?', 'Write to contact@evakala.com or call +91 98207 32852. We offer one free re-sizing within 15 days of delivery; you pay only the delivery charge to and fro.'],
  ['Why has the price of a design changed?', 'We update our prices when there is a noticeable change in the rate of gold or the other precious materials used in a design. Prices may go down as well as up.'],
  ['What if there is a problem with my purchase?', 'If your piece is damaged in transit or has a manufacturing defect, we will repair it for free and pay for the shipping too. Call +91 98207 32852 or +91 98220 29142, or email us, within 48 hours of receiving it.'],
  ['Can I buy a piece that is sold out?', 'Yes. We may have more pieces at our flagship store, and if not we can make the piece for you. Delivery may take 10–15 days.']
];

// Old evakala.com addresses, forwarded to their new homes.
export const redirects = {
  'shop': 'everyday/', 'our-story': 'the-house/', 'contact': 'boutique/#contact', 'book-online': 'boutique/#appointment',
  'service-page/in-store-appointment-booking': 'boutique/#appointment', 'art-deco': 'collections/#art-deco',
  'victorian': 'collections/#victorian', 'temple-gold': 'collections/#temple-gold', 'general-1': 'collections/#gemstones',
  'storepolicies': 'store-policy/', 'termsandconditions': 'terms-and-conditions/'
};
