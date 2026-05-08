require('dotenv').config({ path: require('path').join(__dirname, '../.env') });
const mongoose = require('mongoose');
const User    = require('../models/User');
const Product = require('../models/Product');
const Order   = require('../models/Order');

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/gearshop';

const users = [
  {
    name: 'Admin GearShop',
    email: 'admin@gearshop.com',
    password: 'Admin1234!',
    role: 'admin',
    phone: '+34 600 000 001',
  },
  {
    name: 'Carlos Gamer',
    email: 'user@gearshop.com',
    password: 'User1234!',
    role: 'user',
    phone: '+34 600 000 002',
    address: { street: 'Carrer de la Pau 12', city: 'Barcelona', zip: '08001', country: 'Spain' },
  },
];

const products = [
  {
    name: 'Logitech G502 X PLUS',
    description: 'Ratón gaming inalámbrico con sensor HERO 25K, 25.600 DPI y 13 botones programables. Diseño ergonómico con pesos ajustables. Hasta 130 horas de batería.',
    price: 149.99,
    category: 'mouse',
    brand: 'Logitech',
    stock: 45,
    images: ['https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400'],
    rating: 4.8,
    reviewCount: 312,
    featured: true,
  },
  {
    name: 'Razer DeathAdder V3 HyperSpeed',
    description: 'Ratón gaming ultraligero de solo 71g con sensor Focus Pro 30K. Tecnología HyperSpeed inalámbrica con latencia ultra-baja. Duración de batería de 300 horas.',
    price: 99.99,
    category: 'mouse',
    brand: 'Razer',
    stock: 38,
    images: ['https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=400'],
    rating: 4.7,
    reviewCount: 198,
    featured: true,
  },
  {
    name: 'SteelSeries Rival 650 Quantum',
    description: 'Ratón gaming dual-sensor con sensor TrueMove3+ y sensor de profundidad para tracking elevado. Peso totalmente personalizable (96–124g). Carga rápida.',
    price: 79.99,
    category: 'mouse',
    brand: 'SteelSeries',
    stock: 22,
    images: ['https://images.unsplash.com/photo-1563770660941-20978e870e26?w=400'],
    rating: 4.5,
    reviewCount: 87,
  },
  {
    name: 'Glorious Model O Pro',
    description: 'Ratón gaming ultraligero con diseño honeycomb de 55g. Sensor 26K DPI, switches Kailh con 80M de clicks de vida útil. Cable trenzado flexible Ascended.',
    price: 59.99,
    category: 'mouse',
    brand: 'Glorious',
    stock: 60,
    images: ['https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=400'],
    rating: 4.6,
    reviewCount: 143,
  },
  {
    name: 'Razer BlackWidow V4 Pro',
    description: 'Teclado gaming mecánico inalámbrico con switches Razer Yellow (silenciosos) o Green (táctiles). Iluminación RGB Chroma por tecla. Reposamuñecas magnético incluido.',
    price: 229.99,
    category: 'keyboard',
    brand: 'Razer',
    stock: 18,
    images: ['https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=400'],
    rating: 4.7,
    reviewCount: 256,
    featured: true,
  },
  {
    name: 'Corsair K100 RGB',
    description: 'Teclado gaming mecánico tenkeyless con switches OPX óptico-mecánicos a 45g de actuación. Rueda de control AXON de acceso rápido. Hasta 4.000Hz de pollingrate.',
    price: 199.99,
    category: 'keyboard',
    brand: 'Corsair',
    stock: 14,
    images: ['https://images.unsplash.com/photo-1595225476474-87563907a212?w=400'],
    rating: 4.8,
    reviewCount: 189,
    featured: true,
  },
  {
    name: 'Keychron Q3 Pro',
    description: 'Teclado mecánico TKL inalámbrico de aluminio mecanizado CNC. Compatible con switches hot-swap. Junta de silicona gasket mount para sonido premium. Batería 4000mAh.',
    price: 169.99,
    category: 'keyboard',
    brand: 'Keychron',
    stock: 29,
    images: ['https://images.unsplash.com/photo-1616588589676-62b3bd4ff6d2?w=400'],
    rating: 4.9,
    reviewCount: 421,
  },
  {
    name: 'ASUS ROG Falchion Ace',
    description: 'Teclado gaming 65% con switches ROG NX Red linear. Panel táctil en el lateral izquierdo. Iluminación Aura Sync RGB. Polling rate 8.000Hz con cable USB-C.',
    price: 139.99,
    category: 'keyboard',
    brand: 'ASUS ROG',
    stock: 33,
    images: ['https://images.unsplash.com/photo-1601445638532-57b72b61b04a?w=400'],
    rating: 4.6,
    reviewCount: 112,
  },
  {
    name: 'SteelSeries Arctis Nova Pro Wireless',
    description: 'Auriculares gaming inalámbricos con sistema de doble batería intercambiable. DAC de alta resolución, cancelación activa de ruido ClearCast Gen 2. Compatibilidad multiplataforma.',
    price: 349.99,
    category: 'headset',
    brand: 'SteelSeries',
    stock: 12,
    images: ['https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400'],
    rating: 4.8,
    reviewCount: 334,
    featured: true,
  },
  {
    name: 'HyperX Cloud Alpha Wireless',
    description: 'Auriculares gaming inalámbricos con hasta 300 horas de batería. Controladores duales de cámara dividida de 50mm. Micrófono extraíble con cancelación de ruido.',
    price: 179.99,
    category: 'headset',
    brand: 'HyperX',
    stock: 25,
    images: ['https://images.unsplash.com/photo-1583394838336-acd977736f90?w=400'],
    rating: 4.7,
    reviewCount: 278,
  },
  {
    name: 'Razer BlackShark V2 Pro',
    description: 'Auriculares gaming inalámbricos con drivers TriForce Titanium 50mm. Tecnología THX Spatial Audio. Micrófono desmontable HyperClear SuperCardioid. 70h de batería.',
    price: 199.99,
    category: 'headset',
    brand: 'Razer',
    stock: 19,
    images: ['https://images.unsplash.com/photo-1546435770-a3e736c2b9e4?w=400'],
    rating: 4.6,
    reviewCount: 201,
  },
  {
    name: 'Corsair HS80 RGB Wireless',
    description: 'Auriculares gaming inalámbricos con tecnología Slipstream. Controladores de 50mm con ecualizador de 3 bandas. Micrófono omnidireccional abatible. 20h de batería.',
    price: 129.99,
    category: 'headset',
    brand: 'Corsair',
    stock: 31,
    images: ['https://images.unsplash.com/photo-1524678606370-a47ad25cb82a?w=400'],
    rating: 4.5,
    reviewCount: 156,
  },
  {
    name: 'Secretlab Titan Evo 2022',
    description: 'Silla gaming con estructura de acero reforzado y espuma fría de alta densidad. Soporte lumbar integrado magnético. Reposacabezas de 4D. Ruedas de nailon de 65mm. Certificado BIFMA.',
    price: 549.99,
    category: 'chair',
    brand: 'Secretlab',
    stock: 8,
    images: ['https://images.unsplash.com/photo-1586105251261-72a756497a11?w=400'],
    rating: 4.9,
    reviewCount: 892,
    featured: true,
  },
  {
    name: 'DXRacer Formula Series',
    description: 'Silla gaming con estructura de acero soldado y tapizado PU premium. Inclinación hasta 135°, reposabrazos 3D. Almohadas de cuello y lumbar incluidas. Soporte hasta 100kg.',
    price: 299.99,
    category: 'chair',
    brand: 'DXRacer',
    stock: 15,
    images: ['https://images.unsplash.com/photo-1593640408182-31c228f00b4e?w=400'],
    rating: 4.4,
    reviewCount: 543,
  },
  {
    name: 'Noblechairs HERO TX',
    description: 'Silla gaming con tejido transpirable cold-foam de doble densidad. Reposabrazos 4D, inclinación hasta 135°. Estructura de acero reforzado. Ideal para sesiones largas.',
    price: 429.99,
    category: 'chair',
    brand: 'Noblechairs',
    stock: 6,
    images: ['https://images.unsplash.com/photo-1598550476439-6847ef8unden?w=400'],
    rating: 4.7,
    reviewCount: 234,
  },
  {
    name: 'ASUS ROG Swift PG279QM',
    description: 'Monitor gaming 27" IPS QHD (2560x1440) a 240Hz con 1ms GTG. Compatible NVIDIA G-Sync Ultimate y ELMB-Sync. HDR 600, 99% sRGB. Diseño sin marco en 3 lados.',
    price: 799.99,
    category: 'monitor',
    brand: 'ASUS ROG',
    stock: 9,
    images: ['https://images.unsplash.com/photo-1616763355603-9755a640a287?w=400'],
    rating: 4.8,
    reviewCount: 167,
    featured: true,
  },
  {
    name: 'LG UltraGear 27GP850-B',
    description: 'Monitor gaming 27" Nano IPS QHD a 165Hz (180Hz OC). Tiempo de respuesta 1ms GtG. AMD FreeSync Premium Pro y G-Sync Compatible. HDR 400, 98% DCI-P3.',
    price: 399.99,
    category: 'monitor',
    brand: 'LG',
    stock: 16,
    images: ['https://images.unsplash.com/photo-1547119957-637f8679db1e?w=400'],
    rating: 4.7,
    reviewCount: 298,
  },
  {
    name: 'Samsung Odyssey G7 32"',
    description: 'Monitor gaming 32" VA QHD curvo (1000R) a 240Hz. Tiempo de respuesta 1ms. QLED con 95% DCI-P3. AMD FreeSync Premium Pro y G-Sync Compatible. HDR 600.',
    price: 549.99,
    category: 'monitor',
    brand: 'Samsung',
    stock: 11,
    images: ['https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=400'],
    rating: 4.6,
    reviewCount: 213,
  },
  {
    name: 'HyperX Alloy Origins 60',
    description: 'Teclado gaming mecánico 60% con switches HyperX Red o Aqua. Estructura de aluminio avión, teclas PBT Double-Shot. Iluminación RGB por tecla. Cable USB-C desmontable.',
    price: 89.99,
    category: 'keyboard',
    brand: 'HyperX',
    stock: 42,
    images: ['https://images.unsplash.com/photo-1561140837-b8ca68a2f4fb?w=400'],
    rating: 4.5,
    reviewCount: 178,
  },
  {
    name: 'Elgato Stream Deck MK.2',
    description: 'Controlador de stream con 15 teclas LCD personalizables. Integración con OBS, Twitch, YouTube y más de 400 aplicaciones. Soporte inclinado ajustable. USB-C.',
    price: 149.99,
    category: 'accessory',
    brand: 'Elgato',
    stock: 27,
    images: ['https://images.unsplash.com/photo-1593508512255-86ab42a8e620?w=400'],
    rating: 4.8,
    reviewCount: 567,
  },
  {
    name: 'Razer Firefly V2 Pro',
    description: 'Alfombrilla gaming RGB con iluminación perimetral de 19 zonas Chroma. Superficie micro-texturizada de control. USB con carga pass-through. Tamaño XL: 355x255mm.',
    price: 59.99,
    category: 'accessory',
    brand: 'Razer',
    stock: 55,
    images: ['https://images.unsplash.com/photo-1591488320449-011701bb6704?w=400'],
    rating: 4.4,
    reviewCount: 89,
  },
];

async function seed() {
  await mongoose.connect(MONGO_URI);
  console.log('Connected to MongoDB');

  await Promise.all([
    User.deleteMany({}),
    Product.deleteMany({}),
    Order.deleteMany({}),
  ]);
  console.log('Collections cleared');

  const createdUsers = await User.create(users);
  console.log(`Created ${createdUsers.length} users`);

  const createdProducts = await Product.create(products);
  console.log(`Created ${createdProducts.length} products`);

  // Sample order for the regular user
  const regularUser = createdUsers.find((u) => u.role === 'user');
  const [p1, p2] = createdProducts;

  await Order.create({
    user: regularUser._id,
    items: [
      { product: p1._id, name: p1.name, price: p1.price, quantity: 1, image: p1.images[0] || '' },
      { product: p2._id, name: p2.name, price: p2.price, quantity: 2, image: p2.images[0] || '' },
    ],
    shippingAddress: {
      name: regularUser.name,
      street: 'Carrer de la Pau 12',
      city: 'Barcelona',
      zip: '08001',
      country: 'Spain',
    },
    total: Math.round((p1.price + p2.price * 2) * 100) / 100,
    status: 'delivered',
    paymentMethod: 'card',
    paymentStatus: 'paid',
  });
  console.log('Sample order created');

  console.log('\nSeed completed successfully!');
  console.log('Admin  → admin@gearshop.com  / Admin1234!');
  console.log('User   → user@gearshop.com   / User1234!');

  await mongoose.disconnect();
}

seed().catch((err) => {
  console.error('Seed failed:', err);
  process.exit(1);
});
