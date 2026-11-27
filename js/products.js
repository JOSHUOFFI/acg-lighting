const image = path => `assets/images/${path}`;
const categories = [
  {name:'Chandeliers', slug:'chandeliers', image:image('products/chandelier-crystal.webp'), alt:'Close detail of a crystal chandelier with faceted glass', count:'Statement pieces'},
  {name:'Pendant Lights', slug:'pendant-lights', image:image('categories/pendant-lights.webp'), alt:'Three modern pendant fixtures above a kitchen island', count:'A softer focus'},
  {name:'Ceiling Lights', slug:'ceiling-lights', image:image('categories/ceiling-lights.webp'), alt:'Recessed ceiling spotlights in a contemporary installation', count:'Beautiful overhead'},
  {name:'LED Bulbs', slug:'led-bulbs', image:image('products/led-bulb.webp'), alt:'Warm filament LED bulb on a neutral background', count:'Everyday essentials'},
  {name:'Rope & Strip Lights', slug:'rope-strip-lights', image:image('categories/led-strip-lighting.webp'), alt:'Architectural accent strip lighting along a modern interior', count:'Create an atmosphere'},
  {name:'Wall Lights', slug:'wall-lights', image:image('products/wall-sconce.webp'), alt:'Geometric wall sconce casting warm light on a textured wall', count:'Layers of light'},
  {name:'Electrical Accessories', slug:'electrical-accessories', image:image('products/switch-socket.webp'), alt:'Contemporary black wall switch and electrical socket', count:'The finishing details'},
  {name:'Outdoor Lighting', slug:'outdoor-lighting', image:image('categories/outdoor-lighting.webp'), alt:'Exterior wall light illuminating a modern facade', count:'Light beyond the walls'}
];
// All products and prices below are demonstrations; none are verified ACG Lightning prices or stock.
const products = [
  {name:'Aurelia Crystal Chandelier',category:'Chandeliers',price:285000,image:image('products/chandelier-crystal.webp'),alt:'Faceted crystal detail of a chandelier'},
  {name:'Forma Brass Pendant',category:'Pendant Lights',price:68000,image:image('categories/pendant-lights.webp'),alt:'Pendant lights above a kitchen island'},
  {name:'Halo Recessed Ceiling Light',category:'Ceiling Lights',price:42000,image:image('categories/ceiling-lights.webp'),alt:'Recessed ceiling spotlight installation'},
  {name:'Warm Glow LED Bulb · 9W',category:'LED Bulbs',price:4500,image:image('products/led-bulb.webp'),alt:'Amber filament LED bulb'},
  {name:'Ambient LED Strip · 5m',category:'Rope & Strip Lights',price:18500,image:image('categories/led-strip-lighting.webp'),alt:'Linear LED accent lighting detail'},
  {name:'Arc Wall Sconce',category:'Wall Lights',price:32000,image:image('products/wall-sconce.webp'),alt:'Warm geometric wall sconce'},
  {name:'Luma Switch & Socket Set',category:'Electrical Accessories',price:12500,image:image('products/switch-socket.webp'),alt:'Black electrical wall switch and socket'},
  {name:'Courtyard Outdoor Lantern',category:'Outdoor Lighting',price:56000,image:image('categories/outdoor-lighting.webp'),alt:'Outdoor fixture illuminating an exterior wall'}
];
const naira = value => `₦${value.toLocaleString('en-NG')}`;
const categoryGrid = document.querySelector('#category-grid');
if (categoryGrid) categoryGrid.innerHTML = categories.map(item => `<a class="category-card" id="${item.slug}" href="products.html#${item.slug}"><img src="${item.image}" alt="${item.alt}" loading="lazy"><span>${item.name}<small>${item.count} ↗</small></span></a>`).join('');
const productGrid = document.querySelector('#product-grid');
if (productGrid) productGrid.innerHTML = products.map(item => {
  const slug = item.category.toLowerCase().replaceAll(' & ', '-').replaceAll(' ', '-');
  return `<article class="product-card" id="${slug}"><div class="product-photo"><img src="${item.image}" alt="${item.alt}" loading="lazy"><span class="product-tag">Illustrative</span></div><div class="product-info"><h3>${item.name}</h3><p>${item.category}</p><span class="product-price">${naira(item.price)}</span><a class="product-enquire" href="contact.html#enquiry">Enquire ↗</a></div></article>`;
}).join('');
