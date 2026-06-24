import type { Product, ProductColor } from '@/types'

const placeholder = (name: string, index: number, color: string = '0F172A', textColor: string = 'FFFFFF') =>
  `https://placehold.co/600x800/${color}/${textColor}?text=${encodeURIComponent(name)}+${index}`

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
}

function makeProduct(
  id: string,
  name: string,
  brandId: string,
  brandName: string,
  description: string,
  category: Product['category'],
  subcategory: string,
  price: number,
  rating: number,
  reviewCount: number,
  colors: ProductColor[],
  sizes: string[],
  gender: Product['gender'],
  material: string,
  sustainability: boolean,
  tags: string[],
  opts?: {
    originalPrice?: number
    isNew?: boolean
    isBestSeller?: boolean
    inStock?: boolean
    createdAt?: string
  }
): Product {
  const slug = slugify(name)
  const baseName = name.length > 20 ? name.substring(0, 20) : name
  const imageColors = ['0F172A', '1E40AF', '059669', 'F59E0B']
  const images = colors.map((c, i) =>
    placeholder(baseName, i + 1, c.hex.replace('#', ''), 'FFFFFF')
  )
  while (images.length < 3) {
    images.push(placeholder(baseName, images.length + 1, imageColors[images.length], 'FFFFFF'))
  }

  return {
    id,
    name,
    slug,
    brandId,
    brandName,
    description,
    category,
    subcategory,
    price,
    originalPrice: opts?.originalPrice,
    rating,
    reviewCount,
    images: images.slice(0, 4),
    colors,
    sizes,
    gender,
    material,
    sustainability,
    isNew: opts?.isNew ?? false,
    isBestSeller: opts?.isBestSeller ?? false,
    tags,
    inStock: opts?.inStock ?? true,
    createdAt: opts?.createdAt ?? '2025-01-15T10:00:00Z',
  }
}

// Helper for shoe sizes
const shoeSizes = (start: number = 7, end: number = 12): string[] =>
  Array.from({ length: end - start + 1 }, (_, i) => String(start + i))

// Helper for clothing sizes
const clothingSizes = ['S', 'M', 'L', 'XL', 'XXL']
const clothingSizesShort = ['S', 'M', 'L', 'XL']

// Reusable color sets
const blackWhite: ProductColor[] = [
  { name: 'Black', hex: '#0F172A' },
  { name: 'White', hex: '#F8FAFC' },
]
const blackWhiteNavy: ProductColor[] = [
  { name: 'Black', hex: '#0F172A' },
  { name: 'White', hex: '#F8FAFC' },
  { name: 'Navy', hex: '#1E3A5F' },
]
const brownTan: ProductColor[] = [
  { name: 'Brown', hex: '#6B4423' },
  { name: 'Tan', hex: '#D2B48C' },
  { name: 'Black', hex: '#0F172A' },
]
const multiShoe: ProductColor[] = [
  { name: 'Black', hex: '#0F172A' },
  { name: 'Navy', hex: '#1E3A5F' },
  { name: 'Burgundy', hex: '#800020' },
  { name: 'Tan', hex: '#D2B48C' },
]
const outdoorColors: ProductColor[] = [
  { name: 'Forest Green', hex: '#228B22' },
  { name: 'Navy', hex: '#1E3A5F' },
  { name: 'Black', hex: '#0F172A' },
]
const clothingColors: ProductColor[] = [
  { name: 'Black', hex: '#0F172A' },
  { name: 'Navy', hex: '#1E3A5F' },
  { name: 'Olive', hex: '#556B2F' },
  { name: 'Maroon', hex: '#800020' },
]
const naturalColors: ProductColor[] = [
  { name: 'Natural', hex: '#C4A882' },
  { name: 'Ivory', hex: '#FFFFF0' },
  { name: 'Charcoal', hex: '#36454F' },
]
const bagColors: ProductColor[] = [
  { name: 'Black', hex: '#0F172A' },
  { name: 'Brown', hex: '#6B4423' },
  { name: 'Olive', hex: '#556B2F' },
  { name: 'Navy', hex: '#1E3A5F' },
]

const products: Product[] = [
  // ============================================================
  // FOOTWEAR - Goldstar Shoes (7 products)
  // ============================================================
  makeProduct('prod-001', 'Goldstar Classic Running Shoes', 'goldstar-shoes', 'Goldstar Shoes',
    'Lightweight running shoes with cushioned sole and breathable mesh upper for everyday training.',
    'footwear', 'Running Shoes', 4500, 4.5, 234,
    blackWhiteNavy, shoeSizes(7, 12), 'male', 'Mesh', false,
    ['running', 'sports', 'comfortable'],
    { isBestSeller: true, createdAt: '2025-02-10T08:00:00Z' }),

  makeProduct('prod-002', 'Goldstar Casual Sneakers White', 'goldstar-shoes', 'Goldstar Shoes',
    'Classic white sneakers with durable rubber sole perfect for casual everyday wear.',
    'footwear', 'Casual Sneakers', 3200, 4.3, 189,
    [{ name: 'White', hex: '#F8FAFC' }, { name: 'Black', hex: '#0F172A' }],
    shoeSizes(7, 12), 'unisex', 'Canvas', false,
    ['casual', 'everyday', 'comfortable'],
    { isNew: true, createdAt: '2026-01-05T10:00:00Z' }),

  makeProduct('prod-003', 'Goldstar Leather Formal Shoes', 'goldstar-shoes', 'Goldstar Shoes',
    'Premium leather formal shoes with polished finish for office and formal occasions.',
    'footwear', 'Formal Shoes', 6800, 4.6, 156,
    [{ name: 'Black', hex: '#0F172A' }, { name: 'Brown', hex: '#6B4423' }],
    shoeSizes(8, 12), 'male', 'Leather', false,
    ['formal', 'office', 'leather'],
    { createdAt: '2024-11-20T09:00:00Z' }),

  makeProduct('prod-004', 'Goldstar Women Running Shoes', 'goldstar-shoes', 'Goldstar Shoes',
    'Designed for women with extra cushioning and lightweight sole for a smooth run.',
    'footwear', 'Running Shoes', 4200, 4.4, 178,
    [{ name: 'Pink', hex: '#FF69B4' }, { name: 'White', hex: '#F8FAFC' }, { name: 'Navy', hex: '#1E3A5F' }],
    shoeSizes(5, 10), 'female', 'Mesh', false,
    ['running', 'women', 'sports'],
    { createdAt: '2025-06-15T11:00:00Z' }),

  makeProduct('prod-005', 'Goldstar High Top Sneakers', 'goldstar-shoes', 'Goldstar Shoes',
    'Trendy high-top sneakers with ankle support and stylish design for streetwear looks.',
    'footwear', 'High Tops', 3800, 4.2, 112,
    [{ name: 'Black', hex: '#0F172A' }, { name: 'White', hex: '#F8FAFC' }, { name: 'Red', hex: '#DC2626' }],
    shoeSizes(7, 11), 'unisex', 'Canvas', false,
    ['high-top', 'streetwear', 'trendy'],
    { isNew: true, createdAt: '2026-02-20T10:00:00Z' }),

  makeProduct('prod-006', 'Goldstar Slip On Shoes', 'goldstar-shoes', 'Goldstar Shoes',
    'Easy slip-on design with elastic side panels for comfort and convenience.',
    'footwear', 'Slip Ons', 2800, 4.1, 95,
    [{ name: 'Navy', hex: '#1E3A5F' }, { name: 'Black', hex: '#0F172A' }, { name: 'Grey', hex: '#6B7280' }],
    shoeSizes(7, 12), 'unisex', 'Canvas', false,
    ['slip-on', 'casual', 'comfort'],
    { createdAt: '2025-08-10T08:00:00Z' }),

  makeProduct('prod-007', 'Goldstar Sports Sandals', 'goldstar-shoes', 'Goldstar Shoes',
    'Durable sports sandals with adjustable straps and cushioned footbed for outdoor activities.',
    'footwear', 'Sandals', 2500, 4.0, 67,
    [{ name: 'Black', hex: '#0F172A' }, { name: 'Blue', hex: '#2563EB' }],
    shoeSizes(7, 12), 'unisex', 'EVA Foam', false,
    ['sandals', 'outdoor', 'summer'],
    { createdAt: '2025-04-05T09:00:00Z' }),

  // ============================================================
  // FOOTWEAR - Caliber Shoes (7 products)
  // ============================================================
  makeProduct('prod-008', 'Caliber Oxford Formal Shoes', 'caliber-shoes', 'Caliber Shoes',
    'Handcrafted Oxford shoes with genuine leather upper and durable sole for a sharp formal look.',
    'footwear', 'Formal Shoes', 7200, 4.7, 312,
    [{ name: 'Black', hex: '#0F172A' }, { name: 'Brown', hex: '#6B4423' }],
    shoeSizes(7, 12), 'male', 'Leather', false,
    ['formal', 'oxford', 'premium'],
    { isBestSeller: true, createdAt: '2024-12-01T10:00:00Z' }),

  makeProduct('prod-009', 'Caliber Loafers For Men', 'caliber-shoes', 'Caliber Shoes',
    'Premium leather loafers with tassel detailing perfect for semi-formal and smart casual wear.',
    'footwear', 'Loafers', 5800, 4.5, 198,
    [{ name: 'Brown', hex: '#6B4423' }, { name: 'Black', hex: '#0F172A' }, { name: 'Tan', hex: '#D2B48C' }],
    shoeSizes(7, 12), 'male', 'Leather', false,
    ['loafers', 'formal', 'leather'],
    { createdAt: '2025-03-15T09:00:00Z' }),

  makeProduct('prod-010', 'Caliber Women Heels', 'caliber-shoes', 'Caliber Shoes',
    'Elegant pointed-toe heels with comfortable insole for parties and special occasions.',
    'footwear', 'Heels', 5500, 4.4, 145,
    [{ name: 'Black', hex: '#0F172A' }, { name: 'Nude', hex: '#E8C5A0' }, { name: 'Red', hex: '#DC2626' }],
    shoeSizes(5, 9), 'female', 'Leather', false,
    ['heels', 'party', 'women'],
    { isNew: true, createdAt: '2026-01-20T10:00:00Z' }),

  makeProduct('prod-011', 'Caliber Derby Shoes', 'caliber-shoes', 'Caliber Shoes',
    'Classic Derby shoes with open lacing system and premium leather construction.',
    'footwear', 'Derby Shoes', 6500, 4.6, 176,
    [{ name: 'Brown', hex: '#6B4423' }, { name: 'Black', hex: '#0F172A' }],
    shoeSizes(7, 12), 'male', 'Leather', false,
    ['derby', 'formal', 'classic'],
    { createdAt: '2024-10-20T08:00:00Z' }),

  makeProduct('prod-012', 'Caliber Casual Sneakers', 'caliber-shoes', 'Caliber Shoes',
    'Comfortable everyday sneakers with padded collar and durable outsole.',
    'footwear', 'Casual Sneakers', 3500, 4.3, 134,
    [{ name: 'White', hex: '#F8FAFC' }, { name: 'Navy', hex: '#1E3A5F' }, { name: 'Black', hex: '#0F172A' }],
    shoeSizes(7, 12), 'unisex', 'Synthetic Leather', false,
    ['casual', 'sneakers', 'everyday'],
    { createdAt: '2025-07-05T11:00:00Z' }),

  makeProduct('prod-013', 'Caliber Boots Leather', 'caliber-shoes', 'Caliber Shoes',
    'Sturdy leather boots with rugged sole perfect for winter and outdoor adventures.',
    'footwear', 'Boots', 8500, 4.7, 89,
    [{ name: 'Brown', hex: '#6B4423' }, { name: 'Black', hex: '#0F172A' }],
    shoeSizes(7, 11), 'male', 'Leather', false,
    ['boots', 'winter', 'outdoor'],
    { originalPrice: 9500, createdAt: '2025-09-01T09:00:00Z' }),

  makeProduct('prod-014', 'Caliber Espadrilles', 'caliber-shoes', 'Caliber Shoes',
    'Lightweight espadrilles with jute sole for summer comfort and style.',
    'footwear', 'Espadrilles', 2200, 4.0, 56,
    [{ name: 'Beige', hex: '#F5F5DC' }, { name: 'Navy', hex: '#1E3A5F' }],
    shoeSizes(7, 11), 'unisex', 'Canvas', false,
    ['espadrilles', 'summer', 'casual'],
    { createdAt: '2025-05-15T08:00:00Z' }),

  // ============================================================
  // FOOTWEAR - Shikhar Shoes (6 products)
  // ============================================================
  makeProduct('prod-015', 'Shikhar Trekking Boots', 'shikhar-shoes', 'Shikhar Shoes',
    'Rugged trekking boots with ankle support and waterproof membrane for Himalayan trails.',
    'footwear', 'Trekking Boots', 9500, 4.8, 423,
    [{ name: 'Brown', hex: '#6B4423' }, { name: 'Dark Grey', hex: '#36454F' }],
    shoeSizes(7, 12), 'unisex', 'Leather', false,
    ['trekking', 'waterproof', 'himalayan'],
    { isBestSeller: true, createdAt: '2024-09-10T10:00:00Z' }),

  makeProduct('prod-016', 'Shikhar Hiking Shoes', 'shikhar-shoes', 'Shikhar Shoes',
    'Lightweight hiking shoes with Vibram sole and breathable upper for day hikes.',
    'footwear', 'Hiking Shoes', 7200, 4.6, 287,
    [{ name: 'Navy', hex: '#1E3A5F' }, { name: 'Olive', hex: '#556B2F' }, { name: 'Black', hex: '#0F172A' }],
    shoeSizes(7, 12), 'unisex', 'Synthetic Mesh', false,
    ['hiking', 'outdoor', 'lightweight'],
    { createdAt: '2025-01-20T09:00:00Z' }),

  makeProduct('prod-017', 'Shikhar Winter Boots', 'shikhar-shoes', 'Shikhar Shoes',
    'Insulated winter boots with fleece lining and slip-resistant sole for cold weather.',
    'footwear', 'Winter Boots', 8800, 4.5, 156,
    [{ name: 'Black', hex: '#0F172A' }, { name: 'Grey', hex: '#6B7280' }],
    shoeSizes(7, 11), 'unisex', 'Synthetic Leather', false,
    ['winter', 'insulated', 'boots'],
    { originalPrice: 9800, createdAt: '2025-10-01T08:00:00Z' }),

  makeProduct('prod-018', 'Shikhar Trail Running Shoes', 'shikhar-shoes', 'Shikhar Shoes',
    'Aggressive trail running shoes with grippy outsole for off-road terrain.',
    'footwear', 'Trail Running', 6800, 4.4, 203,
    outdoorColors, shoeSizes(7, 12), 'unisex', 'Mesh', false,
    ['trail', 'running', 'outdoor'],
    { isNew: true, createdAt: '2026-03-01T10:00:00Z' }),

  makeProduct('prod-019', 'Shikhar Approach Shoes', 'shikhar-shoes', 'Shikhar Shoes',
    'Technical approach shoes with sticky rubber sole for scrambling and approaches.',
    'footwear', 'Approach Shoes', 8200, 4.3, 98,
    [{ name: 'Olive', hex: '#556B2F' }, { name: 'Brown', hex: '#6B4423' }],
    shoeSizes(7, 11), 'unisex', 'Synthetic', false,
    ['approach', 'climbing', 'technical'],
    { createdAt: '2025-04-10T11:00:00Z' }),

  makeProduct('prod-020', 'Shikhar Sandals Trek', 'shikhar-shoes', 'Shikhar Shoes',
    'Durable trekking sandals with toe protection and adjustable straps for river crossings.',
    'footwear', 'Sandals', 3500, 4.2, 78,
    [{ name: 'Black', hex: '#0F172A' }, { name: 'Olive', hex: '#556B2F' }],
    shoeSizes(7, 12), 'unisex', 'EVA Rubber', false,
    ['sandals', 'trekking', 'outdoor'],
    { createdAt: '2025-06-20T09:00:00Z' }),

  // ============================================================
  // FOOTWEAR - Dochaa (6 products)
  // ============================================================
  makeProduct('prod-021', 'Dochaa Traditional Slippers', 'dochaa', 'Dochaa',
    'Handcrafted traditional Nepali slippers with embroidered upper and cushioned sole.',
    'footwear', 'Slippers', 1800, 4.3, 312,
    [{ name: 'Red', hex: '#DC2626' }, { name: 'Black', hex: '#0F172A' }, { name: 'Gold', hex: '#F59E0B' }],
    shoeSizes(7, 12), 'unisex', 'Textile', false,
    ['traditional', 'slippers', 'nepali'],
    { isBestSeller: true, createdAt: '2024-08-15T10:00:00Z' }),

  makeProduct('prod-022', 'Dochaa House Slippers', 'dochaa', 'Dochaa',
    'Soft and comfortable house slippers with memory foam insole for indoor wear.',
    'footwear', 'Slippers', 1500, 4.1, 189,
    [{ name: 'Navy', hex: '#1E3A5F' }, { name: 'Brown', hex: '#6B4423' }, { name: 'Grey', hex: '#6B7280' }],
    shoeSizes(7, 12), 'unisex', 'Cotton', false,
    ['indoor', 'slippers', 'comfort'],
    { createdAt: '2025-02-28T08:00:00Z' }),

  makeProduct('prod-023', 'Dochaa Flip Flops', 'dochaa', 'Dochaa',
    'Durable flip flops with textured footbed for everyday casual wear.',
    'footwear', 'Flip Flops', 1200, 4.0, 145,
    [{ name: 'Black', hex: '#0F172A' }, { name: 'Blue', hex: '#2563EB' }, { name: 'Green', hex: '#059669' }],
    shoeSizes(7, 12), 'unisex', 'Rubber', false,
    ['flip-flops', 'summer', 'casual'],
    { createdAt: '2025-03-20T09:00:00Z' }),

  makeProduct('prod-024', 'Dochaa Embroidered Slippers Women', 'dochaa', 'Dochaa',
    'Beautifully embroidered slippers with floral patterns and comfortable leather insole.',
    'footwear', 'Slippers', 2200, 4.5, 234,
    [{ name: 'Red', hex: '#DC2626' }, { name: 'Pink', hex: '#FF69B4' }, { name: 'Gold', hex: '#F59E0B' }],
    shoeSizes(5, 10), 'female', 'Textile', false,
    ['embroidered', 'women', 'traditional'],
    { isNew: true, createdAt: '2026-02-01T10:00:00Z' }),

  makeProduct('prod-025', 'Dochaa Leather Sandals', 'dochaa', 'Dochaa',
    'Handmade leather sandals with braided straps and cushioned footbed.',
    'footwear', 'Sandals', 2800, 4.2, 87,
    [{ name: 'Brown', hex: '#6B4423' }, { name: 'Tan', hex: '#D2B48C' }, { name: 'Black', hex: '#0F172A' }],
    shoeSizes(7, 11), 'unisex', 'Leather', false,
    ['sandals', 'leather', 'handmade'],
    { createdAt: '2025-05-10T10:00:00Z' }),

  makeProduct('prod-026', 'Dochaa Festival Slippers', 'dochaa', 'Dochaa',
    'Special edition festival slippers with traditional motifs and vibrant colors.',
    'footwear', 'Slippers', 2500, 4.4, 167,
    [{ name: 'Maroon', hex: '#800020' }, { name: 'Gold', hex: '#F59E0B' }, { name: 'Green', hex: '#059669' }],
    shoeSizes(7, 11), 'unisex', 'Synthetic', false,
    ['festival', 'traditional', 'colorful'],
    { originalPrice: 3000, isBestSeller: true, createdAt: '2025-08-20T11:00:00Z' }),

  // ============================================================
  // FOOTWEAR - Utsav Footwear (6 products)
  // ============================================================
  makeProduct('prod-027', 'Utsav Wedding Shoes', 'utsav-footwear', 'Utsav Footwear',
    'Elegant wedding shoes with gold embroidery and premium leather for your special day.',
    'footwear', 'Wedding Shoes', 8500, 4.8, 198,
    [{ name: 'Gold', hex: '#F59E0B' }, { name: 'White', hex: '#F8FAFC' }, { name: 'Red', hex: '#DC2626' }],
    shoeSizes(7, 11), 'male', 'Leather', false,
    ['wedding', 'formal', 'premium'],
    { isBestSeller: true, createdAt: '2024-11-05T09:00:00Z' }),

  makeProduct('prod-028', 'Utsav Bridal Heels', 'utsav-footwear', 'Utsav Footwear',
    'Stunning bridal heels with crystal embellishment and comfortable padded insole.',
    'footwear', 'Heels', 7800, 4.7, 234,
    [{ name: 'Gold', hex: '#F59E0B' }, { name: 'White', hex: '#F8FAFC' }, { name: 'Red', hex: '#DC2626' }],
    shoeSizes(5, 9), 'female', 'Leather', false,
    ['bridal', 'heels', 'wedding'],
    { createdAt: '2025-01-10T10:00:00Z' }),

  makeProduct('prod-029', 'Utsav Party Loafers', 'utsav-footwear', 'Utsav Footwear',
    'Stylish party loafers with metallic finish and comfortable fit for celebrations.',
    'footwear', 'Loafers', 5200, 4.4, 145,
    [{ name: 'Black', hex: '#0F172A' }, { name: 'Gold', hex: '#F59E0B' }, { name: 'Silver', hex: '#C0C0C0' }],
    shoeSizes(7, 11), 'male', 'Synthetic Leather', false,
    ['party', 'loafers', 'stylish'],
    { isNew: true, createdAt: '2026-01-15T10:00:00Z' }),

  makeProduct('prod-030', 'Utsav Formal Pumps', 'utsav-footwear', 'Utsav Footwear',
    'Classic pumps with pointed toe for professional women seeking elegance and comfort.',
    'footwear', 'Pumps', 4800, 4.3, 112,
    [{ name: 'Black', hex: '#0F172A' }, { name: 'Nude', hex: '#E8C5A0' }, { name: 'Navy', hex: '#1E3A5F' }],
    shoeSizes(5, 9), 'female', 'Synthetic Leather', false,
    ['pumps', 'formal', 'office'],
    { createdAt: '2025-06-01T08:00:00Z' }),

  makeProduct('prod-031', 'Utsav Festive Mojaris', 'utsav-footwear', 'Utsav Footwear',
    'Traditional Nepali mojaris with intricate beadwork and curved toe design.',
    'footwear', 'Mojaris', 3500, 4.5, 178,
    [{ name: 'Red', hex: '#DC2626' }, { name: 'Gold', hex: '#F59E0B' }, { name: 'Black', hex: '#0F172A' }],
    shoeSizes(7, 11), 'unisex', 'Textile', false,
    ['mojari', 'traditional', 'festive'],
    { originalPrice: 4200, createdAt: '2025-07-15T09:00:00Z' }),

  makeProduct('prod-032', 'Utsav Casual Loafers', 'utsav-footwear', 'Utsav Footwear',
    'Comfortable casual loafers with cushioned insole for everyday errands and outings.',
    'footwear', 'Loafers', 3200, 4.2, 67,
    [{ name: 'Brown', hex: '#6B4423' }, { name: 'Navy', hex: '#1E3A5F' }, { name: 'Black', hex: '#0F172A' }],
    shoeSizes(7, 12), 'unisex', 'Synthetic', false,
    ['casual', 'loafers', 'everyday'],
    { createdAt: '2025-09-05T11:00:00Z' }),

  // ============================================================
  // FOOTWEAR - Black Horse Shoes (6 products)
  // ============================================================
  makeProduct('prod-033', 'Black Horse Combat Boots', 'black-horse-shoes', 'Black Horse Shoes',
    'Tough combat boots with durable leather and rugged sole for extreme conditions.',
    'footwear', 'Boots', 9200, 4.6, 345,
    [{ name: 'Black', hex: '#0F172A' }, { name: 'Brown', hex: '#6B4423' }],
    shoeSizes(7, 12), 'unisex', 'Leather', false,
    ['combat', 'boots', 'rugged'],
    { isBestSeller: true, createdAt: '2024-07-20T10:00:00Z' }),

  makeProduct('prod-034', 'Black Horse Chelsea Boots', 'black-horse-shoes', 'Black Horse Shoes',
    'Sleek Chelsea boots with elastic side panels for a modern stylish look.',
    'footwear', 'Boots', 7800, 4.5, 198,
    [{ name: 'Black', hex: '#0F172A' }, { name: 'Brown', hex: '#6B4423' }],
    shoeSizes(7, 11), 'unisex', 'Leather', false,
    ['chelsea', 'boots', 'stylish'],
    { isNew: true, createdAt: '2026-02-10T10:00:00Z' }),

  makeProduct('prod-035', 'Black Horse Motorcycle Boots', 'black-horse-shoes', 'Black Horse Shoes',
    'Heavy-duty motorcycle boots with reinforced toe and oil-resistant sole.',
    'footwear', 'Motorcycle Boots', 11000, 4.7, 134,
    [{ name: 'Black', hex: '#0F172A' }],
    shoeSizes(7, 12), 'male', 'Leather', false,
    ['motorcycle', 'boots', 'protective'],
    { createdAt: '2025-03-01T09:00:00Z' }),

  makeProduct('prod-036', 'Black Horse Work Boots', 'black-horse-shoes', 'Black Horse Shoes',
    'Safety work boots with steel toe and slip-resistant outsole for job sites.',
    'footwear', 'Work Boots', 8500, 4.4, 89,
    [{ name: 'Brown', hex: '#6B4423' }, { name: 'Black', hex: '#0F172A' }],
    shoeSizes(7, 12), 'male', 'Leather', false,
    ['work', 'safety', 'durable'],
    { createdAt: '2025-04-20T08:00:00Z' }),

  makeProduct('prod-037', 'Black Horse Ankle Boots', 'black-horse-shoes', 'Black Horse Shoes',
    'Short ankle boots with chunky heel and zip closure for easy wear.',
    'footwear', 'Ankle Boots', 6800, 4.3, 156,
    [{ name: 'Black', hex: '#0F172A' }, { name: 'Tan', hex: '#D2B48C' }],
    shoeSizes(7, 11), 'female', 'Synthetic Leather', false,
    ['ankle', 'boots', 'women'],
    { originalPrice: 7800, createdAt: '2025-08-10T10:00:00Z' }),

  makeProduct('prod-038', 'Black Horse Desert Boots', 'black-horse-shoes', 'Black Horse Shoes',
    'Classic desert boots with crepe sole and suede upper for smart casual style.',
    'footwear', 'Desert Boots', 6200, 4.2, 78,
    [{ name: 'Tan', hex: '#D2B48C' }, { name: 'Brown', hex: '#6B4423' }, { name: 'Grey', hex: '#6B7280' }],
    shoeSizes(7, 11), 'unisex', 'Suede', false,
    ['desert', 'boots', 'casual'],
    { createdAt: '2025-11-01T09:00:00Z' }),

  // ============================================================
  // FOOTWEAR - Royal Shoes (6 products)
  // ============================================================
  makeProduct('prod-039', 'Royal Premium Oxford', 'royal-shoes', 'Royal Shoes',
    'Hand-finished premium Oxford shoes with Italian leather and leather sole.',
    'footwear', 'Formal Shoes', 12000, 4.9, 267,
    [{ name: 'Black', hex: '#0F172A' }, { name: 'Dark Brown', hex: '#4A3728' }],
    shoeSizes(7, 12), 'male', 'Leather', false,
    ['premium', 'oxford', 'luxury'],
    { isBestSeller: true, createdAt: '2024-10-01T10:00:00Z' }),

  makeProduct('prod-040', 'Royal Brogue Shoes', 'royal-shoes', 'Royal Shoes',
    'Classic brogue shoes with perforated detailing and wingtip design for distinguished style.',
    'footwear', 'Brogues', 9800, 4.7, 189,
    [{ name: 'Brown', hex: '#6B4423' }, { name: 'Black', hex: '#0F172A' }, { name: 'Tan', hex: '#D2B48C' }],
    shoeSizes(7, 12), 'male', 'Leather', false,
    ['brogue', 'formal', 'classic'],
    { createdAt: '2025-02-05T09:00:00Z' }),

  makeProduct('prod-041', 'Royal Monk Strap Shoes', 'royal-shoes', 'Royal Shoes',
    'Elegant double monk strap shoes with polished buckle for sophisticated formal wear.',
    'footwear', 'Monk Strap', 10500, 4.6, 134,
    [{ name: 'Black', hex: '#0F172A' }, { name: 'Brown', hex: '#6B4423' }],
    shoeSizes(7, 11), 'male', 'Leather', false,
    ['monk-strap', 'formal', 'luxury'],
    { isNew: true, createdAt: '2026-01-10T10:00:00Z' }),

  makeProduct('prod-042', 'Royal Suede Loafers', 'royal-shoes', 'Royal Shoes',
    'Luxurious suede loafers with horsebit detailing for refined casual elegance.',
    'footwear', 'Loafers', 8800, 4.5, 112,
    [{ name: 'Navy', hex: '#1E3A5F' }, { name: 'Brown', hex: '#6B4423' }, { name: 'Burgundy', hex: '#800020' }],
    shoeSizes(7, 11), 'male', 'Suede', false,
    ['suede', 'loafers', 'casual-elegant'],
    { createdAt: '2025-05-20T08:00:00Z' }),

  makeProduct('prod-043', 'Royal Leather Boots', 'royal-shoes', 'Royal Shoes',
    'Premium leather boots with Goodyear welt construction for lasting durability.',
    'footwear', 'Boots', 13500, 4.8, 98,
    [{ name: 'Brown', hex: '#6B4423' }, { name: 'Black', hex: '#0F172A' }],
    shoeSizes(7, 11), 'male', 'Leather', false,
    ['boots', 'premium', 'goodyear'],
    { originalPrice: 15000, createdAt: '2025-07-01T11:00:00Z' }),

  makeProduct('prod-044', 'Royal Velvet Slippers', 'royal-shoes', 'Royal Shoes',
    'Luxurious velvet slippers with embroidered crest for distinguished indoor comfort.',
    'footwear', 'Slippers', 4500, 4.3, 67,
    [{ name: 'Navy', hex: '#1E3A5F' }, { name: 'Burgundy', hex: '#800020' }, { name: 'Black', hex: '#0F172A' }],
    shoeSizes(7, 11), 'male', 'Velvet', false,
    ['slippers', 'luxury', 'indoor'],
    { createdAt: '2025-10-15T09:00:00Z' }),

  // ============================================================
  // FOOTWEAR - Sky Shoes (6 products)
  // ============================================================
  makeProduct('prod-045', 'Sky Sports Sneakers', 'sky-shoes', 'Sky Shoes',
    'High-performance sports sneakers with responsive cushioning for active lifestyles.',
    'footwear', 'Sports Shoes', 4200, 4.4, 234,
    blackWhiteNavy, shoeSizes(7, 12), 'unisex', 'Mesh', false,
    ['sports', 'sneakers', 'active'],
    { isBestSeller: true, createdAt: '2025-01-05T09:00:00Z' }),

  makeProduct('prod-046', 'Sky Basketball Shoes', 'sky-shoes', 'Sky Shoes',
    'High-top basketball shoes with ankle support and grippy outsole for the court.',
    'footwear', 'Basketball Shoes', 5800, 4.5, 167,
    [{ name: 'Black', hex: '#0F172A' }, { name: 'Red', hex: '#DC2626' }, { name: 'White', hex: '#F8FAFC' }],
    shoeSizes(7, 12), 'male', 'Synthetic', false,
    ['basketball', 'sports', 'high-top'],
    { createdAt: '2025-03-15T10:00:00Z' }),

  makeProduct('prod-047', 'Sky Training Shoes', 'sky-shoes', 'Sky Shoes',
    'Versatile training shoes for gym workouts with stable base and flexible forefoot.',
    'footwear', 'Training Shoes', 4800, 4.3, 145,
    [{ name: 'Black', hex: '#0F172A' }, { name: 'Grey', hex: '#6B7280' }, { name: 'Blue', hex: '#2563EB' }],
    shoeSizes(7, 12), 'unisex', 'Mesh', false,
    ['training', 'gym', 'workout'],
    { isNew: true, createdAt: '2026-02-25T10:00:00Z' }),

  makeProduct('prod-048', 'Sky Casual Sneakers', 'sky-shoes', 'Sky Shoes',
    'Lightweight casual sneakers with knitted upper for breathable everyday comfort.',
    'footwear', 'Casual Sneakers', 3200, 4.2, 98,
    [{ name: 'White', hex: '#F8FAFC' }, { name: 'Black', hex: '#0F172A' }, { name: 'Navy', hex: '#1E3A5F' }],
    shoeSizes(7, 12), 'unisex', 'Knitted', false,
    ['casual', 'knitted', 'lightweight'],
    { createdAt: '2025-06-10T08:00:00Z' }),

  makeProduct('prod-049', 'Sky Running Shoes Pro', 'sky-shoes', 'Sky Shoes',
    'Professional running shoes with carbon plate and energy return foam for serious runners.',
    'footwear', 'Running Shoes', 7200, 4.6, 189,
    [{ name: 'Neon Green', hex: '#39FF14' }, { name: 'Black', hex: '#0F172A' }, { name: 'White', hex: '#F8FAFC' }],
    shoeSizes(7, 12), 'unisex', 'Mesh', false,
    ['running', 'professional', 'carbon'],
    { originalPrice: 8500, createdAt: '2025-09-20T09:00:00Z' }),

  makeProduct('prod-050', 'Sky Walking Shoes', 'sky-shoes', 'Sky Shoes',
    'Comfortable walking shoes with arch support and shock-absorbing sole for daily walks.',
    'footwear', 'Walking Shoes', 3600, 4.1, 78,
    [{ name: 'Grey', hex: '#6B7280' }, { name: 'Navy', hex: '#1E3A5F' }, { name: 'Black', hex: '#0F172A' }],
    shoeSizes(7, 12), 'unisex', 'Synthetic Mesh', false,
    ['walking', 'comfort', 'support'],
    { createdAt: '2025-11-10T11:00:00Z' }),

  // ============================================================
  // CLOTHING - KTM CTY (4 products)
  // ============================================================
  makeProduct('prod-051', 'KTM CTY Street Hoodie', 'ktm-cty', 'KTM CTY',
    'Urban streetwear hoodie with bold Kathmandu graphic print and comfortable fleece lining.',
    'clothing', 'Hoodies', 3200, 4.5, 234,
    [{ name: 'Black', hex: '#0F172A' }, { name: 'Navy', hex: '#1E3A5F' }, { name: 'Grey', hex: '#6B7280' }],
    clothingSizes, 'unisex', 'Cotton', false,
    ['hoodie', 'streetwear', 'urban'],
    { isBestSeller: true, createdAt: '2025-01-20T10:00:00Z' }),

  makeProduct('prod-052', 'KTM CTY Graphic T-Shirt', 'ktm-cty', 'KTM CTY',
    'Cotton t-shirt with original KTM CTY graphic design featuring local art inspiration.',
    'clothing', 'T-Shirts', 1800, 4.3, 189,
    [{ name: 'White', hex: '#F8FAFC' }, { name: 'Black', hex: '#0F172A' }, { name: 'Red', hex: '#DC2626' }],
    clothingSizesShort, 'unisex', 'Cotton', false,
    ['t-shirt', 'graphic', 'streetwear'],
    { createdAt: '2025-04-05T09:00:00Z' }),

  makeProduct('prod-053', 'KTM CTY Cargo Pants', 'ktm-cty', 'KTM CTY',
    'Utility cargo pants with multiple pockets and relaxed fit for street style.',
    'clothing', 'Pants', 2800, 4.2, 134,
    [{ name: 'Black', hex: '#0F172A' }, { name: 'Olive', hex: '#556B2F' }, { name: 'Khaki', hex: '#C3B091' }],
    clothingSizes, 'unisex', 'Cotton Twill', false,
    ['cargo', 'pants', 'utility'],
    { isNew: true, createdAt: '2026-03-05T10:00:00Z' }),

  makeProduct('prod-054', 'KTM CTY Baseball Cap', 'ktm-cty', 'KTM CTY',
    'Adjustable baseball cap with embroidered KTM CTY logo and curved brim.',
    'clothing', 'Caps', 1200, 4.1, 78,
    [{ name: 'Black', hex: '#0F172A' }, { name: 'Navy', hex: '#1E3A5F' }, { name: 'Red', hex: '#DC2626' }],
    ['One Size'], 'unisex', 'Cotton', false,
    ['cap', 'accessory', 'streetwear'],
    { createdAt: '2025-08-01T08:00:00Z' }),

  // ============================================================
  // CLOTHING - Juju Wears (4 products)
  // ============================================================
  makeProduct('prod-055', 'Juju Comfort Tee', 'juju-wears', 'Juju Wears',
    'Ultra-soft cotton t-shirt with relaxed fit for all-day comfort.',
    'clothing', 'T-Shirts', 1500, 4.2, 156,
    [{ name: 'White', hex: '#F8FAFC' }, { name: 'Black', hex: '#0F172A' }, { name: 'Grey', hex: '#6B7280' }, { name: 'Navy', hex: '#1E3A5F' }],
    clothingSizes, 'unisex', 'Cotton', false,
    ['t-shirt', 'comfort', 'basics'],
    { createdAt: '2025-02-15T09:00:00Z' }),

  makeProduct('prod-056', 'Juju Lounge Pants', 'juju-wears', 'Juju Wears',
    'Soft lounge pants with elastic waistband for relaxation and casual wear.',
    'clothing', 'Pants', 2200, 4.3, 98,
    [{ name: 'Grey', hex: '#6B7280' }, { name: 'Navy', hex: '#1E3A5F' }, { name: 'Black', hex: '#0F172A' }],
    clothingSizes, 'unisex', 'Cotton Fleece', false,
    ['lounge', 'comfort', 'casual'],
    { isNew: true, createdAt: '2026-01-25T10:00:00Z' }),

  makeProduct('prod-057', 'Juju Polo Shirt', 'juju-wears', 'Juju Wears',
    'Classic polo shirt with ribbed collar and tailored fit for smart casual occasions.',
    'clothing', 'Polo Shirts', 2500, 4.4, 112,
    [{ name: 'Navy', hex: '#1E3A5F' }, { name: 'Black', hex: '#0F172A' }, { name: 'White', hex: '#F8FAFC' }, { name: 'Green', hex: '#059669' }],
    clothingSizes, 'male', 'Cotton Pique', false,
    ['polo', 'smart-casual', 'classic'],
    { createdAt: '2025-05-10T10:00:00Z' }),

  makeProduct('prod-058', 'Juju Shorts Casual', 'juju-wears', 'Juju Wears',
    'Everyday casual shorts with comfortable fit and handy side pockets.',
    'clothing', 'Shorts', 1800, 4.1, 67,
    [{ name: 'Khaki', hex: '#C3B091' }, { name: 'Navy', hex: '#1E3A5F' }, { name: 'Black', hex: '#0F172A' }],
    clothingSizesShort, 'unisex', 'Cotton', false,
    ['shorts', 'casual', 'summer'],
    { createdAt: '2025-07-20T11:00:00Z' }),

  // ============================================================
  // CLOTHING - Fibro (4 products)
  // ============================================================
  makeProduct('prod-059', 'Fibro Denim Jacket', 'fibro', 'Fibro',
    'Stylish denim jacket with classic button closure and modern slim fit design.',
    'clothing', 'Jackets', 4500, 4.5, 198,
    [{ name: 'Blue', hex: '#2563EB' }, { name: 'Black', hex: '#0F172A' }, { name: 'Grey', hex: '#6B7280' }],
    clothingSizes, 'unisex', 'Denim', false,
    ['denim', 'jacket', 'stylish'],
    { isBestSeller: true, createdAt: '2024-11-10T10:00:00Z' }),

  makeProduct('prod-060', 'Fibro Chino Pants', 'fibro', 'Fibro',
    'Slim-fit chino pants in versatile colors for work and weekend wear.',
    'clothing', 'Pants', 3200, 4.3, 145,
    [{ name: 'Khaki', hex: '#C3B091' }, { name: 'Navy', hex: '#1E3A5F' }, { name: 'Black', hex: '#0F172A' }, { name: 'Olive', hex: '#556B2F' }],
    clothingSizes, 'male', 'Cotton Twill', false,
    ['chinos', 'pants', 'smart-casual'],
    { createdAt: '2025-03-20T08:00:00Z' }),

  makeProduct('prod-061', 'Fibro Casual Button Down', 'fibro', 'Fibro',
    'Relaxed-fit button-down shirt in breathable cotton for everyday style.',
    'clothing', 'Shirts', 2800, 4.2, 112,
    [{ name: 'White', hex: '#F8FAFC' }, { name: 'Light Blue', hex: '#93C5FD' }, { name: 'Navy', hex: '#1E3A5F' }],
    clothingSizes, 'male', 'Cotton', false,
    ['shirt', 'button-down', 'casual'],
    { isNew: true, createdAt: '2026-02-05T10:00:00Z' }),

  makeProduct('prod-062', 'Fibro Bomber Jacket', 'fibro', 'Fibro',
    'Trendy bomber jacket with ribbed cuffs and zip closure for a sleek urban look.',
    'clothing', 'Jackets', 5200, 4.4, 89,
    [{ name: 'Black', hex: '#0F172A' }, { name: 'Olive', hex: '#556B2F' }, { name: 'Navy', hex: '#1E3A5F' }],
    clothingSizes, 'unisex', 'Polyester', false,
    ['bomber', 'jacket', 'urban'],
    { originalPrice: 6000, createdAt: '2025-09-10T09:00:00Z' }),

  // ============================================================
  // CLOTHING - Kashyapi Nepal (4 products)
  // ============================================================
  makeProduct('prod-063', 'Kashyapi Dhaka Topi', 'kashyapi-nepal', 'Kashyapi Nepal',
    'Handwoven Dhaka topi, the traditional Nepali cap, made with authentic patterns.',
    'clothing', 'Traditional Headwear', 1200, 4.6, 312,
    [{ name: 'Multicolor', hex: '#4A0E4E' }, { name: 'Black', hex: '#0F172A' }, { name: 'Red', hex: '#DC2626' }],
    ['One Size'], 'unisex', 'Cotton', true,
    ['traditional', 'dhaka', 'nepali'],
    { isBestSeller: true, createdAt: '2024-09-01T10:00:00Z' }),

  makeProduct('prod-064', 'Kashyapi Kurta Set Men', 'kashyapi-nepal', 'Kashyapi Nepal',
    'Traditional cotton kurta set with Dhaka embroidery for festive and formal occasions.',
    'clothing', 'Traditional Wear', 4500, 4.7, 234,
    [{ name: 'White', hex: '#F8FAFC' }, { name: 'Cream', hex: '#FFFDD0' }, { name: 'Light Blue', hex: '#93C5FD' }],
    clothingSizes, 'male', 'Cotton', true,
    ['kurta', 'traditional', 'festive'],
    { createdAt: '2024-12-15T09:00:00Z' }),

  makeProduct('prod-065', 'Kashyapi Pote Necklace', 'kashyapi-nepal', 'Kashyapi Nepal',
    'Traditional Nepali pote necklace with glass beads and gold-toned accents.',
    'clothing', 'Traditional Jewelry', 2800, 4.5, 167,
    [{ name: 'Green & Gold', hex: '#059669' }, { name: 'Red & Gold', hex: '#DC2626' }],
    ['One Size'], 'female', 'Glass Beads', true,
    ['jewelry', 'traditional', 'nepali'],
    { isNew: true, createdAt: '2026-01-30T10:00:00Z' }),

  makeProduct('prod-066', 'Kashyapi Saree', 'kashyapi-nepal', 'Kashyapi Nepal',
    'Elegant handwoven saree with traditional Nepali patterns and premium fabric.',
    'clothing', 'Sarees', 8500, 4.8, 198,
    [{ name: 'Red & Gold', hex: '#DC2626' }, { name: 'Blue & Silver', hex: '#1E40AF' }, { name: 'Green & Gold', hex: '#059669' }],
    ['One Size'], 'female', 'Silk', true,
    ['saree', 'traditional', 'handwoven'],
    { createdAt: '2025-02-20T11:00:00Z' }),

  // ============================================================
  // CLOTHING - Sparsha (3 products)
  // ============================================================
  makeProduct('prod-067', 'Sparsha Organic Cotton Tee', 'sparsha', 'Sparsha',
    'Eco-friendly organic cotton t-shirt with minimal design and sustainable production.',
    'clothing', 'T-Shirts', 2200, 4.4, 145,
    [{ name: 'Natural', hex: '#C4A882' }, { name: 'Black', hex: '#0F172A' }, { name: 'Sage', hex: '#87C38F' }],
    clothingSizesShort, 'unisex', 'Organic Cotton', true,
    ['organic', 'sustainable', 'eco-friendly'],
    { isBestSeller: true, createdAt: '2025-01-10T10:00:00Z' }),

  makeProduct('prod-068', 'Sparsha Linen Shirt', 'sparsha', 'Sparsha',
    'Breathable linen shirt made from sustainably sourced flax for warm weather.',
    'clothing', 'Shirts', 3800, 4.3, 98,
    [{ name: 'White', hex: '#F8FAFC' }, { name: 'Beige', hex: '#F5F5DC' }, { name: 'Light Grey', hex: '#D1D5DB' }],
    clothingSizes, 'unisex', 'Linen', true,
    ['linen', 'sustainable', 'shirt'],
    { createdAt: '2025-06-01T09:00:00Z' }),

  makeProduct('prod-069', 'Sparsha Scarf', 'sparsha', 'Sparsha',
    'Handwoven scarf from organic cotton with natural dyes and fringed edges.',
    'clothing', 'Scarves', 1800, 4.2, 67,
    [{ name: 'Natural', hex: '#C4A882' }, { name: 'Charcoal', hex: '#36454F' }, { name: 'Dusty Rose', hex: '#C08080' }],
    ['One Size'], 'unisex', 'Organic Cotton', true,
    ['scarf', 'handwoven', 'natural'],
    { createdAt: '2025-08-15T08:00:00Z' }),

  // ============================================================
  // CLOTHING - Logo Ethical Clothing (3 products)
  // ============================================================
  makeProduct('prod-070', 'Logo Ethical Hoodie', 'logo-ethical-clothing', 'Logo Ethical Clothing',
    'Fair-trade hoodie made from organic cotton with ethical production practices.',
    'clothing', 'Hoodies', 3500, 4.5, 134,
    [{ name: 'Black', hex: '#0F172A' }, { name: 'Navy', hex: '#1E3A5F' }, { name: 'Forest', hex: '#228B22' }],
    clothingSizes, 'unisex', 'Organic Cotton', true,
    ['hoodie', 'ethical', 'fair-trade'],
    { isBestSeller: true, createdAt: '2024-11-20T10:00:00Z' }),

  makeProduct('prod-071', 'Logo Ethical Basic Tee', 'logo-ethical-clothing', 'Logo Ethical Clothing',
    'Essential crew-neck t-shirt made in fair-trade certified facilities with eco-friendly materials.',
    'clothing', 'T-Shirts', 2000, 4.3, 112,
    [{ name: 'White', hex: '#F8FAFC' }, { name: 'Black', hex: '#0F172A' }, { name: 'Sage', hex: '#87C38F' }, { name: 'Dusty Blue', hex: '#7CA3B8' }],
    clothingSizes, 'unisex', 'Organic Cotton', true,
    ['t-shirt', 'ethical', 'basics'],
    { createdAt: '2025-03-10T09:00:00Z' }),

  makeProduct('prod-072', 'Logo Ethical Tote Bag', 'logo-ethical-clothing', 'Logo Ethical Clothing',
    'Reusable organic cotton tote bag with screen-printed logo for everyday shopping.',
    'clothing', 'Bags', 1200, 4.1, 89,
    [{ name: 'Natural', hex: '#C4A882' }, { name: 'Black', hex: '#0F172A' }],
    ['One Size'], 'unisex', 'Organic Cotton', true,
    ['tote', 'eco-friendly', 'reusable'],
    { createdAt: '2025-05-25T10:00:00Z' }),

  // ============================================================
  // CLOTHING - Ekadesma (4 products)
  // ============================================================
  makeProduct('prod-073', 'Ekadesma Hemp Jacket', 'ekadesma', 'Ekadesma',
    'Sustainable hemp fiber jacket with modern cut and earthy tones for conscious fashion.',
    'clothing', 'Jackets', 5800, 4.6, 156,
    [{ name: 'Natural', hex: '#C4A882' }, { name: 'Olive', hex: '#556B2F' }, { name: 'Charcoal', hex: '#36454F' }],
    clothingSizes, 'unisex', 'Hemp', true,
    ['hemp', 'sustainable', 'jacket'],
    { isBestSeller: true, createdAt: '2024-10-10T10:00:00Z' }),

  makeProduct('prod-074', 'Ekadesma Wrap Dress', 'ekadesma', 'Ekadesma',
    'Flowing wrap dress made from sustainable hemp-cotton blend with adjustable waist tie.',
    'clothing', 'Dresses', 4200, 4.5, 112,
    [{ name: 'Sage', hex: '#87C38F' }, { name: 'Dusty Rose', hex: '#C08080' }, { name: 'Navy', hex: '#1E3A5F' }],
    clothingSizes, 'female', 'Hemp-Cotton Blend', true,
    ['dress', 'sustainable', 'hemp'],
    { isNew: true, createdAt: '2026-02-15T10:00:00Z' }),

  makeProduct('prod-075', 'Ekadesma Relaxed Pants', 'ekadesma', 'Ekadesma',
    'Comfortable wide-leg pants in sustainable hemp fabric with elastic waistband.',
    'clothing', 'Pants', 3600, 4.3, 89,
    [{ name: 'Black', hex: '#0F172A' }, { name: 'Natural', hex: '#C4A882' }, { name: 'Olive', hex: '#556B2F' }],
    clothingSizes, 'unisex', 'Hemp', true,
    ['pants', 'sustainable', 'relaxed'],
    { createdAt: '2025-07-10T08:00:00Z' }),

  makeProduct('prod-076', 'Ekadesma Kimono Cardigan', 'ekadesma', 'Ekadesma',
    'Lightweight kimono-style cardigan made from sustainable bamboo fiber.',
    'clothing', 'Cardigans', 3200, 4.2, 67,
    [{ name: 'Dusty Blue', hex: '#7CA3B8' }, { name: 'Natural', hex: '#C4A882' }, { name: 'Black', hex: '#0F172A' }],
    clothingSizes, 'female', 'Bamboo Fiber', true,
    ['cardigan', 'sustainable', 'bamboo'],
    { createdAt: '2025-10-05T09:00:00Z' }),

  // ============================================================
  // CLOTHING - Hemp Nepal (4 products)
  // ============================================================
  makeProduct('prod-077', 'Hemp Nepal Classic T-Shirt', 'hemp-nepal', 'Hemp Nepal',
    'Classic crew-neck t-shirt made from premium hemp fabric that gets softer with every wash.',
    'clothing', 'T-Shirts', 2500, 4.4, 178,
    [{ name: 'Natural', hex: '#C4A882' }, { name: 'Black', hex: '#0F172A' }, { name: 'Forest', hex: '#228B22' }],
    clothingSizesShort, 'unisex', 'Hemp', true,
    ['hemp', 'sustainable', 't-shirt'],
    { isBestSeller: true, createdAt: '2024-12-01T10:00:00Z' }),

  makeProduct('prod-078', 'Hemp Nepal Button Shirt', 'hemp-nepal', 'Hemp Nepal',
    'Sustainable hemp button-down shirt with relaxed fit and natural texture.',
    'clothing', 'Shirts', 3800, 4.5, 134,
    [{ name: 'Natural', hex: '#C4A882' }, { name: 'Olive', hex: '#556B2F' }, { name: 'White', hex: '#F8FAFC' }],
    clothingSizes, 'unisex', 'Hemp', true,
    ['hemp', 'shirt', 'sustainable'],
    { createdAt: '2025-04-15T09:00:00Z' }),

  makeProduct('prod-079', 'Hemp Nepal Beanie', 'hemp-nepal', 'Hemp Nepal',
    'Knitted beanie hat from hemp yarn, warm and sustainable for cold weather.',
    'clothing', 'Hats', 1500, 4.2, 89,
    [{ name: 'Charcoal', hex: '#36454F' }, { name: 'Natural', hex: '#C4A882' }, { name: 'Navy', hex: '#1E3A5F' }],
    ['One Size'], 'unisex', 'Hemp Yarn', true,
    ['beanie', 'hemp', 'winter'],
    { isNew: true, createdAt: '2026-02-28T10:00:00Z' }),

  makeProduct('prod-080', 'Hemp Nepal Joggers', 'hemp-nepal', 'Hemp Nepal',
    'Comfortable joggers in sustainable hemp-cotton blend with elastic cuffs and drawstring waist.',
    'clothing', 'Pants', 3200, 4.3, 78,
    [{ name: 'Black', hex: '#0F172A' }, { name: 'Grey', hex: '#6B7280' }, { name: 'Olive', hex: '#556B2F' }],
    clothingSizes, 'unisex', 'Hemp-Cotton Blend', true,
    ['joggers', 'sustainable', 'comfort'],
    { createdAt: '2025-09-15T11:00:00Z' }),

  // ============================================================
  // OUTDOOR - Jacket House (7 products)
  // ============================================================
  makeProduct('prod-081', 'Jacket House Down Jacket', 'jacket-house', 'Jacket House',
    'Premium down jacket with 700 fill power goose down for extreme warmth in Himalayan winters.',
    'outdoor', 'Down Jackets', 12000, 4.7, 356,
    [{ name: 'Black', hex: '#0F172A' }, { name: 'Navy', hex: '#1E3A5F' }, { name: 'Red', hex: '#DC2626' }],
    clothingSizes, 'unisex', 'Goose Down', true,
    ['down', 'jacket', 'winter'],
    { isBestSeller: true, createdAt: '2024-08-20T10:00:00Z' }),

  makeProduct('prod-082', 'Jacket House Rain Jacket', 'jacket-house', 'Jacket House',
    'Waterproof rain jacket with sealed seams and breathable membrane for monsoon conditions.',
    'outdoor', 'Rain Jackets', 8500, 4.5, 234,
    [{ name: 'Yellow', hex: '#EAB308' }, { name: 'Navy', hex: '#1E3A5F' }, { name: 'Black', hex: '#0F172A' }],
    clothingSizes, 'unisex', 'Polyester', true,
    ['rain', 'waterproof', 'monsoon'],
    { createdAt: '2025-02-01T09:00:00Z' }),

  makeProduct('prod-083', 'Jacket House Fleece Jacket', 'jacket-house', 'Jacket House',
    'Warm fleece jacket with zippered pockets and high collar for layering.',
    'outdoor', 'Fleece Jackets', 4500, 4.3, 189,
    [{ name: 'Navy', hex: '#1E3A5F' }, { name: 'Black', hex: '#0F172A' }, { name: 'Grey', hex: '#6B7280' }],
    clothingSizes, 'unisex', 'Polyester Fleece', true,
    ['fleece', 'layering', 'warm'],
    { isNew: true, createdAt: '2026-01-10T10:00:00Z' }),

  makeProduct('prod-084', 'Jacket House Softshell Jacket', 'jacket-house', 'Jacket House',
    'Versatile softshell jacket with wind resistance and stretch fabric for active use.',
    'outdoor', 'Softshell Jackets', 6800, 4.4, 145,
    [{ name: 'Black', hex: '#0F172A' }, { name: 'Navy', hex: '#1E3A5F' }, { name: 'Olive', hex: '#556B2F' }],
    clothingSizes, 'unisex', 'Polyester Spandex', true,
    ['softshell', 'windproof', 'active'],
    { createdAt: '2025-05-20T08:00:00Z' }),

  makeProduct('prod-085', 'Jacket House Parka', 'jacket-house', 'Jacket House',
    'Long winter parka with fur-trimmed hood and multiple insulation layers for severe cold.',
    'outdoor', 'Parkas', 15000, 4.8, 112,
    [{ name: 'Black', hex: '#0F172A' }, { name: 'Olive', hex: '#556B2F' }, { name: 'Navy', hex: '#1E3A5F' }],
    clothingSizes, 'unisex', 'Nylon Down', true,
    ['parka', 'winter', 'extreme'],
    { originalPrice: 18000, createdAt: '2025-10-01T09:00:00Z' }),

  makeProduct('prod-086', 'Jacket House Gilet Vest', 'jacket-house', 'Jacket House',
    'Insulated gilet vest with quilted design for core warmth without restricting arms.',
    'outdoor', 'Vests', 5200, 4.2, 78,
    [{ name: 'Navy', hex: '#1E3A5F' }, { name: 'Black', hex: '#0F172A' }, { name: 'Olive', hex: '#556B2F' }],
    clothingSizes, 'unisex', 'Nylon', true,
    ['vest', 'gilet', 'insulated'],
    { createdAt: '2025-11-15T10:00:00Z' }),

  makeProduct('prod-087', 'Jacket House Windbreaker', 'jacket-house', 'Jacket House',
    'Ultra-light windbreaker jacket that packs into its own pocket for travel convenience.',
    'outdoor', 'Windbreakers', 3800, 4.1, 67,
    [{ name: 'Blue', hex: '#2563EB' }, { name: 'Red', hex: '#DC2626' }, { name: 'Black', hex: '#0F172A' }],
    clothingSizes, 'unisex', 'Nylon', true,
    ['windbreaker', 'lightweight', 'packable'],
    { createdAt: '2025-12-01T11:00:00Z' }),

  // ============================================================
  // OUTDOOR - Everest Outfit (7 products)
  // ============================================================
  makeProduct('prod-088', 'Everest Outfit Trekking Pants', 'everest-outfit', 'Everest Outfit',
    'Durable trekking pants with zip-off legs and quick-dry fabric for mountain adventures.',
    'outdoor', 'Trekking Pants', 4200, 4.6, 267,
    [{ name: 'Khaki', hex: '#C3B091' }, { name: 'Navy', hex: '#1E3A5F' }, { name: 'Black', hex: '#0F172A' }],
    clothingSizes, 'unisex', 'Nylon', false,
    ['trekking', 'convertible', 'outdoor'],
    { isBestSeller: true, createdAt: '2024-09-15T10:00:00Z' }),

  makeProduct('prod-089', 'Everest Outfit Base Layer Top', 'everest-outfit', 'Everest Outfit',
    'Merino wool base layer top for moisture management and thermal regulation.',
    'outdoor', 'Base Layers', 3800, 4.5, 198,
    [{ name: 'Black', hex: '#0F172A' }, { name: 'Grey', hex: '#6B7280' }, { name: 'Navy', hex: '#1E3A5F' }],
    clothingSizes, 'unisex', 'Merino Wool', false,
    ['base-layer', 'merino', 'thermal'],
    { createdAt: '2025-01-25T09:00:00Z' }),

  makeProduct('prod-090', 'Everest Outfit Hiking Shirt', 'everest-outfit', 'Everest Outfit',
    'Breathable hiking shirt with UPF 50+ protection and vented back panel.',
    'outdoor', 'Hiking Shirts', 3200, 4.3, 145,
    [{ name: 'Light Blue', hex: '#93C5FD' }, { name: 'Khaki', hex: '#C3B091' }, { name: 'Grey', hex: '#6B7280' }],
    clothingSizes, 'unisex', 'Polyester', false,
    ['hiking', 'UPF', 'breathable'],
    { isNew: true, createdAt: '2026-03-10T10:00:00Z' }),

  makeProduct('prod-091', 'Everest Outfit Insulated Jacket', 'everest-outfit', 'Everest Outfit',
    'Synthetic insulated jacket with Primaloft filling for warmth in wet conditions.',
    'outdoor', 'Insulated Jackets', 9500, 4.6, 134,
    [{ name: 'Black', hex: '#0F172A' }, { name: 'Navy', hex: '#1E3A5F' }, { name: 'Red', hex: '#DC2626' }],
    clothingSizes, 'unisex', 'Polyester Synthetic', false,
    ['insulated', 'synthetic', 'warm'],
    { createdAt: '2024-11-05T08:00:00Z' }),

  makeProduct('prod-092', 'Everest Outfit Cargo Shorts', 'everest-outfit', 'Everest Outfit',
    'Durable cargo shorts with multiple pockets for outdoor summer adventures.',
    'outdoor', 'Shorts', 2800, 4.2, 89,
    [{ name: 'Khaki', hex: '#C3B091' }, { name: 'Navy', hex: '#1E3A5F' }, { name: 'Black', hex: '#0F172A' }],
    clothingSizesShort, 'unisex', 'Cotton Nylon', false,
    ['shorts', 'cargo', 'outdoor'],
    { createdAt: '2025-06-15T11:00:00Z' }),

  makeProduct('prod-093', 'Everest Outfit Trekking Socks', 'everest-outfit', 'Everest Outfit',
    'Cushioned trekking socks with reinforced heel and toe for blister-free hiking.',
    'outdoor', 'Socks', 1500, 4.4, 312,
    [{ name: 'Grey', hex: '#6B7280' }, { name: 'Black', hex: '#0F172A' }, { name: 'Navy', hex: '#1E3A5F' }],
    ['S', 'M', 'L', 'XL'], 'unisex', 'Merino Wool Blend', false,
    ['socks', 'trekking', 'cushioned'],
    { isBestSeller: true, createdAt: '2024-10-05T09:00:00Z' }),

  makeProduct('prod-094', 'Everest Outfit Cap', 'everest-outfit', 'Everest Outfit',
    'Performance cap with moisture-wicking band and UPF 50+ sun protection.',
    'outdoor', 'Caps', 1800, 4.1, 67,
    [{ name: 'Navy', hex: '#1E3A5F' }, { name: 'Black', hex: '#0F172A' }, { name: 'Khaki', hex: '#C3B091' }],
    ['One Size'], 'unisex', 'Polyester', false,
    ['cap', 'sun-protection', 'outdoor'],
    { createdAt: '2025-08-20T10:00:00Z' }),

  // ============================================================
  // OUTDOOR - Everest Athleisure (7 products)
  // ============================================================
  makeProduct('prod-095', 'Everest Athleisure Yoga Pants', 'everest-athleisure', 'Everest Athleisure',
    'High-waist yoga pants with four-way stretch for comfort during workouts and daily wear.',
    'outdoor', 'Yoga Pants', 3200, 4.5, 234,
    [{ name: 'Black', hex: '#0F172A' }, { name: 'Navy', hex: '#1E3A5F' }, { name: 'Charcoal', hex: '#36454F' }],
    clothingSizes, 'female', 'Polyester Spandex', false,
    ['yoga', 'activewear', 'stretch'],
    { isBestSeller: true, createdAt: '2025-01-15T10:00:00Z' }),

  makeProduct('prod-096', 'Everest Athleisure Running Shorts', 'everest-athleisure', 'Everest Athleisure',
    'Lightweight running shorts with built-in brief and zipper pocket for essentials.',
    'outdoor', 'Running Shorts', 2200, 4.3, 156,
    [{ name: 'Black', hex: '#0F172A' }, { name: 'Navy', hex: '#1E3A5F' }, { name: 'Red', hex: '#DC2626' }],
    clothingSizesShort, 'male', 'Polyester', false,
    ['running', 'shorts', 'active'],
    { createdAt: '2025-03-25T09:00:00Z' }),

  makeProduct('prod-097', 'Everest Athleisure Sports Bra', 'everest-athleisure', 'Everest Athleisure',
    'High-support sports bra with moisture-wicking fabric for intense workouts.',
    'outdoor', 'Sports Bras', 2800, 4.4, 112,
    [{ name: 'Black', hex: '#0F172A' }, { name: 'Navy', hex: '#1E3A5F' }, { name: 'Grey', hex: '#6B7280' }],
    ['S', 'M', 'L', 'XL'], 'female', 'Polyester Spandex', false,
    ['sports-bra', 'active', 'support'],
    { isNew: true, createdAt: '2026-01-20T10:00:00Z' }),

  makeProduct('prod-098', 'Everest Athleisure Track Jacket', 'everest-athleisure', 'Everest Athleisure',
    'Sleek track jacket with zip pockets and contrasting stripes for sporty style.',
    'outdoor', 'Track Jackets', 4200, 4.2, 89,
    [{ name: 'Navy', hex: '#1E3A5F' }, { name: 'Black', hex: '#0F172A' }, { name: 'Red', hex: '#DC2626' }],
    clothingSizes, 'unisex', 'Polyester', false,
    ['track-jacket', 'sporty', 'casual'],
    { createdAt: '2025-07-05T08:00:00Z' }),

  makeProduct('prod-099', 'Everest Athleisure Leggings', 'everest-athleisure', 'Everest Athleisure',
    'High-performance leggings with compression fit and moisture management technology.',
    'outdoor', 'Leggings', 3500, 4.5, 178,
    [{ name: 'Black', hex: '#0F172A' }, { name: 'Navy', hex: '#1E3A5F' }, { name: 'Olive', hex: '#556B2F' }],
    clothingSizes, 'female', 'Nylon Spandex', false,
    ['leggings', 'compression', 'active'],
    { isBestSeller: true, createdAt: '2025-04-10T10:00:00Z' }),

  makeProduct('prod-100', 'Everest Athleisure Tank Top', 'everest-athleisure', 'Everest Athleisure',
    'Breathable racerback tank top for gym workouts and hot weather training.',
    'outdoor', 'Tank Tops', 1800, 4.1, 67,
    [{ name: 'White', hex: '#F8FAFC' }, { name: 'Black', hex: '#0F172A' }, { name: 'Grey', hex: '#6B7280' }],
    clothingSizesShort, 'unisex', 'Polyester', false,
    ['tank-top', 'gym', 'workout'],
    { createdAt: '2025-09-01T09:00:00Z' }),

  makeProduct('prod-101', 'Everest Athleisure Headband', 'everest-athleisure', 'Everest Athleisure',
    'Moisture-wicking athletic headband to keep sweat away during exercise.',
    'outdoor', 'Headbands', 800, 4.0, 45,
    [{ name: 'Black', hex: '#0F172A' }, { name: 'White', hex: '#F8FAFC' }, { name: 'Navy', hex: '#1E3A5F' }],
    ['One Size'], 'unisex', 'Polyester', false,
    ['headband', 'sweat', 'active'],
    { createdAt: '2025-10-20T11:00:00Z' }),

  // ============================================================
  // OUTDOOR - Sonam Gear (7 products)
  // ============================================================
  makeProduct('prod-102', 'Sonam Gear Expedition Backpack', 'sonam-gear', 'Sonam Gear',
    '70-liter expedition backpack with internal frame and rain cover for multi-day treks.',
    'outdoor', 'Backpacks', 9500, 4.7, 234,
    [{ name: 'Green', hex: '#228B22' }, { name: 'Navy', hex: '#1E3A5F' }, { name: 'Grey', hex: '#6B7280' }],
    ['One Size'], 'unisex', 'Nylon', false,
    ['backpack', 'expedition', 'large'],
    { isBestSeller: true, createdAt: '2024-07-10T10:00:00Z' }),

  makeProduct('prod-103', 'Sonam Gear Daypack 25L', 'sonam-gear', 'Sonam Gear',
    'Compact 25-liter daypack with laptop sleeve and hydration system compatibility.',
    'outdoor', 'Daypacks', 4200, 4.5, 189,
    [{ name: 'Black', hex: '#0F172A' }, { name: 'Navy', hex: '#1E3A5F' }, { name: 'Grey', hex: '#6B7280' }],
    ['One Size'], 'unisex', 'Polyester', false,
    ['daypack', 'hiking', 'hydration'],
    { createdAt: '2025-02-20T09:00:00Z' }),

  makeProduct('prod-104', 'Sonam Gear Sleeping Bag', 'sonam-gear', 'Sonam Gear',
    'Three-season sleeping bag with synthetic insulation rated to -5°C for mountain camping.',
    'outdoor', 'Sleeping Bags', 6800, 4.6, 156,
    [{ name: 'Green', hex: '#228B22' }, { name: 'Navy', hex: '#1E3A5F' }],
    ['One Size'], 'unisex', 'Polyester', false,
    ['sleeping-bag', 'camping', 'insulated'],
    { createdAt: '2024-12-10T10:00:00Z' }),

  makeProduct('prod-105', 'Sonam Gear Trekking Poles', 'sonam-gear', 'Sonam Gear',
    'Adjustable aluminum trekking poles with cork grips and anti-shock system.',
    'outdoor', 'Trekking Poles', 3500, 4.4, 112,
    [{ name: 'Black', hex: '#0F172A' }, { name: 'Blue', hex: '#2563EB' }],
    ['One Size'], 'unisex', 'Aluminum', false,
    ['poles', 'trekking', 'support'],
    { isNew: true, createdAt: '2026-02-05T10:00:00Z' }),

  makeProduct('prod-106', 'Sonam Gear Headlamp', 'sonam-gear', 'Sonam Gear',
    'Bright LED headlamp with 200 lumens, adjustable beam, and rechargeable battery.',
    'outdoor', 'Headlamps', 2200, 4.3, 89,
    [{ name: 'Black', hex: '#0F172A' }, { name: 'Orange', hex: '#F97316' }],
    ['One Size'], 'unisex', 'Plastic', false,
    ['headlamp', 'LED', 'camping'],
    { createdAt: '2025-06-10T08:00:00Z' }),

  makeProduct('prod-107', 'Sonam Gear Water Bottle', 'sonam-gear', 'Sonam Gear',
    'Insulated stainless steel water bottle, 1-liter capacity, keeps drinks cold for 24 hours.',
    'outdoor', 'Water Bottles', 2500, 4.2, 67,
    [{ name: 'Stainless', hex: '#C0C0C0' }, { name: 'Black', hex: '#0F172A' }, { name: 'Green', hex: '#228B22' }],
    ['One Size'], 'unisex', 'Stainless Steel', false,
    ['water-bottle', 'insulated', 'reusable'],
    { createdAt: '2025-08-05T09:00:00Z' }),

  makeProduct('prod-108', 'Sonam Gear Tent 2 Person', 'sonam-gear', 'Sonam Gear',
    'Lightweight 2-person tent with waterproof flysheet and vestibule for gear storage.',
    'outdoor', 'Tents', 15000, 4.7, 98,
    [{ name: 'Green', hex: '#228B22' }, { name: 'Orange', hex: '#F97316' }],
    ['One Size'], 'unisex', 'Polyester', false,
    ['tent', 'camping', 'waterproof'],
    { originalPrice: 17500, createdAt: '2025-04-01T11:00:00Z' }),

  // ============================================================
  // OUTDOOR - Sherpa Adventure Gear (7 products)
  // ============================================================
  makeProduct('prod-109', 'Sherpa Adventure Down Suit', 'sherpa-adventure-gear', 'Sherpa Adventure Gear',
    'Extreme cold down suit for high-altitude expeditions above 7000 meters.',
    'outdoor', 'Extreme Gear', 25000, 4.9, 156,
    [{ name: 'Red', hex: '#DC2626' }, { name: 'Orange', hex: '#F97316' }, { name: 'Black', hex: '#0F172A' }],
    clothingSizes, 'unisex', 'Goose Down', false,
    ['expedition', 'extreme', 'down'],
    { isBestSeller: true, createdAt: '2024-06-01T10:00:00Z' }),

  makeProduct('prod-110', 'Sherpa Adventure Gloves', 'sherpa-adventure-gear', 'Sherpa Adventure Gear',
    'Insolated expedition gloves with waterproof membrane and touchscreen compatibility.',
    'outdoor', 'Gloves', 4500, 4.6, 198,
    [{ name: 'Black', hex: '#0F172A' }, { name: 'Grey', hex: '#6B7280' }],
    ['S', 'M', 'L', 'XL'], 'unisex', 'Nylon / Fleece', false,
    ['gloves', 'expedition', 'waterproof'],
    { createdAt: '2024-11-01T09:00:00Z' }),

  makeProduct('prod-111', 'Sherpa Adventure Balaclava', 'sherpa-adventure-gear', 'Sherpa Adventure Gear',
    'Windproof balaclava with merino wool lining for extreme cold weather protection.',
    'outdoor', 'Face Protection', 2500, 4.4, 112,
    [{ name: 'Black', hex: '#0F172A' }, { name: 'Grey', hex: '#6B7280' }],
    ['One Size'], 'unisex', 'Merino Wool', false,
    ['balaclava', 'cold', 'protection'],
    { isNew: true, createdAt: '2026-01-05T10:00:00Z' }),

  makeProduct('prod-112', 'Sherpa Adventure Gaiter', 'sherpa-adventure-gear', 'Sherpa Adventure Gear',
    'Waterproof gaiter with zippered closure to keep snow and debris out of boots.',
    'outdoor', 'Gaiters', 3200, 4.3, 78,
    [{ name: 'Black', hex: '#0F172A' }, { name: 'Navy', hex: '#1E3A5F' }],
    ['S', 'M', 'L'], 'unisex', 'Nylon', false,
    ['gaiter', 'snow', 'protection'],
    { createdAt: '2025-05-15T08:00:00Z' }),

  makeProduct('prod-113', 'Sherpa Adventure Rope 60m', 'sherpa-adventure-gear', 'Sherpa Adventure Gear',
    'Dynamic climbing rope, 60 meters, UIAA certified for mountaineering and rock climbing.',
    'outdoor', 'Climbing Gear', 18000, 4.8, 67,
    [{ name: 'Orange', hex: '#F97316' }, { name: 'Blue', hex: '#2563EB' }],
    ['One Size'], 'unisex', 'Nylon', false,
    ['rope', 'climbing', 'mountaineering'],
    { createdAt: '2025-03-01T09:00:00Z' }),

  makeProduct('prod-114', 'Sherpa Adventure Harness', 'sherpa-adventure-gear', 'Sherpa Adventure Gear',
    'Lightweight climbing harness with adjustable leg loops and gear loops.',
    'outdoor', 'Climbing Gear', 6500, 4.5, 56,
    [{ name: 'Black', hex: '#0F172A' }, { name: 'Blue', hex: '#2563EB' }],
    ['S', 'M', 'L', 'XL'], 'unisex', 'Nylon Webbing', false,
    ['harness', 'climbing', 'safety'],
    { createdAt: '2025-07-20T10:00:00Z' }),

  makeProduct('prod-115', 'Sherpa Adventure Crampons', 'sherpa-adventure-gear', 'Sherpa Adventure Gear',
    '12-point steel crampons with anti-balling plates for glacier travel and ice climbing.',
    'outdoor', 'Climbing Gear', 8500, 4.6, 45,
    [{ name: 'Silver', hex: '#C0C0C0' }],
    ['One Size'], 'unisex', 'Steel', false,
    ['crampons', 'ice', 'mountaineering'],
    { originalPrice: 9500, createdAt: '2025-09-10T11:00:00Z' }),

  // ============================================================
  // ACCESSORIES - Mheecha (9 products)
  // ============================================================
  makeProduct('prod-116', 'Mheecha Leather Backpack', 'mheecha', 'Mheecha',
    'Handcrafted leather backpack with brass hardware and padded laptop compartment.',
    'accessories', 'Backpacks', 8500, 4.7, 267,
    [{ name: 'Brown', hex: '#6B4423' }, { name: 'Black', hex: '#0F172A' }, { name: 'Tan', hex: '#D2B48C' }],
    ['One Size'], 'unisex', 'Leather', false,
    ['backpack', 'leather', 'premium'],
    { isBestSeller: true, createdAt: '2024-10-20T10:00:00Z' }),

  makeProduct('prod-117', 'Mheecha Messenger Bag', 'mheecha', 'Mheecha',
    'Classic messenger bag with multiple compartments and adjustable crossbody strap.',
    'accessories', 'Messenger Bags', 5500, 4.5, 189,
    [{ name: 'Brown', hex: '#6B4423' }, { name: 'Black', hex: '#0F172A' }],
    ['One Size'], 'unisex', 'Leather', false,
    ['messenger', 'bag', 'crossbody'],
    { createdAt: '2025-02-10T09:00:00Z' }),

  makeProduct('prod-118', 'Mheecha Leather Wallet', 'mheecha', 'Mheecha',
    'Slim bifold wallet with RFID blocking and multiple card slots in premium leather.',
    'accessories', 'Wallets', 2800, 4.4, 156,
    [{ name: 'Brown', hex: '#6B4423' }, { name: 'Black', hex: '#0F172A' }, { name: 'Tan', hex: '#D2B48C' }],
    ['One Size'], 'male', 'Leather', false,
    ['wallet', 'leather', 'RFID'],
    { isNew: true, createdAt: '2026-02-20T10:00:00Z' }),

  makeProduct('prod-119', 'Mheecha Duffel Bag', 'mheecha', 'Mheecha',
    'Spacious duffel bag with shoe compartment and detachable shoulder strap for travel.',
    'accessories', 'Duffel Bags', 7200, 4.5, 134,
    [{ name: 'Black', hex: '#0F172A' }, { name: 'Navy', hex: '#1E3A5F' }, { name: 'Olive', hex: '#556B2F' }],
    ['One Size'], 'unisex', 'Canvas', false,
    ['duffel', 'travel', 'gym'],
    { createdAt: '2025-04-15T08:00:00Z' }),

  makeProduct('prod-120', 'Mheecha Crossbody Bag', 'mheecha', 'Mheecha',
    'Compact crossbody bag with organized interior for everyday essentials.',
    'accessories', 'Crossbody Bags', 3200, 4.3, 98,
    [{ name: 'Brown', hex: '#6B4423' }, { name: 'Black', hex: '#0F172A' }, { name: 'Tan', hex: '#D2B48C' }],
    ['One Size'], 'unisex', 'Leather', false,
    ['crossbody', 'bag', 'compact'],
    { createdAt: '2025-07-01T10:00:00Z' }),

  makeProduct('prod-121', 'Mheecha Laptop Sleeve', 'mheecha', 'Mheecha',
    'Padded laptop sleeve in premium leather for 15-inch laptops with secure closure.',
    'accessories', 'Laptop Sleeves', 2500, 4.2, 78,
    [{ name: 'Brown', hex: '#6B4423' }, { name: 'Black', hex: '#0F172A' }],
    ['One Size'], 'unisex', 'Leather', false,
    ['laptop', 'sleeve', 'protective'],
    { createdAt: '2025-09-20T11:00:00Z' }),

  makeProduct('prod-122', 'Mheecha Tote Bag', 'mheecha', 'Mheecha',
    'Spacious leather tote bag with reinforced handles for work and shopping.',
    'accessories', 'Tote Bags', 4500, 4.3, 112,
    [{ name: 'Black', hex: '#0F172A' }, { name: 'Brown', hex: '#6B4423' }, { name: 'Navy', hex: '#1E3A5F' }],
    ['One Size'], 'female', 'Leather', false,
    ['tote', 'bag', 'everyday'],
    { isBestSeller: true, createdAt: '2025-01-05T09:00:00Z' }),

  makeProduct('prod-123', 'Mheecha Belt', 'mheecha', 'Mheecha',
    'Handcrafted leather belt with brass buckle and full-grain leather construction.',
    'accessories', 'Belts', 2200, 4.1, 67,
    [{ name: 'Brown', hex: '#6B4423' }, { name: 'Black', hex: '#0F172A' }, { name: 'Tan', hex: '#D2B48C' }],
    ['S', 'M', 'L', 'XL'], 'male', 'Leather', false,
    ['belt', 'leather', 'accessory'],
    { createdAt: '2025-11-10T08:00:00Z' }),

  makeProduct('prod-124', 'Mheecha Key Holder', 'mheecha', 'Mheecha',
    'Small leather key holder with brass rivets and snap closure.',
    'accessories', 'Key Holders', 1200, 4.0, 45,
    [{ name: 'Brown', hex: '#6B4423' }, { name: 'Black', hex: '#0F172A' }],
    ['One Size'], 'unisex', 'Leather', false,
    ['key-holder', 'leather', 'accessory'],
    { createdAt: '2025-12-01T09:00:00Z' }),

  // ============================================================
  // ACCESSORIES - Anthropose (9 products)
  // ============================================================
  makeProduct('prod-125', 'Anthropose Wooden Sunglasses', 'anthropose', 'Anthropose',
    'Eco-friendly wooden sunglasses with UV400 protection and bamboo frame.',
    'accessories', 'Sunglasses', 3800, 4.5, 178,
    [{ name: 'Bamboo', hex: '#C4A882' }, { name: 'Walnut', hex: '#5C4033' }, { name: 'Ebony', hex: '#3C1414' }],
    ['One Size'], 'unisex', 'Bamboo Wood', true,
    ['sunglasses', 'wooden', 'eco-friendly'],
    { isBestSeller: true, createdAt: '2025-01-20T10:00:00Z' }),

  makeProduct('prod-126', 'Anthropose Leather Watch', 'anthropose', 'Anthropose',
    'Minimalist leather strap watch with Japanese movement and natural dial.',
    'accessories', 'Watches', 6500, 4.6, 234,
    [{ name: 'Brown', hex: '#6B4423' }, { name: 'Black', hex: '#0F172A' }, { name: 'Navy', hex: '#1E3A5F' }],
    ['One Size'], 'unisex', 'Stainless Steel / Leather', true,
    ['watch', 'minimalist', 'leather'],
    { createdAt: '2024-11-15T09:00:00Z' }),

  makeProduct('prod-127', 'Anthropose Bracelet', 'anthropose', 'Anthropose',
    'Handwoven bead bracelet with natural stones and adjustable cord.',
    'accessories', 'Bracelets', 1500, 4.2, 98,
    [{ name: 'Lava Stone', hex: '#36454F' }, { name: 'Tiger Eye', hex: '#B8860B' }, { name: 'Lapis', hex: '#26619C' }],
    ['One Size'], 'unisex', 'Natural Stones', true,
    ['bracelet', 'handwoven', 'natural'],
    { isNew: true, createdAt: '2026-03-01T10:00:00Z' }),

  makeProduct('prod-128', 'Anthropose Canvas Backpack', 'anthropose', 'Anthropose',
    'Minimalist canvas backpack with leather trim and roll-top closure.',
    'accessories', 'Backpacks', 5200, 4.4, 145,
    [{ name: 'Natural', hex: '#C4A882' }, { name: 'Black', hex: '#0F172A' }, { name: 'Olive', hex: '#556B2F' }],
    ['One Size'], 'unisex', 'Canvas', true,
    ['backpack', 'canvas', 'minimalist'],
    { createdAt: '2025-03-20T08:00:00Z' }),

  makeProduct('prod-129', 'Anthropose Leather Journal', 'anthropose', 'Anthropose',
    'Handbound leather journal with recycled paper pages and brass corner protectors.',
    'accessories', 'Journals', 2800, 4.5, 112,
    [{ name: 'Brown', hex: '#6B4423' }, { name: 'Black', hex: '#0F172A' }, { name: 'Navy', hex: '#1E3A5F' }],
    ['One Size'], 'unisex', 'Leather / Paper', true,
    ['journal', 'leather', 'handbound'],
    { createdAt: '2025-06-25T09:00:00Z' }),

  makeProduct('prod-130', 'Anthropose Coin Pouch', 'anthropose', 'Anthropose',
    'Small leather coin pouch with magnetic snap closure for everyday carry.',
    'accessories', 'Pouches', 1800, 4.1, 67,
    [{ name: 'Brown', hex: '#6B4423' }, { name: 'Black', hex: '#0F172A' }, { name: 'Tan', hex: '#D2B48C' }],
    ['One Size'], 'unisex', 'Leather', true,
    ['pouch', 'coin', 'minimalist'],
    { createdAt: '2025-08-15T10:00:00Z' }),

  makeProduct('prod-131', 'Anthropose Hair Clips', 'anthropose', 'Anthropose',
    'Handcrafted wooden hair clips with carved designs and smooth finish.',
    'accessories', 'Hair Accessories', 1200, 4.0, 56,
    [{ name: 'Bamboo', hex: '#C4A882' }, { name: 'Walnut', hex: '#5C4033' }, { name: 'Rosewood', hex: '#65000B' }],
    ['One Size'], 'female', 'Wood', true,
    ['hair-clips', 'wooden', 'handcrafted'],
    { createdAt: '2025-10-10T11:00:00Z' }),

  makeProduct('prod-132', 'Anthropose Phone Case', 'anthropose', 'Anthropose',
    'Eco-friendly bamboo phone case with natural finish and precise cutouts.',
    'accessories', 'Phone Cases', 2200, 4.2, 89,
    [{ name: 'Bamboo', hex: '#C4A882' }, { name: 'Ebony', hex: '#3C1414' }],
    ['One Size'], 'unisex', 'Bamboo', true,
    ['phone-case', 'bamboo', 'eco-friendly'],
    { createdAt: '2025-11-20T08:00:00Z' }),

  makeProduct('prod-133', 'Anthropose Tote Natural', 'anthropose', 'Anthropose',
    'Organic cotton tote with hand-printed botanical design and natural dyes.',
    'accessories', 'Tote Bags', 2500, 4.3, 78,
    [{ name: 'Natural', hex: '#C4A882' }, { name: 'Ivory', hex: '#FFFFF0' }],
    ['One Size'], 'unisex', 'Organic Cotton', true,
    ['tote', 'botanical', 'natural-dye'],
    { originalPrice: 3000, createdAt: '2025-12-15T09:00:00Z' }),

  // ============================================================
  // ACCESSORIES - Okhar (9 products)
  // ============================================================
  makeProduct('prod-134', 'Okhar Walnut Bowl', 'okhar', 'Okhar',
    'Hand-carved walnut bowl from sustainably harvested Nepali walnut wood.',
    'accessories', 'Home Decor', 3500, 4.6, 134,
    [{ name: 'Natural', hex: '#C4A882' }, { name: 'Dark Walnut', hex: '#5C4033' }],
    ['One Size'], 'unisex', 'Walnut Wood', true,
    ['bowl', 'walnut', 'hand-carved'],
    { isBestSeller: true, createdAt: '2024-09-20T10:00:00Z' }),

  makeProduct('prod-135', 'Okhar Cutting Board', 'okhar', 'Okhar',
    'End-grain walnut cutting board with juice groove and beeswax finish.',
    'accessories', 'Kitchenware', 4500, 4.7, 198,
    [{ name: 'Natural', hex: '#C4A882' }],
    ['One Size'], 'unisex', 'Walnut Wood', true,
    ['cutting-board', 'walnut', 'kitchen'],
    { createdAt: '2025-01-25T09:00:00Z' }),

  makeProduct('prod-136', 'Okhar Wooden Spoons', 'okhar', 'Okhar',
    'Set of 3 hand-carved wooden cooking spoons in different sizes.',
    'accessories', 'Kitchenware', 1800, 4.4, 112,
    [{ name: 'Natural', hex: '#C4A882' }],
    ['One Size'], 'unisex', 'Walnut Wood', true,
    ['spoons', 'wooden', 'kitchen'],
    { createdAt: '2025-04-10T08:00:00Z' }),

  makeProduct('prod-137', 'Okhar Jewelry Box', 'okhar', 'Okhar',
    'Elegant walnut jewelry box with velvet lining and multiple compartments.',
    'accessories', 'Jewelry Boxes', 5500, 4.5, 89,
    [{ name: 'Walnut', hex: '#5C4033' }, { name: 'Natural', hex: '#C4A882' }],
    ['One Size'], 'female', 'Walnut Wood', true,
    ['jewelry-box', 'walnut', 'storage'],
    { isNew: true, createdAt: '2026-02-10T10:00:00Z' }),

  makeProduct('prod-138', 'Okhar Pen Stand', 'okhar', 'Okhar',
    'Minimalist walnut pen stand with magnetic base for desk organization.',
    'accessories', 'Desktop', 1500, 4.2, 67,
    [{ name: 'Walnut', hex: '#5C4033' }, { name: 'Natural', hex: '#C4A882' }],
    ['One Size'], 'unisex', 'Walnut Wood', true,
    ['pen-stand', 'desk', 'walnut'],
    { createdAt: '2025-07-15T11:00:00Z' }),

  makeProduct('prod-139', 'Okhar Coaster Set', 'okhar', 'Okhar',
    'Set of 4 walnut coasters with natural grain patterns and felt backing.',
    'accessories', 'Home Decor', 1200, 4.1, 56,
    [{ name: 'Natural', hex: '#C4A882' }],
    ['One Size'], 'unisex', 'Walnut Wood', true,
    ['coasters', 'walnut', 'home'],
    { createdAt: '2025-09-05T09:00:00Z' }),

  makeProduct('prod-140', 'Okhar Wall Art', 'okhar', 'Okhar',
    'Geometric walnut wall art panel handcrafted with precision joinery.',
    'accessories', 'Home Decor', 6500, 4.6, 78,
    [{ name: 'Walnut', hex: '#5C4033' }],
    ['One Size'], 'unisex', 'Walnut Wood', true,
    ['wall-art', 'walnut', 'handcrafted'],
    { createdAt: '2025-11-01T10:00:00Z' }),

  makeProduct('prod-141', 'Okhar Salad Servers', 'okhar', 'Okhar',
    'Elegant walnut salad servers with ergonomic handles and smooth finish.',
    'accessories', 'Kitchenware', 2200, 4.3, 45,
    [{ name: 'Natural', hex: '#C4A882' }],
    ['One Size'], 'unisex', 'Walnut Wood', true,
    ['salad', 'servers', 'walnut'],
    { createdAt: '2025-12-20T08:00:00Z' }),

  makeProduct('prod-142', 'Okhar Tea Box', 'okhar', 'Okhar',
    'Walnut tea storage box with divided compartments and sliding lid.',
    'accessories', 'Kitchenware', 2800, 4.4, 67,
    [{ name: 'Walnut', hex: '#5C4033' }, { name: 'Natural', hex: '#C4A882' }],
    ['One Size'], 'unisex', 'Walnut Wood', true,
    ['tea-box', 'walnut', 'storage'],
    { createdAt: '2026-01-10T09:00:00Z' }),

  // ============================================================
  // ACCESSORIES - Dynamocks Nepal (8 products)
  // ============================================================
  makeProduct('prod-143', 'Dynamocks Climbing Carabiner', 'dynamocks-nepal', 'Dynamocks Nepal',
    'Lightweight aluminum carabiner with screwgate locking mechanism for climbing safety.',
    'accessories', 'Climbing Gear', 1800, 4.5, 234,
    [{ name: 'Silver', hex: '#C0C0C0' }, { name: 'Orange', hex: '#F97316' }, { name: 'Blue', hex: '#2563EB' }],
    ['One Size'], 'unisex', 'Aluminum', false,
    ['carabiner', 'climbing', 'safety'],
    { isBestSeller: true, createdAt: '2024-10-10T10:00:00Z' }),

  makeProduct('prod-144', 'Dynamocks Quickdraw Set', 'dynamocks-nepal', 'Dynamocks Nepal',
    'Set of 6 quickdraws with lightweight aluminum carabiners and durable nylon dogbones.',
    'accessories', 'Climbing Gear', 5500, 4.6, 145,
    [{ name: 'Silver/Orange', hex: '#C0C0C0' }, { name: 'Silver/Blue', hex: '#2563EB' }],
    ['One Size'], 'unisex', 'Aluminum / Nylon', false,
    ['quickdraw', 'climbing', 'set'],
    { createdAt: '2025-02-25T09:00:00Z' }),

  makeProduct('prod-145', 'Dynamocks Dry Bag 10L', 'dynamocks-nepal', 'Dynamocks Nepal',
    'Roll-top dry bag rated IPX8 for keeping gear dry during river crossings and rafting.',
    'accessories', 'Dry Bags', 2200, 4.4, 112,
    [{ name: 'Yellow', hex: '#EAB308' }, { name: 'Orange', hex: '#F97316' }, { name: 'Green', hex: '#228B22' }],
    ['One Size'], 'unisex', 'PVC', false,
    ['dry-bag', 'waterproof', 'rafting'],
    { createdAt: '2025-05-01T10:00:00Z' }),

  makeProduct('prod-146', 'Dynamocks Camping Stove', 'dynamocks-nepal', 'Dynamocks Nepal',
    'Compact camping stove with 8000 BTU output and piezoelectric ignition.',
    'accessories', 'Camping Stoves', 3800, 4.5, 89,
    [{ name: 'Silver', hex: '#C0C0C0' }, { name: 'Black', hex: '#0F172A' }],
    ['One Size'], 'unisex', 'Stainless Steel', false,
    ['stove', 'camping', 'cooking'],
    { isNew: true, createdAt: '2026-01-15T10:00:00Z' }),

  makeProduct('prod-147', 'Dynamocks Paracord Bracelet', 'dynamocks-nepal', 'Dynamocks Nepal',
    'Survival paracord bracelet with whistle buckle, 12 feet of 550 paracord.',
    'accessories', 'Survival Gear', 1200, 4.2, 78,
    [{ name: 'Black', hex: '#0F172A' }, { name: 'Green', hex: '#228B22' }, { name: 'Orange', hex: '#F97316' }],
    ['One Size'], 'unisex', 'Nylon Paracord', false,
    ['paracord', 'survival', 'bracelet'],
    { createdAt: '2025-06-20T08:00:00Z' }),

  makeProduct('prod-148', 'Dynamocks Water Filter', 'dynamocks-nepal', 'Dynamocks Nepal',
    'Portable water filter with 0.1 micron filter for safe drinking water on treks.',
    'accessories', 'Water Filters', 4500, 4.6, 67,
    [{ name: 'Green', hex: '#228B22' }, { name: 'Orange', hex: '#F97316' }],
    ['One Size'], 'unisex', 'Plastic / Ceramic', false,
    ['water-filter', 'trekking', 'purification'],
    { originalPrice: 5200, createdAt: '2025-08-25T09:00:00Z' }),

  makeProduct('prod-149', 'Dynamocks Portable Chair', 'dynamocks-nepal', 'Dynamocks Nepal',
    'Ultra-compact folding camping chair with carry bag, supports up to 120kg.',
    'accessories', 'Camping Furniture', 3200, 4.3, 56,
    [{ name: 'Black', hex: '#0F172A' }, { name: 'Green', hex: '#228B22' }],
    ['One Size'], 'unisex', 'Aluminum / Polyester', false,
    ['chair', 'camping', 'portable'],
    { createdAt: '2025-10-05T10:00:00Z' }),

  makeProduct('prod-150', 'Dynamocks Multi-Tool', 'dynamocks-nepal', 'Dynamocks Nepal',
    '15-in-1 stainless steel multi-tool with pliers, knife, screwdrivers and more.',
    'accessories', 'Tools', 2800, 4.4, 98,
    [{ name: 'Silver', hex: '#C0C0C0' }, { name: 'Black', hex: '#0F172A' }],
    ['One Size'], 'unisex', 'Stainless Steel', false,
    ['multi-tool', 'survival', 'pocket'],
    { createdAt: '2025-11-25T11:00:00Z' }),
]

// Utility functions

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug)
}

export function getProductsByBrand(brandId: string): Product[] {
  return products.filter((p) => p.brandId === brandId)
}

export function getProductsByCategory(category: string): Product[] {
  return products.filter((p) => p.category === category)
}

export function getNewArrivals(): Product[] {
  return products
    .filter((p) => p.isNew)
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
}

export function getBestSellers(): Product[] {
  return products.filter((p) => p.isBestSeller)
}

export function getFeaturedProducts(): Product[] {
  return products
    .filter((p) => p.isBestSeller || p.isNew)
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 12)
}

export function getRelatedProducts(productId: string, limit: number = 4): Product[] {
  const product = products.find((p) => p.id === productId)
  if (!product) return []
  return products
    .filter((p) => p.id !== productId && (p.brandId === product.brandId || p.category === product.category))
    .sort(() => Math.random() - 0.5)
    .slice(0, limit)
}

export function searchProducts(query: string): Product[] {
  const q = query.toLowerCase()
  return products.filter(
    (p) =>
      p.name.toLowerCase().includes(q) ||
      p.brandName.toLowerCase().includes(q) ||
      p.subcategory.toLowerCase().includes(q) ||
      p.tags.some((t) => t.includes(q)) ||
      p.description.toLowerCase().includes(q)
  )
}

export { products, type Product }
