import { BaseSeeder } from '@adonisjs/lucid/seeders'
import { DateTime } from 'luxon'
import User from '#models/user'
import Category from '#models/category'
import Product from '#models/product'
import ProductVariant from '#models/product_variant'
import BundleItem from '#models/bundle_item'
import FlashSale from '#models/flash_sale'
import FlashSaleItem from '#models/flash_sale_item'
import Coupon from '#models/coupon'
import Banner from '#models/banner'
import Faq from '#models/faq'
import Retailer from '#models/retailer'
import { PAGES } from '#database/data/pages'
import { POSTS } from '#database/data/posts'
import Page from '#models/page'
import Post from '#models/post'

/**
 * Dữ liệu mẫu dựa trên tài liệu thương hiệu Enso Dana.
 * Giá, tồn kho là số giả định, cần thay bằng số thật trước khi bán.
 */

type Space = {
  key: string
  icon: string
  vi: string
  en: string
  slugVi: string
  slugEn: string
  placeVi: string
  placeEn: string
  prices: [number, number]
}

const SPACES: Space[] = [
  { key: 'FRIDGE', icon: 'refrigerator', vi: 'Tủ lạnh', en: 'Fridge', slugVi: 'tu-lanh', slugEn: 'fridge', placeVi: 'tủ lạnh', placeEn: 'fridge', prices: [129000, 339000] },
  { key: 'KITCHEN', icon: 'cooking-pot', vi: 'Nhà bếp', en: 'Kitchen', slugVi: 'nha-bep', slugEn: 'kitchen', placeVi: 'nhà bếp', placeEn: 'kitchen', prices: [129000, 339000] },
  { key: 'WARDROBE', icon: 'shirt', vi: 'Tủ quần áo', en: 'Wardrobe', slugVi: 'tu-quan-ao', slugEn: 'wardrobe', placeVi: 'tủ quần áo', placeEn: 'wardrobe', prices: [119000, 319000] },
  { key: 'SHOES', icon: 'footprints', vi: 'Giày dép', en: 'Shoes', slugVi: 'giay-dep', slugEn: 'shoes', placeVi: 'giày', placeEn: 'shoes', prices: [99000, 259000] },
  { key: 'SHOECAB', icon: 'archive', vi: 'Tủ giày', en: 'Shoe cabinet', slugVi: 'tu-giay', slugEn: 'shoe-cabinet', placeVi: 'tủ giày', placeEn: 'shoe cabinet', prices: [119000, 319000] },
  { key: 'CAR', icon: 'car', vi: 'Xe hơi', en: 'Car', slugVi: 'xe-hoi', slugEn: 'car', placeVi: 'xe hơi', placeEn: 'car', prices: [149000, 399000] },
]

function description(s: Space) {
  return {
    vi: `Hạt khử mùi Enso dành riêng cho **${s.placeVi}** được làm từ khoáng chất tự nhiên, **không chứa hương liệu**. Thay vì che mùi bằng một mùi khác, hạt hấp phụ và loại bỏ mùi khó chịu để không khí trở lại trong lành.

### Vì sao chọn Enso
- **100% nguyên liệu tự nhiên**, nguồn gốc trong nước, phân huỷ sinh học
- **Loại bỏ mùi, không che mùi**: tác động kép hấp phụ vật lý và hoá học
- **Không hương liệu**: không để lại mùi nhân tạo
- **Bền lâu đến 1 năm** khi sấy khô định kỳ mỗi 30 ngày
- **Sản phẩm chuyên dụng** cho từng không gian để đạt hiệu quả tốt nhất

### Xử lý các loại mùi
Mùi amoniac, hydro sunfua, khói và các mùi sinh hoạt thường gặp trong ${s.placeVi}.

Khi hết tác dụng, hạt có thể dùng làm phân bón cho cây.`,
    en: `Enso deodorizing beads made specifically for your **${s.placeEn}**, from natural minerals and **completely fragrance-free**. Instead of covering odors with another scent, the beads adsorb and remove them so the air is simply fresh again.

### Why Enso
- **100% natural materials**, locally sourced and biodegradable
- **Removes odors instead of masking them**: dual physical and chemical adsorption
- **Fragrance-free**: no artificial scent left behind
- **Lasts up to 1 year** with drying every 30 days
- **Dedicated product** for each space for the best results

### Odors it handles
Ammonia, hydrogen sulfide, smoke and everyday household odors in your ${s.placeEn}.

When the beads are spent, you can use them as soil fertiliser.`,
  }
}

function usageGuide(s: Space) {
  return {
    vi: `### Cách sử dụng
1. Mở túi ngoài, giữ nguyên túi lưới đựng hạt.
2. Đặt túi hạt ở vị trí thông thoáng trong ${s.placeVi}, không bịt kín.
3. Sau 24-48 giờ, mùi khó chịu sẽ giảm rõ rệt.

### Tái sử dụng mỗi 30 ngày
Hạt cần được làm khô định kỳ để phục hồi khả năng khử mùi. Lấy túi hạt ra, phơi nắng hoặc sấy khô theo thời gian ghi trên bao bì, sau đó đặt lại vị trí cũ.

Enso sẽ gửi email nhắc bạn mỗi khi đến kỳ làm khô nếu bạn đặt hàng trên website.

### Khi nào cần thay mới
Sau khoảng 1 năm sử dụng hoặc khi hạt không còn khử mùi hiệu quả sau khi làm khô. Hạt cũ có thể trộn vào đất trồng cây.

### Lưu ý
- Để xa tầm tay trẻ em, không ăn.
- An toàn khi đặt gần thực phẩm, nhưng không đặt hạt tiếp xúc trực tiếp với thức ăn chưa bọc.`,
    en: `### How to use
1. Open the outer pack and keep the beads in their mesh bag.
2. Place the bag in a ventilated spot in your ${s.placeEn}; do not seal it.
3. Within 24-48 hours, unpleasant odors noticeably decrease.

### Refresh every 30 days
The beads need to be dried regularly to restore their capacity. Take the bag out, dry it in the sun or as instructed on the packaging, then put it back.

If you order on our website, Enso will email you whenever it is time to dry the beads.

### When to replace
After about 1 year, or when the beads no longer remove odors after drying. Spent beads can be mixed into garden soil.

### Notes
- Keep away from children. Do not eat.
- Safe near food, but do not place beads in direct contact with unwrapped food.`,
  }
}

const SPECS = [
  { label: { vi: 'Thành phần', en: 'Material' }, value: { vi: 'Khoáng chất tự nhiên', en: 'Natural minerals' } },
  { label: { vi: 'Hương liệu', en: 'Fragrance' }, value: { vi: 'Không', en: 'None' } },
  { label: { vi: 'Thời gian sử dụng', en: 'Lifetime' }, value: { vi: 'Đến 12 tháng', en: 'Up to 12 months' } },
  { label: { vi: 'Chu kỳ làm khô', en: 'Drying cycle' }, value: { vi: 'Mỗi 30 ngày', en: 'Every 30 days' } },
  { label: { vi: 'Xuất xứ', en: 'Origin' }, value: { vi: 'Việt Nam (Đà Nẵng)', en: 'Vietnam (Da Nang)' } },
]

export default class MainSeeder extends BaseSeeder {
  async run() {
    await User.updateOrCreate(
      { email: 'admin@ensodana.vn' },
      {
        email: 'admin@ensodana.vn',
        fullName: 'Quản trị Enso',
        password: 'Enso@2026',
        role: 'admin',
        emailVerifiedAt: DateTime.now(),
      }
    )

    const variants: Record<string, ProductVariant> = {}
    const products: Record<string, Product> = {}

    for (const [index, s] of SPACES.entries()) {
      const category = await Category.create({
        name: { vi: s.vi, en: s.en },
        slug: { vi: s.slugVi, en: s.slugEn },
        description: {
          vi: `Hạt khử mùi Enso cho ${s.placeVi}: khoáng chất tự nhiên, không hương liệu, loại bỏ mùi thay vì che mùi, dùng đến 12 tháng.`,
          en: `Enso deodorizer for your ${s.placeEn}: natural minerals, fragrance-free, removes odors instead of masking them, lasts up to 12 months.`,
        },
        icon: s.icon,
        sortOrder: index,
      })

      const product = await Product.create({
        categoryId: category.id,
        type: 'single',
        name: { vi: `Hạt khử mùi ${s.placeVi} Enso`, en: `Enso ${s.en} Deodorizing Beads` },
        slug: { vi: `hat-khu-mui-${s.slugVi}`, en: `${s.slugEn}-deodorizing-beads` },
        shortDescription: {
          vi: `Loại bỏ mùi hôi trong ${s.placeVi} bằng khoáng chất tự nhiên, không hương liệu.`,
          en: `Removes odors in your ${s.placeEn} with natural minerals, fragrance-free.`,
        },
        description: description(s),
        usageGuide: usageGuide(s),
        specs: SPECS,
        metaTitle: { vi: `Hạt khử mùi ${s.placeVi} tự nhiên, không hương liệu`, en: `Natural fragrance-free ${s.placeEn} deodorizer` },
        metaDescription: {
          vi: `Hạt khử mùi ${s.placeVi} Enso từ khoáng chất tự nhiên, loại bỏ mùi thay vì che mùi, dùng đến 1 năm.`,
          en: `Enso ${s.placeEn} deodorizing beads from natural minerals. Removes odors instead of masking them, lasts up to a year.`,
        },
        dryIntervalDays: 30,
        lifetimeDays: 365,
        isFeatured: index < 4,
        sortOrder: index,
      })
      products[s.key] = product

      variants[s.key] = await ProductVariant.create({
        productId: product.id,
        sku: `ENSO-${s.key}-1`,
        label: { vi: '1 túi', en: '1 pack' },
        price: s.prices[0],
        stock: 150,
        weightGrams: 250,
        isDefault: true,
        sortOrder: 0,
      })
      await ProductVariant.create({
        productId: product.id,
        sku: `ENSO-${s.key}-3`,
        label: { vi: 'Hộp 3 túi (tiết kiệm)', en: 'Box of 3 (save more)' },
        price: s.prices[1],
        compareAtPrice: s.prices[0] * 3,
        stock: 80,
        weightGrams: 750,
        sortOrder: 1,
      })
    }

    const comboCategory = await Category.create({
      name: { vi: 'Combo tiết kiệm', en: 'Value bundles' },
      slug: { vi: 'combo-tiet-kiem', en: 'value-bundles' },
      description: {
        vi: 'Combo hạt khử mùi Enso cho nhiều không gian, tiết kiệm hơn mua lẻ, vẫn không hương liệu.',
        en: 'Enso deodorizer bundles for several spaces, better value than buying separately, still fragrance-free.',
      },
      icon: 'package',
      sortOrder: 10,
    })

    const combos = [
      { key: 'COMBO-BEP', vi: 'Combo căn bếp sạch mùi', en: 'Fresh Kitchen Bundle', slugVi: 'combo-can-bep-sach-mui', slugEn: 'fresh-kitchen-bundle', parts: ['FRIDGE', 'KITCHEN'], price: 229000 },
      { key: 'COMBO-GIAY', vi: 'Combo giày và tủ giày', en: 'Shoes & Cabinet Bundle', slugVi: 'combo-giay-va-tu-giay', slugEn: 'shoes-cabinet-bundle', parts: ['SHOES', 'SHOECAB'], price: 195000 },
      { key: 'COMBO-NHA', vi: 'Combo cả nhà trong lành', en: 'Whole Home Bundle', slugVi: 'combo-ca-nha-trong-lanh', slugEn: 'whole-home-bundle', parts: ['FRIDGE', 'KITCHEN', 'WARDROBE', 'SHOECAB'], price: 429000 },
    ]

    for (const [index, c] of combos.entries()) {
      const regular = c.parts.reduce((sum, key) => sum + variants[key].price, 0)
      const product = await Product.create({
        categoryId: comboCategory.id,
        type: 'bundle',
        name: { vi: c.vi, en: c.en },
        slug: { vi: c.slugVi, en: c.slugEn },
        shortDescription: {
          vi: `Gồm ${c.parts.length} sản phẩm, tiết kiệm ${Math.round((1 - c.price / regular) * 100)}% so với mua lẻ.`,
          en: `${c.parts.length} products, save ${Math.round((1 - c.price / regular) * 100)}% versus buying separately.`,
        },
        description: {
          vi: `Bộ sản phẩm gồm:\n\n${c.parts.map((k) => `- ${products[k].name.vi}`).join('\n')}\n\nMỗi sản phẩm được thiết kế riêng cho từng không gian để khử mùi hiệu quả nhất.`,
          en: `This bundle includes:\n\n${c.parts.map((k) => `- ${products[k].name.en}`).join('\n')}\n\nEach product is designed for its own space for the best odor removal.`,
        },
        specs: SPECS,
        metaTitle: { vi: `${c.vi} tiết kiệm`, en: `${c.en}, better value` },
        metaDescription: {
          vi: `${c.vi} Enso gồm ${c.parts.length} sản phẩm khử mùi tự nhiên, tiết kiệm hơn mua lẻ, không hương liệu.`,
          en: `${c.en} includes ${c.parts.length} natural Enso deodorizers and costs less than buying separately.`,
        },
        dryIntervalDays: 30,
        lifetimeDays: 365,
        isFeatured: true,
        sortOrder: 20 + index,
      })
      const variant = await ProductVariant.create({
        productId: product.id,
        sku: `ENSO-${c.key}`,
        label: { vi: 'Bộ', en: 'Set' },
        price: c.price,
        compareAtPrice: regular,
        stock: 0,
        isDefault: true,
      })
      variants[c.key] = variant
      for (const key of c.parts) {
        await BundleItem.create({ bundleId: product.id, variantId: variants[key].id, quantity: 1 })
      }
    }

    // Flash sale mẫu đang diễn ra để xem giao diện, admin có thể tắt
    const flash = await FlashSale.create({
      name: { vi: 'Flash sale cuối tuần', en: 'Weekend flash sale' },
      startsAt: DateTime.now().minus({ hours: 1 }),
      endsAt: DateTime.now().plus({ days: 2 }),
    })
    for (const [key, price, limit] of [
      ['FRIDGE', 99000, 50],
      ['CAR', 119000, 30],
      ['SHOES', 79000, 40],
      ['COMBO-BEP', 199000, 20],
    ] as const) {
      await FlashSaleItem.create({ flashSaleId: flash.id, variantId: variants[key].id, salePrice: price, quantityLimit: limit, perOrderLimit: 2 })
    }

    await Coupon.createMany([
      {
        code: 'ENSO10',
        type: 'percent',
        value: 10,
        maxDiscount: 50000,
        minOrderAmount: 200000,
        isPublic: true,
        description: { vi: 'Giảm 10% tối đa 50.000đ cho đơn từ 200.000đ', en: '10% off up to 50,000đ for orders from 200,000đ' },
      },
      {
        code: 'FREESHIP',
        type: 'free_shipping',
        value: 0,
        minOrderAmount: 250000,
        isPublic: true,
        description: { vi: 'Miễn phí vận chuyển cho đơn từ 250.000đ', en: 'Free shipping for orders from 250,000đ' },
      },
      {
        code: 'CHAOBAN',
        type: 'fixed',
        value: 30000,
        minOrderAmount: 150000,
        usagePerCustomer: 1,
        isPublic: true,
        description: { vi: 'Giảm 30.000đ cho đơn đầu tiên từ 150.000đ', en: '30,000đ off your first order from 150,000đ' },
      },
    ])

    await Banner.createMany([
      {
        position: 'hero',
        title: { vi: 'Chỉ có không khí trong lành', en: 'Nothing but naturally fresh air' },
        subtitle: {
          vi: 'Hạt khử mùi từ khoáng chất tự nhiên. Loại bỏ mùi hôi, không che mùi, không hương liệu.',
          en: 'Deodorizing beads from natural minerals. Removes odors, never masks them, no fragrance.',
        },
        ctaLabel: { vi: 'Khám phá sản phẩm', en: 'Explore products' },
        linkUrl: '/products',
        sortOrder: 0,
      },
      {
        position: 'hero',
        title: { vi: 'Tủ lạnh sạch mùi, thực phẩm an tâm', en: 'A fresh fridge you can trust' },
        subtitle: {
          vi: 'An toàn khi đặt gần thực phẩm. Một túi dùng đến 12 tháng.',
          en: 'Safe near food. One pack lasts up to 12 months.',
        },
        ctaLabel: { vi: 'Mua cho tủ lạnh', en: 'Shop for fridge' },
        linkUrl: '/products/fridge',
        sortOrder: 1,
      },
      {
        position: 'hero',
        title: { vi: 'Xe luôn thơm tho, không mùi nhân tạo', en: 'A fresh car without fake scents' },
        subtitle: {
          vi: 'Khử mùi khói, mùi ẩm trong xe mà không gây đau đầu như sáp thơm.',
          en: 'Removes smoke and damp odors without the headaches of air fresheners.',
        },
        ctaLabel: { vi: 'Mua cho xe hơi', en: 'Shop for car' },
        linkUrl: '/products/car',
        sortOrder: 2,
      },
    ])

    await Faq.createMany([
      {
        group: 'usage',
        showOnHome: true,
        sortOrder: 0,
        question: { vi: 'Hạt khử mùi Enso khác gì sáp thơm hay tinh dầu?', en: 'How is Enso different from air fresheners or essential oils?' },
        answer: {
          vi: 'Sáp thơm và tinh dầu che mùi bằng một mùi khác. Enso hấp phụ và loại bỏ phân tử gây mùi, không thêm hương liệu, nên không khí chỉ còn lại sự trong lành.',
          en: 'Air fresheners and oils cover odors with another scent. Enso adsorbs and removes odor molecules without adding fragrance, so the air is simply fresh.',
        },
      },
      {
        group: 'usage',
        showOnHome: true,
        sortOrder: 1,
        question: { vi: 'Một túi dùng được bao lâu?', en: 'How long does one pack last?' },
        answer: {
          vi: 'Đến 12 tháng nếu bạn làm khô hạt định kỳ mỗi 30 ngày. Đặt hàng trên website, chúng tôi sẽ gửi email nhắc lịch làm khô.',
          en: 'Up to 12 months if you dry the beads every 30 days. Order on our website and we will email you a drying reminder.',
        },
      },
      {
        group: 'usage',
        showOnHome: true,
        sortOrder: 2,
        question: { vi: 'Có an toàn khi đặt trong tủ lạnh không?', en: 'Is it safe in the fridge?' },
        answer: {
          vi: 'Có. Hạt làm từ khoáng chất tự nhiên, không hương liệu, được thiết kế để dùng an toàn ở nơi bảo quản thực phẩm.',
          en: 'Yes. The beads are natural minerals with no fragrance and are designed for safe use where food is stored.',
        },
      },
      {
        group: 'usage',
        showOnHome: true,
        sortOrder: 3,
        question: { vi: 'Vì sao mỗi không gian lại có một sản phẩm riêng?', en: 'Why is there a separate product for each space?' },
        answer: {
          vi: 'Mỗi không gian có loại mùi và độ ẩm khác nhau. Sản phẩm chuyên dụng giúp khử mùi hiệu quả hơn so với một sản phẩm dùng chung.',
          en: 'Each space has different odors and humidity. A dedicated product removes odors more effectively than a one-size-fits-all product.',
        },
      },
      {
        group: 'shipping',
        showOnHome: true,
        sortOrder: 4,
        question: { vi: 'Bao lâu thì tôi nhận được hàng?', en: 'How long does delivery take?' },
        answer: {
          vi: 'Thường từ 2-4 ngày làm việc tuỳ khu vực. Nội thành Đà Nẵng có thể nhận trong ngày hoặc hôm sau.',
          en: 'Usually 2-4 business days depending on your area. Inner Da Nang can receive the same or next day.',
        },
      },
      {
        group: 'payment',
        showOnHome: false,
        sortOrder: 5,
        question: { vi: 'Tôi có thể thanh toán bằng cách nào?', en: 'How can I pay?' },
        answer: {
          vi: 'Bạn có thể thanh toán khi nhận hàng (COD) hoặc thanh toán online qua VNPay (thẻ ATM, Visa/Master, QR ngân hàng).',
          en: 'You can pay cash on delivery (COD) or online via VNPay (ATM cards, Visa/Master, banking QR).',
        },
      },
      {
        group: 'payment',
        showOnHome: false,
        sortOrder: 6,
        question: { vi: 'Tôi có thể xuất hoá đơn VAT không?', en: 'Can I get a VAT invoice?' },
        answer: {
          vi: 'Có. Chọn "Xuất hoá đơn công ty" ở bước thanh toán và nhập thông tin doanh nghiệp, hoá đơn điện tử sẽ được gửi qua email.',
          en: 'Yes. Tick "Company invoice" at checkout and enter your company details; the e-invoice will be emailed to you.',
        },
      },
    ])

    await Retailer.create({
      type: 'store',
      name: 'Văn phòng Enso Dana',
      address: '100 Lê Sỹ, phường Hoà Xuân, TP. Đà Nẵng',
      provinceCode: 48,
      phone: '0852795939',
      mapUrl: 'https://www.google.com/maps/search/?api=1&query=100+L%C3%AA+S%E1%BB%B9+H%C3%B2a+Xu%C3%A2n+%C4%90%C3%A0+N%E1%BA%B5ng',
    })

    for (const [index, page] of PAGES.entries()) {
      await Page.create({ ...page, sortOrder: index })
    }
    for (const post of POSTS) {
      await Post.create({ ...post, publishedAt: DateTime.now() })
    }
  }
}
