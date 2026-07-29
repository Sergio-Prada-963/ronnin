/* Placeholder catalog — replace with real product data later */
const PRODUCTS = [
  {
    id: 'ronin-hoodie-black',
    name: 'Ronin Hoodie',
    category: 'Hoodies',
    price: 79.90,
    oldPrice: 96.00,
    icon: 'hoodie',
    badge: 'Nuevo',
    colors: ['#0A0A0A', '#E31C34', '#FFFFFF'],
    sizes: ['S', 'M', 'L', 'XL'],
    desc: 'Hoodie oversize de algodón pesado con estampado minimalista inspirado en el camino del samurái errante. Corte relajado, capucha forrada y bolsillo canguro reforzado.'
  },
  {
    id: 'sakura-drift-tee',
    name: 'Sakura Drift Tee',
    category: 'Camisetas',
    price: 34.90,
    icon: 'tee',
    colors: ['#FFFFFF', '#0A0A0A'],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    desc: 'Camiseta de corte recto en algodón 220gsm con gráfico de pétalos de sakura cayendo en tinta monocromática. Serigrafía de alta durabilidad.'
  },
  {
    id: 'neo-kitsune-jacket',
    name: 'Neo Kitsune Jacket',
    category: 'Chaquetas',
    price: 149.00,
    badge: 'Bestseller',
    icon: 'jacket',
    colors: ['#0A0A0A'],
    sizes: ['M', 'L', 'XL'],
    desc: 'Chaqueta técnica bomber con detalles reflectantes y bordado de zorro místico en la espalda. Forro interior acolchado para clima frío.'
  },
  {
    id: 'oni-mask-crewneck',
    name: 'Oni Mask Crewneck',
    category: 'Hoodies',
    price: 69.90,
    icon: 'crewneck',
    colors: ['#0A0A0A', '#E31C34'],
    sizes: ['S', 'M', 'L', 'XL'],
    desc: 'Crewneck grueso con gráfico frontal de máscara oni estilizada. Costuras reforzadas y puños acanalados dobles.'
  },
  {
    id: 'katana-cargo-pants',
    name: 'Katana Cargo Pants',
    category: 'Pantalones',
    price: 89.90,
    icon: 'cargo',
    colors: ['#0A0A0A', '#6B6B6B'],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    desc: 'Pantalón cargo técnico con bolsillos multifuncionales, cintas ajustables en tobillo y tejido ripstop resistente al desgaste.'
  },
  {
    id: 'shadow-bomber',
    name: 'Shadow Ninja Bomber',
    category: 'Chaquetas',
    price: 134.90,
    oldPrice: 159.00,
    icon: 'bomber',
    badge: 'Oferta',
    colors: ['#0A0A0A'],
    sizes: ['M', 'L', 'XL'],
    desc: 'Bomber ligera con cierre asimétrico y línea de acento en rojo carmesí. Ideal para looks urbanos nocturnos.'
  },
  {
    id: 'dragon-ink-tee',
    name: 'Dragon Ink Tee',
    category: 'Camisetas',
    price: 36.90,
    icon: 'tee',
    colors: ['#0A0A0A', '#FFFFFF'],
    sizes: ['S', 'M', 'L', 'XL'],
    desc: 'Camiseta con gráfico de dragón trazado en técnica sumi-e sobre la espalda completa. Algodón peinado suave.'
  },
  {
    id: 'moonlight-samurai-hoodie',
    name: 'Moonlight Samurai Hoodie',
    category: 'Hoodies',
    price: 84.90,
    badge: 'Nuevo',
    icon: 'hoodie',
    colors: ['#FFFFFF', '#0A0A0A'],
    sizes: ['S', 'M', 'L', 'XL'],
    desc: 'Hoodie premium con bordado de silueta de samurái bajo la luna llena. Tejido french terry de alto gramaje.'
  },
  {
    id: 'inkwave-tee',
    name: 'Inkwave Tee',
    category: 'Camisetas',
    price: 32.90,
    icon: 'tee',
    colors: ['#0A0A0A'],
    sizes: ['XS', 'S', 'M', 'L'],
    desc: 'Camiseta gráfica con ola estilo ukiyo-e reinterpretada en línea minimalista roja sobre negro.'
  },
  {
    id: 'street-samurai-cap',
    name: 'Street Samurai Cap',
    category: 'Accesorios',
    price: 24.90,
    icon: 'cap',
    colors: ['#0A0A0A', '#E31C34'],
    sizes: ['Única'],
    desc: 'Gorra estructurada de 6 paneles con bordado minimalista y cierre trasero ajustable.'
  },
  {
    id: 'oni-tote-bag',
    name: 'Oni Tote Bag',
    category: 'Accesorios',
    price: 19.90,
    icon: 'tote',
    colors: ['#0A0A0A'],
    sizes: ['Única'],
    desc: 'Tote bag de lona resistente con gráfico oni serigrafiado. Ideal para el día a día.'
  },
  {
    id: 'ronin-cargo-shorts',
    name: 'Ronin Cargo Shorts',
    category: 'Pantalones',
    price: 54.90,
    icon: 'shorts',
    colors: ['#0A0A0A', '#6B6B6B'],
    sizes: ['S', 'M', 'L', 'XL'],
    desc: 'Shorts cargo técnicos con bolsillos laterales y ajuste regulable en cintura. Tejido ligero transpirable.'
  }
];

const CATEGORIES = [
  { name: 'Hoodies', icon: 'hoodie' },
  { name: 'Camisetas', icon: 'tee' },
  { name: 'Chaquetas', icon: 'jacket' },
  { name: 'Accesorios', icon: 'cap' }
];
