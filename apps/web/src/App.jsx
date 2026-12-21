import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  FaArrowRight,
  FaBell,
  FaBolt,
  FaBoxOpen,
  FaBriefcase,
  FaBuilding,
  FaCalendarCheck,
  FaCartShopping,
  FaCheck,
  FaChevronDown,
  FaCircleCheck,
  FaCloudArrowUp,
  FaCopy,
  FaCreditCard,
  FaEnvelope,
  FaFileInvoice,
  FaGift,
  FaHeart,
  FaHouse,
  FaIdCard,
  FaLayerGroup,
  FaLocationDot,
  FaMagnifyingGlass,
  FaMinus,
  FaPaintbrush,
  FaPalette,
  FaPhone,
  FaPlus,
  FaPrint,
  FaRegHeart,
  FaRotateRight,
  FaShieldHalved,
  FaShirt,
  FaSliders,
  FaStar,
  FaTag,
  FaTruckFast,
  FaUser,
  FaWandMagicSparkles,
  FaWhatsapp,
  FaXmark,
} from 'react-icons/fa6';

const brand = "Dee’s KraftPrint Hub";

const productImages = {
  tshirt: '/assets/product-tshirt.jpg',
  mug: '/assets/product-mug.jpg',
  laptop: '/assets/product-laptop.jpg',
  banner: '/assets/banner.jpg',
  cards: '/assets/product-cards.jpg',
};

const colorSwatches = {
  White: '#ffffff',
  Black: '#111827',
  Navy: '#07142d',
  Orange: '#ff5a14',
  Blue: '#2563eb',
  'Full color': 'linear-gradient(135deg, #ff5a14, #eab308, #2563eb)',
  'Black and gold': 'linear-gradient(135deg, #111827 55%, #d4af37 55%)',
  Minimal: '#e2e8f0',
  'Matte black': '#1e293b',
  Transparent: 'repeating-conic-gradient(#cbd5e1 0% 25%, #fff 0% 50%) 50% / 10px 10px',
};

const products = [
  {
    id: 'round-neck-tshirt',
    name: 'Round Neck T-shirt',
    category: 'Apparel',
    subcategory: 'Custom T-shirts',
    price: 4500,
    image: productImages.tshirt,
    badge: 'Best Seller',
    tags: ['shirt', 'tshirt', 'fashion', 'campaign'],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['White', 'Black', 'Navy', 'Orange'],
    materials: ['180GSM Cotton', '220GSM Heavy Cotton', 'Dry Fit'],
    finishes: ['DTF Full Color', 'Screen Print', 'Embroidery'],
    positions: ['Front Center', 'Left Chest', 'Back Large', 'Front + Back'],
    estimate: '2-4 business days',
  },
  {
    id: 'corporate-mug',
    name: 'Corporate Ceramic Mug',
    category: 'Promotional Items',
    subcategory: 'Mugs & Drinkware',
    price: 3200,
    image: productImages.mug,
    badge: 'Fast Dispatch',
    tags: ['mug', 'magic mug', 'photo mug', 'sublimation mug'],
    sizes: ['11oz', '15oz'],
    colors: ['White', 'Black', 'Blue'],
    materials: ['Grade-A Ceramic', 'Magic Heat-Reveal Ceramic'],
    finishes: ['Full Wrap Sublimation', 'UV Gloss'],
    positions: ['Front', 'Wraparound', 'Two-Sided'],
    estimate: '1-3 business days',
  },
  {
    id: 'business-cards',
    name: 'Matte Business Cards',
    category: 'Business Essentials',
    subcategory: 'Pack of 100 Cards',
    price: 12000,
    image: productImages.cards,
    badge: 'Premium Finish',
    tags: ['business cards', 'cards', 'complimentary cards'],
    sizes: ['Standard (3.5×2")', 'Square (2.5×2.5")', 'Folded'],
    colors: ['Full color', 'Black and gold', 'Minimal'],
    materials: ['350gsm Matte', '450gsm Soft Touch', '600gsm Duplex'],
    finishes: ['Matte Lamination', 'Spot UV', 'Gold Foil'],
    positions: ['Double-Sided', 'Single-Sided'],
    estimate: '2-3 business days',
  },
  {
    id: 'roll-up-banner',
    name: 'Executive Roll-up Banner',
    category: 'Signage',
    subcategory: 'Large Format Display',
    price: 45000,
    image: productImages.banner,
    badge: 'Event Ready',
    tags: ['banner', 'roll up', 'poster', 'large format'],
    sizes: ['2×5ft', '3×6ft', '4×6ft'],
    colors: ['Full color'],
    materials: ['PVC Flex', 'Anti-Curl Greyback', 'Outdoor Vinyl'],
    finishes: ['Matte Anti-Glare', 'High Gloss'],
    positions: ['Full Face'],
    estimate: '2-5 business days',
  },
  {
    id: 'laptop-branding',
    name: 'Laptop Branding Kit',
    category: 'Branding',
    subcategory: 'Precision Vinyl Wraps',
    price: 8500,
    image: productImages.laptop,
    badge: 'Startup Favorite',
    tags: ['laptop', 'stickers', 'vinyl', 'branding'],
    sizes: ['13 inch', '14 inch', '15 inch', 'Custom'],
    colors: ['Full color', 'Matte black', 'Transparent'],
    materials: ['3M Cast Vinyl', 'Matte Lamination', 'Gloss Lamination'],
    finishes: ['Die-Cut Contour', 'Full Lid Wrap'],
    positions: ['Top Lid', 'Lid + Palm Rest'],
    estimate: '2-4 business days',
  },
  {
    id: 'id-lanyard',
    name: 'ID Cards & Lanyards',
    category: 'Office Branding',
    subcategory: 'Staff & Event Access',
    price: 2500,
    image: productImages.cards,
    badge: 'Bulk Ready',
    tags: ['id cards', 'lanyards', 'schools', 'staff'],
    sizes: ['Portrait', 'Landscape'],
    colors: ['Full color'],
    materials: ['CR80 PVC Card', 'Satin Branded Lanyard', 'Metal Clip'],
    finishes: ['Double-Sided Print', 'QR / Barcode Variable'],
    positions: ['Front + Back'],
    estimate: '3-5 business days',
  },
];

const categories = [
  { name: 'Apparel', count: '18+ items', items: 'T-shirts, polos, hoodies, jerseys, caps', image: productImages.tshirt, icon: <FaShirt /> },
  { name: 'Promotional Items', count: '24+ items', items: 'Mugs, pens, gift boxes, keyholders, souvenirs', image: productImages.mug, icon: <FaGift /> },
  { name: 'Business Essentials', count: '15+ items', items: 'Cards, flyers, brochures, letterheads', image: productImages.cards, icon: <FaBriefcase /> },
  { name: 'Signage', count: '12+ items', items: 'Flex banners, roll-up banners, posters', image: productImages.banner, icon: <FaLayerGroup /> },
  { name: 'Office Branding', count: '14+ items', items: 'ID cards, lanyards, notebooks, stationery', image: productImages.cards, icon: <FaIdCard /> },
  { name: 'Branding', count: '20+ items', items: 'Labels, stickers, packaging, vinyl wraps', image: productImages.laptop, icon: <FaPalette /> },
];

const trustedBrands = [
  'KoraPay',
  'Verve Studio',
  'Lagos Tech Hub',
  'Zenith Events',
  'Aether Logistics',
  'Crestline Homes',
  'Nova Microfinance',
  'Urban Roast NG',
];

const processSteps = [
  { step: '01', title: 'Choose Product', desc: 'Pick your item, size, paper or fabric grade, and finishing.' },
  { step: '02', title: 'Upload Artwork', desc: 'Drop your AI, PDF, SVG, or PNG file—or request our studio team.' },
  { step: '03', title: 'Approve Proof', desc: 'Review a crisp digital mockup before a single sheet goes to press.' },
  { step: '04', title: 'Precision Print', desc: 'Calibrated offset, DTF, and large-format production in Lagos.' },
  { step: '05', title: 'Fast Delivery', desc: 'Tracked dispatch across Lagos and all 36 states nationwide.' },
];

const testimonials = [
  {
    quote: 'Our 500-unit onboarding boxes and embroidered polos arrived 24 hours ahead of schedule. The color accuracy matched our brand guide.',
    author: 'Tunde Adeyemi',
    role: 'Head of Operations, KoraPay',
  },
  {
    quote: 'The live customizer and instant quote saved our agency days of back-and-forth emails. Easily the cleanest print experience in Nigeria.',
    author: 'Chidinma Okafor',
    role: 'Creative Director, Verve Studio',
  },
  {
    quote: 'From Spot UV business cards to 12 roll-up banners for our Lekki summit, the finishing quality felt truly international.',
    author: 'Ibrahim Musa',
    role: 'Events Lead, Lagos Tech Hub',
  },
];

const faqs = [
  {
    q: 'What artwork file formats do you accept?',
    a: 'We accept AI, EPS, PDF, PSD, SVG, and high-resolution PNG or JPEG files (300 DPI recommended). If you only have a rough logo or idea, our in-house designers can prepare print-ready artwork for you.',
  },
  {
    q: 'How do bulk discounts work?',
    a: 'Discounts apply automatically in the live customizer and Instant Quote calculator: 8% off for 50–99 units, 15% off for 100–249 units, and 22% off for 250+ units.',
  },
  {
    q: 'How fast is delivery within Lagos and outside Lagos?',
    a: 'Standard production takes 2–4 business days. Express 24-hour turnaround is available for select Lagos orders placed before 12:00 PM. Nationwide delivery takes 2–5 business days via tracked courier.',
  },
  {
    q: 'Can I see a proof before production starts?',
    a: 'Yes. Every custom order receives a digital proof for your approval before we begin printing, ensuring zero surprises on layout, spelling, or sizing.',
  },
];

const services = [
  { title: 'Offset & Digital Printing', desc: 'Crisp CMYK color calibration for business cards, flyers, brochures, and catalogues.' },
  { title: 'Corporate Gifting & Merch', desc: 'Curated welcome kits, branded mugs, notebooks, and executive gift boxes.' },
  { title: 'Apparel & Embroidery', desc: 'DTF, screen printing, and high-density embroidery on heavyweight cotton.' },
  { title: 'Large Format & Signage', desc: 'Roll-up banners, backdrops, vinyl wraps, and weather-resistant outdoor flex.' },
  { title: 'Packaging & Labels', desc: 'Custom die-cut boxes, product sleeves, tamper seals, and waterproof stickers.' },
  { title: 'Brand & Print Design', desc: 'Dedicated studio designers to turn rough concepts into press-ready files.' },
];

const portfolio = [
  { title: 'Tech Startup Launch Kit', type: 'Corporate branding', image: productImages.cards },
  { title: 'Church Conference Shirts', type: 'Churches', image: productImages.tshirt },
  { title: 'Restaurant Mug Campaign', type: 'Restaurants', image: productImages.mug },
  { title: 'Event Summit Banners', type: 'Campaigns', image: productImages.banner },
  { title: 'School ID & Lanyard System', type: 'Schools', image: productImages.cards },
  { title: 'Fashion Brand Packaging', type: 'Apparel', image: productImages.laptop },
];

const orderSteps = [
  'Order Received',
  'Artwork Review',
  'Design Proof Sent',
  'Customer Approval',
  'Printing',
  'Quality Check',
  'Packaging',
  'Shipped',
  'Delivered',
];

const formatNaira = (value) =>
  new Intl.NumberFormat('en-NG', {
    style: 'currency',
    currency: 'NGN',
    maximumFractionDigits: 0,
  }).format(value);

const getBulkRate = (qty) => {
  if (qty >= 250) return 0.78;
  if (qty >= 100) return 0.85;
  if (qty >= 50) return 0.92;
  return 1;
};

function Logo({ onClick }) {
  return (
    <button type="button" className="ph-logo" onClick={onClick} aria-label={`${brand} home`}>
      <img src="/logo.svg" alt={brand} className="ph-logo-mark" />
    </button>
  );
}

function SectionTitle({ eyebrow, title, text, align = 'center' }) {
  return (
    <div className={`ph-section-title ${align === 'left' ? 'ph-align-left' : ''}`}>
      {eyebrow && <span className="ph-eyebrow">{eyebrow}</span>}
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </div>
  );
}

function ProductCard({ product, liked, onLike, onConfigure, onAdd }) {
  return (
    <article className="ph-product-card">
      <div className="ph-product-media">
        {product.badge && <span className="ph-badge">{product.badge}</span>}
        <button
          type="button"
          className={`ph-like ${liked ? 'active' : ''}`}
          onClick={() => onLike(product)}
          aria-label={`Save ${product.name}`}
        >
          {liked ? <FaHeart /> : <FaRegHeart />}
        </button>
        <img src={product.image} alt={product.name} loading="lazy" />
        <button type="button" className="ph-quick-customize" onClick={() => onConfigure(product)}>
          <FaSliders /> Live Customizer
        </button>
      </div>
      <div className="ph-product-body">
        <div className="ph-product-meta">
          <small>{product.category}</small>
          <span className="ph-rating"><FaStar /> 4.9</span>
        </div>
        <h3>{product.name}</h3>
        <p>{product.subcategory}</p>
        <div className="ph-product-price-row">
          <div>
            <span className="ph-price-label">Starting at</span>
            <strong>{formatNaira(product.price)}</strong>
          </div>
          <span className="ph-bulk-pill">Save up to 22%</span>
        </div>
        <div className="ph-card-actions">
          <button type="button" onClick={() => onConfigure(product)}>Customize</button>
          <button type="button" onClick={() => onAdd(product)}><FaCartShopping /> Add</button>
        </div>
      </div>
    </article>
  );
}

function InstantQuoteWizard({ onAddToCart, onNotify }) {
  const [selectedId, setSelectedId] = useState(products[0].id);
  const product = products.find((p) => p.id === selectedId) || products[0];
  const [size, setSize] = useState(product.sizes[0]);
  const [material, setMaterial] = useState(product.materials[0]);
  const [finishing, setFinishing] = useState(product.finishes[0]);
  const [quantity, setQuantity] = useState(100);
  const [express, setExpress] = useState(false);

  const handleProductChange = (nextId) => {
    const next = products.find((p) => p.id === nextId) || products[0];
    setSelectedId(nextId);
    setSize(next.sizes[0]);
    setMaterial(next.materials[0]);
    setFinishing(next.finishes[0]);
  };

  const rate = getBulkRate(quantity);
  const finishMultiplier = finishing.includes('Foil') || finishing.includes('Embroidery') || finishing.includes('Spot UV') ? 1.15 : 1;
  const expressFee = express ? 7500 : 0;
  const rawTotal = Math.round(product.price * finishMultiplier * quantity);
  const discountedSubtotal = Math.round(rawTotal * rate);
  const savings = rawTotal - discountedSubtotal;
  const finalTotal = discountedSubtotal + expressFee;
  const unitPrice = Math.round(discountedSubtotal / quantity);

  return (
    <div className="ph-quote-wizard">
      <div className="ph-quote-controls">
        <div className="ph-quote-step">
          <span className="ph-step-num">1</span>
          <div>
            <h4>Select Product</h4>
            <div className="ph-pill-group">
              {products.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className={selectedId === item.id ? 'active' : ''}
                  onClick={() => handleProductChange(item.id)}
                >
                  {item.name}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="ph-quote-step">
          <span className="ph-step-num">2</span>
          <div className="ph-quote-selects">
            <label>
              Size
              <select value={size} onChange={(e) => setSize(e.target.value)}>
                {product.sizes.map((s) => <option key={s}>{s}</option>)}
              </select>
            </label>
            <label>
              Material
              <select value={material} onChange={(e) => setMaterial(e.target.value)}>
                {product.materials.map((m) => <option key={m}>{m}</option>)}
              </select>
            </label>
            <label>
              Finishing
              <select value={finishing} onChange={(e) => setFinishing(e.target.value)}>
                {product.finishes.map((f) => <option key={f}>{f}</option>)}
              </select>
            </label>
          </div>
        </div>

        <div className="ph-quote-step">
          <span className="ph-step-num">3</span>
          <div>
            <div className="ph-qty-header">
              <h4>Quantity: <strong>{quantity} units</strong></h4>
              {savings > 0 && <span className="ph-savings-tag">Saving {Math.round((1 - rate) * 100)}%</span>}
            </div>
            <input
              type="range"
              min="10"
              max="500"
              step="5"
              value={quantity}
              onChange={(e) => setQuantity(Number(e.target.value))}
              className="ph-range"
            />
            <div className="ph-pill-group">
              {[25, 50, 100, 250, 500].map((preset) => (
                <button
                  key={preset}
                  type="button"
                  className={quantity === preset ? 'active' : ''}
                  onClick={() => setQuantity(preset)}
                >
                  {preset} pcs
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="ph-quote-step">
          <span className="ph-step-num">4</span>
          <div>
            <h4>Turnaround & Delivery</h4>
            <div className="ph-delivery-toggle">
              <button type="button" className={!express ? 'active' : ''} onClick={() => setExpress(false)}>
                <strong>Standard ({product.estimate})</strong>
                <span>Included</span>
              </button>
              <button type="button" className={express ? 'active' : ''} onClick={() => setExpress(true)}>
                <strong>Express 24h Lagos</strong>
                <span>+{formatNaira(7500)}</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <aside className="ph-quote-summary">
        <div className="ph-quote-preview-head">
          <img src={product.image} alt={product.name} />
          <div>
            <span>Instant Quotation</span>
            <h3>{product.name}</h3>
            <p>{size} · {material} · {finishing}</p>
          </div>
        </div>

        <div className="ph-quote-breakdown">
          <div><span>Unit price</span><strong>{formatNaira(unitPrice)} / unit</strong></div>
          <div><span>Quantity</span><strong>{quantity} units</strong></div>
          {savings > 0 && (
            <div className="ph-discount-line">
              <span>Bulk discount ({Math.round((1 - rate) * 100)}%)</span>
              <strong>-{formatNaira(savings)}</strong>
            </div>
          )}
          <div><span>Turnaround</span><strong>{express ? '24 hours (Lagos)' : product.estimate}</strong></div>
          <div className="ph-quote-total">
            <span>Estimated Total</span>
            <strong>{formatNaira(finalTotal)}</strong>
          </div>
        </div>

        <div className="ph-quote-cta-stack">
          <button
            type="button"
            className="ph-btn-primary"
            onClick={() =>
              onAddToCart(product, quantity, {
                color: product.colors[0],
                size,
                material: `${material} · ${finishing}`,
                text: 'Instant Quote Spec',
                fileName: '',
                total: finalTotal,
              })
            }
          >
            Add Quote to Cart <FaArrowRight />
          </button>
          <button
            type="button"
            className="ph-btn-secondary"
            onClick={() => {
              const summary = `Dee’s KraftPrint Hub Quote: ${quantity}x ${product.name} (${size}, ${material}, ${finishing}) = ${formatNaira(finalTotal)}`;
              navigator.clipboard?.writeText(summary);
              onNotify('Quote summary copied to clipboard.');
            }}
          >
            <FaCopy /> Copy Quote Summary
          </button>
        </div>
      </aside>
    </div>
  );
}

function Configurator({ product, onClose, onAdd, onNotify }) {
  const [color, setColor] = useState(product?.colors[0] || '');
  const [size, setSize] = useState(product?.sizes[0] || '');
  const [material, setMaterial] = useState(product?.materials[0] || '');
  const [finish, setFinish] = useState(product?.finishes?.[0] || 'Standard');
  const [position, setPosition] = useState(product?.positions?.[0] || 'Front');
  const [quantity, setQuantity] = useState(25);
  const [text, setText] = useState('Your Brand');
  const [fileName, setFileName] = useState('');
  const [showGrid, setShowGrid] = useState(true);

  if (!product) return null;

  const bulkRate = getBulkRate(quantity);
  const total = Math.round(product.price * quantity * bulkRate);
  const unitPrice = Math.round(total / quantity);
  const discountPct = Math.round((1 - bulkRate) * 100);

  return (
    <div className="ph-modal-backdrop" role="dialog" aria-modal="true" aria-label={`Customize ${product.name}`}>
      <button type="button" className="ph-modal-scrim" onClick={onClose} aria-label="Close customizer" />
      <section className="ph-configurator">
        <button type="button" className="ph-close" onClick={onClose} aria-label="Close"><FaXmark /></button>
        <div className={`ph-preview ${showGrid ? 'with-grid' : ''}`}>
          <div className="ph-preview-toolbar">
            <span>Studio Mockup · {position}</span>
            <button type="button" onClick={() => setShowGrid((g) => !g)}>
              {showGrid ? 'Hide Guides' : 'Show Guides'}
            </button>
          </div>
          <div className="ph-preview-stage">
            <img src={product.image} alt={product.name} />
            <div className="ph-live-mark">
              <span>{text || 'Your Brand'}</span>
              {fileName && <small>{fileName}</small>}
            </div>
          </div>
          <div className="ph-preview-footer">
            <span><FaShieldHalved /> Print-ready color check included</span>
            <span>{color} · {size}</span>
          </div>
        </div>

        <div className="ph-config-panel">
          <span className="ph-eyebrow">{product.category}</span>
          <h2>{product.name}</h2>
          <p>{product.description || 'Configure specifications, upload vector or high-res artwork, and see live bulk pricing.'}</p>

          <label>
            Artwork Overlay Text
            <input value={text} maxLength={28} onChange={(event) => setText(event.target.value)} />
          </label>

          <div className="ph-swatch-block">
            <span>Color / Style: <strong>{color}</strong></span>
            <div className="ph-swatch-row">
              {product.colors.map((item) => (
                <button
                  key={item}
                  type="button"
                  title={item}
                  className={`ph-swatch ${color === item ? 'active' : ''}`}
                  style={{ background: colorSwatches[item] || '#cbd5e1' }}
                  onClick={() => setColor(item)}
                  aria-label={item}
                />
              ))}
            </div>
          </div>

          <div className="ph-option-grid">
            <label>
              Size
              <select value={size} onChange={(event) => setSize(event.target.value)}>
                {product.sizes.map((item) => <option key={item}>{item}</option>)}
              </select>
            </label>
            <label>
              Material
              <select value={material} onChange={(event) => setMaterial(event.target.value)}>
                {product.materials.map((item) => <option key={item}>{item}</option>)}
              </select>
            </label>
            <label>
              Finishing
              <select value={finish} onChange={(event) => setFinish(event.target.value)}>
                {(product.finishes || ['Standard']).map((item) => <option key={item}>{item}</option>)}
              </select>
            </label>
            <label>
              Print Position
              <select value={position} onChange={(event) => setPosition(event.target.value)}>
                {(product.positions || ['Front']).map((item) => <option key={item}>{item}</option>)}
              </select>
            </label>
          </div>

          <div className="ph-qty-presets">
            <label>
              Quantity
              <input
                type="number"
                min="1"
                value={quantity}
                onChange={(event) => setQuantity(Math.max(1, Number(event.target.value) || 1))}
              />
            </label>
            <div className="ph-pill-group">
              {[25, 50, 100, 250].map((preset) => (
                <button
                  key={preset}
                  type="button"
                  className={quantity === preset ? 'active' : ''}
                  onClick={() => setQuantity(preset)}
                >
                  {preset}
                </button>
              ))}
            </div>
          </div>

          <label className="ph-upload">
            <FaCloudArrowUp />
            <div>
              <strong>{fileName || 'Upload Artwork (AI, PDF, SVG, PNG, PSD)'}</strong>
              <small>Drag & drop or click to browse · Max 50MB</small>
            </div>
            <input type="file" onChange={(event) => setFileName(event.target.files?.[0]?.name || '')} />
          </label>

          <div className="ph-price-box">
            <div><span>Delivery estimate</span><strong>{product.estimate}</strong></div>
            <div>
              <span>Unit price {discountPct > 0 && <em>({discountPct}% bulk off)</em>}</span>
              <strong>{formatNaira(unitPrice)}</strong>
            </div>
            <div className="ph-price-total"><span>Total price</span><strong>{formatNaira(total)}</strong></div>
          </div>

          <div className="ph-config-actions">
            <button
              type="button"
              onClick={() => {
                onNotify('Design assistance request noted. Our studio team will reach out.');
              }}
            >
              Hire a Designer
            </button>
            <button
              type="button"
              onClick={() =>
                onAdd(product, quantity, {
                  color,
                  size,
                  material: `${material} · ${finish}`,
                  text,
                  fileName,
                  total,
                })
              }
            >
              Add to Cart
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

function CartModal({ cart, onClose, onIncrease, onDecrease, onRemove, onCheckout }) {
  const [promo, setPromo] = useState('');
  const [promoApplied, setPromoApplied] = useState(false);

  const subtotal = cart.reduce((sum, item) => sum + item.total, 0);
  const promoDiscount = promoApplied ? Math.round(subtotal * 0.1) : 0;
  const afterDiscount = subtotal - promoDiscount;
  const freeThreshold = 250000;
  const remainingForFree = Math.max(0, freeThreshold - afterDiscount);
  const progressPct = Math.min(100, Math.round((afterDiscount / freeThreshold) * 100));
  const delivery = afterDiscount >= freeThreshold || subtotal === 0 ? 0 : 3500;

  return (
    <div className="ph-modal-backdrop" role="dialog" aria-modal="true" aria-label="Shopping cart">
      <button type="button" className="ph-modal-scrim" onClick={onClose} aria-label="Close cart" />
      <aside className="ph-cart">
        <header>
          <div><span>Checkout</span><h2>Your Print Cart</h2></div>
          <button type="button" onClick={onClose} aria-label="Close"><FaXmark /></button>
        </header>

        {cart.length > 0 && (
          <div className="ph-free-shipping">
            <p>
              {remainingForFree === 0
                ? 'Unlocked: Free Express Lagos Delivery!'
                : `Add ${formatNaira(remainingForFree)} more for free Lagos delivery`}
            </p>
            <div className="ph-progress-bar"><span style={{ width: `${progressPct}%` }} /></div>
          </div>
        )}

        <div className="ph-cart-list">
          {cart.length === 0 ? (
            <div className="ph-empty">
              <FaBoxOpen />
              <h3>Your cart is empty</h3>
              <p>Customize a product or build an instant quote to start your print order.</p>
            </div>
          ) : cart.map((item) => (
            <article key={item.key} className="ph-cart-item">
              <img src={item.product.image} alt={item.product.name} />
              <div>
                <h3>{item.product.name}</h3>
                <p>{item.config.color} · {item.config.size} · {item.config.material}</p>
                <strong>{formatNaira(item.total)}</strong>
              </div>
              <div className="ph-qty">
                <button type="button" onClick={() => onDecrease(item.key)} aria-label="Decrease quantity"><FaMinus /></button>
                <span>{item.quantity}</span>
                <button type="button" onClick={() => onIncrease(item.key)} aria-label="Increase quantity"><FaPlus /></button>
              </div>
              <button type="button" className="ph-remove" onClick={() => onRemove(item.key)} aria-label="Remove item"><FaXmark /></button>
            </article>
          ))}
        </div>

        <footer>
          {cart.length > 0 && (
            <div className="ph-promo-row">
              <input
                value={promo}
                onChange={(e) => setPromo(e.target.value)}
                placeholder="Promo code (try DEES10)"
                disabled={promoApplied}
              />
              <button
                type="button"
                className="ph-promo-btn"
                onClick={() => {
                  if (promo.trim().toUpperCase() === 'DEES10') {
                    setPromoApplied(true);
                  }
                }}
                disabled={promoApplied}
              >
                {promoApplied ? 'Applied' : 'Apply'}
              </button>
            </div>
          )}
          <div><span>Subtotal</span><strong>{formatNaira(subtotal)}</strong></div>
          {promoApplied && <div className="ph-discount-line"><span>Promo (DEES10 · 10%)</span><strong>-{formatNaira(promoDiscount)}</strong></div>}
          <div><span>Delivery</span><strong>{delivery ? formatNaira(delivery) : 'Free'}</strong></div>
          <div><span>Total</span><strong>{formatNaira(afterDiscount + delivery)}</strong></div>
          <button type="button" className="ph-checkout-btn" disabled={!cart.length} onClick={onCheckout}>
            Pay Securely with Paystack
          </button>
        </footer>
      </aside>
    </div>
  );
}

function Reveal({ children, className = '', delay = 0, as: Tag = 'div' }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add('is-visible');
          io.unobserve(el);
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <Tag ref={ref} className={`ph-reveal ${className}`.trim()} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </Tag>
  );
}

export default function App() {
  const [page, setPage] = useState('Home');
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const [sortBy, setSortBy] = useState('featured');
  const [portfolioFilter, setPortfolioFilter] = useState('All');
  const [liked, setLiked] = useState({});
  const [cart, setCart] = useState([]);
  const [activeProduct, setActiveProduct] = useState(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);
  const [heroIdx, setHeroIdx] = useState(0);
  const [heroColor, setHeroColor] = useState(products[0].colors[0]);
  const [toast, setToast] = useState('');
  const [scrolled, setScrolled] = useState(false);
  const [newsletter, setNewsletter] = useState('');
  const searchRef = useRef(null);

  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        searchRef.current?.focus();
      }
      if (e.key === 'Escape') {
        setMegaOpen(false);
        setActiveProduct(null);
        setCartOpen(false);
      }
    };
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  const heroProduct = products[heroIdx] || products[0];

  const searchSuggestions = useMemo(() => {
    const value = query.trim().toLowerCase();
    if (!value) return [];
    return products
      .filter((product) => [product.name, product.subcategory, ...product.tags].some((item) => item.toLowerCase().includes(value)))
      .slice(0, 5);
  }, [query]);

  const visibleProducts = useMemo(() => {
    const value = query.trim().toLowerCase();
    const list = products.filter((product) => {
      const matchesCategory = category === 'All' || product.category === category;
      const matchesSearch = !value || [product.name, product.category, product.subcategory, ...product.tags].some((item) => item.toLowerCase().includes(value));
      return matchesCategory && matchesSearch;
    });
    if (sortBy === 'price-asc') return [...list].sort((a, b) => a.price - b.price);
    if (sortBy === 'price-desc') return [...list].sort((a, b) => b.price - a.price);
    return list;
  }, [category, query, sortBy]);

  const filteredPortfolio = portfolioFilter === 'All' ? portfolio : portfolio.filter((item) => item.type === portfolioFilter);
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const wishlistCount = Object.values(liked).filter(Boolean).length;

  const notify = (message) => {
    setToast(message);
    window.clearTimeout(window.__printHubToast);
    window.__printHubToast = window.setTimeout(() => setToast(''), 2800);
  };

  const navigate = (next) => {
    setPage(next);
    setMegaOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const addToCart = (product, quantity = 1, config = null) => {
    const resolvedConfig = config || {
      color: product.colors[0],
      size: product.sizes[0],
      material: product.materials[0],
      text: 'Standard artwork',
      fileName: '',
      total: product.price * quantity,
    };
    const key = `${product.id}-${resolvedConfig.color}-${resolvedConfig.size}-${resolvedConfig.material}-${resolvedConfig.text}`;
    setCart((current) => {
      const found = current.find((item) => item.key === key);
      if (found) {
        return current.map((item) => item.key === key ? { ...item, quantity: item.quantity + quantity, total: item.total + resolvedConfig.total } : item);
      }
      return [...current, { key, product, quantity, config: resolvedConfig, total: resolvedConfig.total }];
    });
    notify(`${product.name} added to cart.`);
  };

  const updateCartQuantity = (key, direction) => {
    setCart((current) => current
      .map((item) => {
        if (item.key !== key) return item;
        const unit = item.total / item.quantity;
        const quantity = item.quantity + direction;
        return { ...item, quantity, total: Math.round(unit * quantity) };
      })
      .filter((item) => item.quantity > 0));
  };

  const navItems = ['Home', 'Products', 'Instant Quote', 'Services', 'Corporate Solutions', 'Portfolio', 'Track Order', 'About', 'Contact'];

  return (
    <div className="ph-app">
      {toast && <div className="ph-toast"><FaCheck />{toast}</div>}

      <div className="ph-announcement">
        <span><FaBolt /> Same-day Lagos dispatch on orders before 12pm</span>
        <span>·</span>
        <span>Free delivery over ₦250,000</span>
        <span>·</span>
        <span>Use code <strong>DEES10</strong> for 10% off</span>
      </div>

      <header className={`ph-header ${scrolled ? 'scrolled' : ''}`} onMouseLeave={() => setMegaOpen(false)}>
        <div className="ph-header-main">
          <Logo onClick={() => navigate('Home')} />
          <div className="ph-search">
            <FaMagnifyingGlass />
            <input
              ref={searchRef}
              value={query}
              placeholder="Search business cards, mugs, hoodies, banners..."
              onChange={(event) => {
                setQuery(event.target.value);
                if (page !== 'Products') setPage('Products');
              }}
            />
            {query ? (
              <button type="button" className="ph-search-clear" onClick={() => setQuery('')} aria-label="Clear search">
                <FaXmark />
              </button>
            ) : (
              <kbd className="ph-kbd">⌘K</kbd>
            )}
            {searchSuggestions.length > 0 && (
              <div className="ph-suggestions">
                {searchSuggestions.map((item) => (
                  <button key={item.id} type="button" onClick={() => { setActiveProduct(item); setQuery(''); }}>
                    <img src={item.image} alt="" />
                    <div>
                      <span>{item.name}</span>
                      <p>{item.category}</p>
                    </div>
                    <small>{formatNaira(item.price)}</small>
                  </button>
                ))}
              </div>
            )}
          </div>
          <div className="ph-actions">
            <button type="button" className="ph-icon-btn" onClick={() => notify(`${wishlistCount} saved product(s).`)} aria-label="Wishlist">
              <FaHeart />{wishlistCount > 0 && <span>{wishlistCount}</span>}
            </button>
            <button type="button" className="ph-icon-btn" onClick={() => setCartOpen(true)} aria-label="Open cart">
              <FaCartShopping />{cartCount > 0 && <span>{cartCount}</span>}
            </button>
            <button type="button" className="ph-icon-btn" onClick={() => navigate('Account')} aria-label="Account">
              <FaUser /><small>Account</small>
            </button>
            <button type="button" className="ph-header-cta" onClick={() => navigate('Instant Quote')}>
              Get Quote
            </button>
          </div>
        </div>
        <nav className="ph-nav">
          {navItems.map((item) => (
            <button
              key={item}
              type="button"
              className={page === item ? 'active' : ''}
              onMouseEnter={() => setMegaOpen(item === 'Products')}
              onClick={() => navigate(item)}
            >
              {item}
              {item === 'Products' && <FaChevronDown className="ph-nav-caret" />}
            </button>
          ))}
        </nav>

        {megaOpen && (
          <div className="ph-mega-menu">
            <div className="ph-mega-grid">
              <div>
                <span className="ph-eyebrow">Categories</span>
                <div className="ph-mega-cats">
                  {categories.map((cat) => (
                    <button
                      key={cat.name}
                      type="button"
                      onClick={() => {
                        setCategory(cat.name);
                        navigate('Products');
                      }}
                    >
                      <span className="ph-mega-icon">{cat.icon}</span>
                      <div>
                        <strong>{cat.name}</strong>
                        <small>{cat.items}</small>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
              <div className="ph-mega-featured">
                <span className="ph-eyebrow">Studio Spotlight</span>
                <div className="ph-mega-card">
                  <img src={products[0].image} alt={products[0].name} />
                  <div>
                    <strong>{products[0].name}</strong>
                    <p>From {formatNaira(products[0].price)} · Bulk discounts up to 22%</p>
                    <button type="button" onClick={() => { setMegaOpen(false); setActiveProduct(products[0]); }}>
                      Launch Customizer <FaArrowRight />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </header>

      <main>
        {page === 'Home' && (
          <>
            <section className="ph-hero">
              <div className="ph-hero-bg" aria-hidden="true" />
              <div className="ph-hero-inner">
                <div className="ph-hero-copy">
                  <span className="ph-hero-pill">
                    <FaWandMagicSparkles /> Nigeria's Premier Print & Branding Studio
                  </span>
                  <h1>
                    Bring Your Brand to <span>Life in Print.</span>
                  </h1>
                  <p>
                    Enterprise-grade printing, corporate gifting, and live 2D mockup proofing—built for fast-moving teams in Lagos and nationwide.
                  </p>
                  <div className="ph-hero-ctas">
                    <button type="button" className="ph-btn-primary" onClick={() => navigate('Instant Quote')}>
                      Get Instant Quote <FaArrowRight />
                    </button>
                    <button type="button" className="ph-btn-secondary" onClick={() => navigate('Products')}>
                      Browse Catalog
                    </button>
                  </div>
                  <div className="ph-hero-metrics">
                    <div><strong>15,000+</strong><span>Orders Delivered</span></div>
                    <div><strong>4.9 / 5</strong><span>Client Rating</span></div>
                    <div><strong>24–48h</strong><span>Lagos Turnaround</span></div>
                  </div>
                </div>

                <Reveal className="ph-hero-stage" delay={180}>
                  <div className="ph-stage-tabs">
                    {products.slice(0, 5).map((item, idx) => (
                      <button
                        key={item.id}
                        type="button"
                        className={heroIdx === idx ? 'active' : ''}
                        onClick={() => {
                          setHeroIdx(idx);
                          setHeroColor(item.colors[0]);
                        }}
                      >
                        {item.name.split(' ')[0]}
                      </button>
                    ))}
                  </div>

                  <div className="ph-stage-card">
                    <div className="ph-stage-image-wrap">
                      <img src={heroProduct.image} alt={heroProduct.name} />
                      <div className="ph-float-badge top-left">
                        <FaCircleCheck /> Digital Proof Included
                      </div>
                      <div className="ph-float-badge bottom-right">
                        <span>Starting at</span>
                        <strong>{formatNaira(heroProduct.price)}</strong>
                      </div>
                    </div>

                    <div className="ph-stage-controls">
                      <div>
                        <small>{heroProduct.category}</small>
                        <h3>{heroProduct.name}</h3>
                      </div>
                      <div className="ph-stage-swatches">
                        {heroProduct.colors.map((c) => (
                          <button
                            key={c}
                            type="button"
                            className={`ph-swatch ${heroColor === c ? 'active' : ''}`}
                            style={{ background: colorSwatches[c] || '#cbd5e1' }}
                            onClick={() => setHeroColor(c)}
                            aria-label={c}
                          />
                        ))}
                      </div>
                      <button type="button" className="ph-stage-btn" onClick={() => setActiveProduct(heroProduct)}>
                        Customize <FaArrowRight />
                      </button>
                    </div>
                  </div>
                </Reveal>
              </div>
            </section>

            <section className="ph-marquee-section" aria-label="Trusted companies">
              <p>Trusted by fast-growing Nigerian startups, corporates, and institutions</p>
              <div className="ph-marquee-track">
                <div className="ph-marquee-list">
                  {[...trustedBrands, ...trustedBrands].map((name, i) => (
                    <span key={`${name}-${i}`} className="ph-brand-wordmark">{name}</span>
                  ))}
                </div>
              </div>
            </section>

            <Reveal>
              <section className="ph-strip">
                {[
                  [<FaWhatsapp key="whatsapp" />, 'Live WhatsApp updates', 'Instant order notifications'],
                  [<FaPaintbrush key="paint" />, 'Studio Mockup Proofing', 'Approve before we print'],
                  [<FaCreditCard key="card" />, 'Paystack & Transfers', 'Secure Naira checkout'],
                  [<FaTruckFast key="truck" />, 'Nationwide Dispatch', 'Lagos & all 36 states'],
                ].map(([icon, title, sub]) => (
                  <div key={title} className="ph-strip-item">
                    <span className="ph-strip-icon">{icon}</span>
                    <div>
                      <strong>{title}</strong>
                      <small>{sub}</small>
                    </div>
                  </div>
                ))}
              </section>
            </Reveal>

            <section className="ph-section">
              <SectionTitle
                eyebrow="Why choose us"
                title="Premium print, built around your brand."
                text="From color accuracy to nationwide delivery, every detail is handled with care."
              />
              <div className="ph-benefits-grid">
                {[
                  [<FaShieldHalved key="q" />, 'Premium Quality', 'Calibrated presses, rich colors, and durable finishes that make your brand look its best.'],
                  [<FaBolt key="s" />, 'Fast Turnaround', 'Reliable 24?48h Lagos options and clear timelines so you never miss a deadline.'],
                  [<FaCircleCheck key="p" />, 'Proof Before Print', 'Every order gets a digital mockup check so what you approve is what you receive.'],
                  [<FaTruckFast key="d" />, 'Nationwide Delivery', 'Tracked dispatch from Lagos to all 36 states with careful packaging.'],
                ].map(([icon, title, desc], i) => (
                  <Reveal key={title} delay={i * 70}>
                    <article className="ph-benefit-card">
                      <span className="ph-benefit-icon">{icon}</span>
                      <h3>{title}</h3>
                      <p>{desc}</p>
                    </article>
                  </Reveal>
                ))}
              </div>
            </section>

            <section className="ph-section">
              <SectionTitle
                eyebrow="Shop by category"
                title="Everything your brand needs to show up professionally."
                text="Explore curated print, apparel, signage, and corporate gifting lines."
              />
              <div className="ph-category-grid">
                {categories.map((item, i) => (
                  <Reveal key={item.name} delay={i * 60}>
                    <button type="button" className="ph-cat-card" onClick={() => { setCategory(item.name); navigate('Products'); }}>
                      <div className="ph-cat-img-wrap">
                        <img src={item.image} alt="" loading="lazy" />
                        <span className="ph-cat-count">{item.count}</span>
                      </div>
                      <span className="ph-cat-icon">{item.icon}</span>
                      <h3>{item.name}</h3>
                      <p>{item.items}</p>
                    </button>
                  </Reveal>
                ))}
              </div>
            </section>

            <section className="ph-section">
              <SectionTitle
                eyebrow="Popular products"
                title="Start with our most requested print products."
                text="Configure quantities, finishes, and artwork in seconds."
              />
              <div className="ph-products">
                {products.slice(0, 4).map((product, i) => (
                  <Reveal key={product.id} delay={i * 70}>
                    <ProductCard
                      product={product}
                      liked={liked[product.id]}
                      onLike={(item) => setLiked((next) => ({ ...next, [item.id]: !next[item.id] }))}
                      onConfigure={setActiveProduct}
                      onAdd={addToCart}
                    />
                  </Reveal>
                ))}
              </div>
            </section>

            <section className="ph-section ph-quote-section">
              <SectionTitle
                eyebrow="Instant Quote Engine"
                title="Calculate your exact print cost in real time."
                text="Transparent unit pricing with automatic bulk discounts up to 22% off."
              />
              <InstantQuoteWizard onAddToCart={addToCart} onNotify={notify} />
            </section>

            <section className="ph-section">
              <SectionTitle
                eyebrow="How it works"
                title="From artwork upload to doorstep delivery in 5 steps."
              />
              <div className="ph-process-grid">
                {processSteps.map((item, i) => (
                  <Reveal key={item.step} delay={i * 70}>
                    <article className="ph-process-card">
                      <span className="ph-process-num">{item.step}</span>
                      <h3>{item.title}</h3>
                      <p>{item.desc}</p>
                    </article>
                  </Reveal>
                ))}
              </div>
            </section>

            <section className="ph-section">
              <SectionTitle eyebrow="Client stories" title="Rated 4.9/5 by Nigerian businesses." />
              <div className="ph-testimonials-grid">
                {testimonials.map((item, i) => (
                  <Reveal key={item.author} delay={i * 80}>
                    <article className="ph-testimonial-card">
                      <div className="ph-rating"><FaStar /><FaStar /><FaStar /><FaStar /><FaStar /></div>
                      <p>"{item.quote}"</p>
                      <footer>
                        <strong>{item.author}</strong>
                        <span>{item.role}</span>
                      </footer>
                    </article>
                  </Reveal>
                ))}
              </div>
            </section>

            <section className="ph-section">
              <SectionTitle eyebrow="FAQ" title="Common questions, answered clearly." />
              <div className="ph-faq-list">
                {faqs.map((item, idx) => (
                  <Reveal key={item.q} delay={idx * 50}>
                    <div className={`ph-faq-item ${openFaq === idx ? 'open' : ''}`}>
                      <button type="button" onClick={() => setOpenFaq(openFaq === idx ? -1 : idx)}>
                        <span>{item.q}</span>
                        <FaChevronDown />
                      </button>
                      {openFaq === idx && <p>{item.a}</p>}
                    </div>
                  </Reveal>
                ))}
              </div>
            </section>

            <section className="ph-section">
              <div className="ph-cta-banner">
                <div>
                  <span className="ph-eyebrow">Ready to print?</span>
                  <h2>Need a custom corporate package or dedicated designer?</h2>
                  <p>Talk directly with our Lagos production specialists or start your order online.</p>
                </div>
                <div className="ph-cta-banner-actions">
                  <button type="button" className="ph-btn-primary" onClick={() => navigate('Instant Quote')}>
                    Get Instant Quote <FaArrowRight />
                  </button>
                  <button type="button" className="ph-btn-secondary" onClick={() => navigate('Contact')}>
                    Talk to Sales
                  </button>
                </div>
              </div>
            </section>
          </>
        )}

        {page === 'Products' && (
          <section className="ph-section ph-page">
            <SectionTitle
              eyebrow={`${visibleProducts.length} products`}
              title="Product Catalog"
              text="Configure products, upload artwork and get instant prices before checkout."
            />
            <div className="ph-catalog-toolbar">
              <div className="ph-filter-row">
                {['All', ...categories.map((item) => item.name)].map((item) => (
                  <button
                    key={item}
                    type="button"
                    className={category === item ? 'active' : ''}
                    onClick={() => setCategory(item)}
                  >
                    {item}
                  </button>
                ))}
              </div>
              <select className="ph-sort-select" value={sortBy} onChange={(e) => setSortBy(e.target.value)} aria-label="Sort products">
                <option value="featured">Sort: Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>
            <div className="ph-products">
              {visibleProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  liked={liked[product.id]}
                  onLike={(item) => setLiked((next) => ({ ...next, [item.id]: !next[item.id] }))}
                  onConfigure={setActiveProduct}
                  onAdd={addToCart}
                />
              ))}
            </div>
          </section>
        )}

        {page === 'Instant Quote' && (
          <section className="ph-section ph-page">
            <SectionTitle
              eyebrow="Live Pricing Calculator"
              title="Instant Print Quote"
              text="Configure your exact specifications, preview bulk discounts, and add directly to your cart."
            />
            <InstantQuoteWizard onAddToCart={addToCart} onNotify={notify} />
          </section>
        )}

        {page === 'Services' && (
          <section className="ph-section ph-page">
            <SectionTitle eyebrow="Design, print, brand" title="Services built for fast-moving Nigerian businesses." />
            <div className="ph-service-grid">
              {services.map((item) => (
                <article key={item.title}>
                  <span className="ph-service-icon"><FaPrint /></span>
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </article>
              ))}
            </div>
          </section>
        )}

        {page === 'Corporate Solutions' && (
          <section className="ph-section ph-page ph-corporate">
            <SectionTitle
              eyebrow="For companies and teams"
              title="Corporate printing without the back-and-forth."
              text="Bulk discounts, dedicated account managers, recurring orders and approval workflows for SMEs, schools, churches, agencies and large organizations."
            />
            <div className="ph-corp-grid">
              {[
                ['Bulk Volume Discounts', 'Up to 22% off high-volume corporate runs and event merch.'],
                ['Custom Quotations & LPOs', 'Formal PDF invoices and purchase-order friendly billing.'],
                ['Dedicated Account Managers', 'One point of contact from artwork check to multi-site delivery.'],
                ['Recurring Brand Kits', 'Store approved templates for instant staff onboarding reorders.'],
                ['Executive Gift Boxes', 'Curated branded notebooks, flasks, pens, and apparel sets.'],
                ['Multi-Location Dispatch', 'Split deliveries across Lagos, Abuja, Port Harcourt, and beyond.'],
              ].map(([title, desc]) => (
                <article key={title}>
                  <span className="ph-service-icon"><FaBuilding /></span>
                  <h3>{title}</h3>
                  <p>{desc}</p>
                </article>
              ))}
            </div>
          </section>
        )}

        {page === 'Portfolio' && (
          <section className="ph-section ph-page">
            <SectionTitle eyebrow="Completed work" title="Portfolio" text="Filter examples by industry and project type." />
            <div className="ph-filter-row">
              {['All', ...new Set(portfolio.map((item) => item.type))].map((item) => (
                <button
                  key={item}
                  type="button"
                  className={portfolioFilter === item ? 'active' : ''}
                  onClick={() => setPortfolioFilter(item)}
                >
                  {item}
                </button>
              ))}
            </div>
            <div className="ph-portfolio-grid">
              {filteredPortfolio.map((item) => (
                <article key={item.title}>
                  <img src={item.image} alt={item.title} loading="lazy" />
                  <span>{item.type}</span>
                  <h3>{item.title}</h3>
                </article>
              ))}
            </div>
          </section>
        )}

        {page === 'Track Order' && (
          <section className="ph-section ph-page">
            <SectionTitle eyebrow="Transparent workflow" title="Track Order" text="See exactly where your order is from artwork review to delivery." />
            <div className="ph-track-card">
              <label>Order number<input placeholder="e.g. DK-2026-0188" /></label>
              <button type="button" onClick={() => notify('Demo order status loaded.')}>Track Order</button>
            </div>
            <div className="ph-progress">
              {orderSteps.map((step, index) => (
                <div key={step} className={index < 5 ? 'done' : ''}>
                  <span>{index + 1}</span>
                  <p>{step}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {page === 'About' && (
          <section className="ph-section ph-page ph-about">
            <SectionTitle
              eyebrow="Premium, fast, reliable"
              title="A modern print platform for brands that need to move."
              text="Dee’s KraftPrint Hub serves startups, SMEs, churches, schools, corporates, event planners, fashion brands and individuals with production-quality print workflows."
            />
            <div className="ph-service-grid">
              {[
                ['Color Calibrated Presses', 'Consistent brand colors across paper, cotton, ceramic, and vinyl.'],
                ['Human Proofing Team', 'Every uploaded file is checked for bleed, resolution, and margins.'],
                ['Transparent Pricing', 'No hidden setup fees—see unit and bulk rates upfront.'],
                ['Fast Turnaround', '24–48 hour express options for urgent Lagos events and launches.'],
                ['Premium Materials', 'Heavyweight stocks, soft-touch laminates, and Grade-A blanks.'],
                ['Nationwide Reach', 'Reliable courier partnerships across all 36 Nigerian states.'],
              ].map(([title, desc]) => (
                <article key={title}>
                  <span className="ph-service-icon"><FaTag /></span>
                  <h3>{title}</h3>
                  <p>{desc}</p>
                </article>
              ))}
            </div>
          </section>
        )}

        {page === 'Contact' && (
          <section className="ph-section ph-page">
            <SectionTitle eyebrow="Talk to us" title="Contact Dee’s KraftPrint Hub" text="Request a quote, book design consultation, or ask about bulk/corporate orders." />
            <div className="ph-contact-grid">
              <form onSubmit={(event) => { event.preventDefault(); event.currentTarget.reset(); notify('Quote request submitted.'); }}>
                <input required placeholder="Full name" />
                <input required type="email" placeholder="Email address" />
                <input required placeholder="Phone or WhatsApp number" />
                <select>{categories.map((item) => <option key={item.name}>{item.name}</option>)}</select>
                <textarea required rows="5" placeholder="Tell us what you want to print, quantity, deadline and delivery city." />
                <button type="submit">Submit Quote Request</button>
              </form>
              <aside>
                <h3>Studio & Support</h3>
                <p><FaWhatsapp /> WhatsApp: +234 801 234 5678</p>
                <p><FaPhone /> Phone: +234 701 555 0199</p>
                <p><FaEnvelope /> hello@kraftprinthub.ng</p>
                <p><FaLocationDot /> Lekki Phase 1, Lagos, Nigeria</p>
              </aside>
            </div>
          </section>
        )}

        {page === 'Account' && (
          <section className="ph-section ph-page">
            <SectionTitle eyebrow="Customer dashboard" title="Manage orders, proofs, invoices and saved artwork." />
            <div className="ph-dashboard-grid">
              {[
                [<FaTruckFast key="track" />, 'Track active orders', 'Real-time production stage updates'],
                [<FaRotateRight key="reorder" />, 'One-click reorders', 'Repeat past print runs with saved specs'],
                [<FaFileInvoice key="invoice" />, 'Download invoices', 'Tax-ready PDF receipts and LPOs'],
                [<FaCloudArrowUp key="artwork" />, 'Saved artwork library', 'Access approved brand files anytime'],
                [<FaBell key="proofs" />, 'Proofs awaiting approval', 'Review and sign off digital mockups'],
                [<FaCalendarCheck key="bookings" />, 'Design consultations', 'Schedule time with our studio team'],
              ].map(([icon, label, desc]) => (
                <article key={label}>
                  <span className="ph-service-icon">{icon}</span>
                  <h3>{label}</h3>
                  <p>{desc}</p>
                </article>
              ))}
            </div>
          </section>
        )}
      </main>

      <footer className="ph-footer">
        <div className="ph-footer-top">
          <div className="ph-footer-brand">
            <Logo onClick={() => navigate('Home')} />
            <p>Premium online printing, corporate branding, promotional merchandise and design services for Nigeria.</p>
            <div className="ph-footer-contact">
              <span><FaPhone /> +234 801 234 5678</span>
              <span><FaEnvelope /> hello@kraftprinthub.ng</span>
              <span><FaLocationDot /> Lekki Phase 1, Lagos, Nigeria</span>
            </div>
          </div>
          <div className="ph-footer-col">
            <h3>Platform</h3>
            {navItems.slice(1, 6).map((item) => <button key={item} type="button" onClick={() => navigate(item)}>{item}</button>)}
            <button type="button" onClick={() => navigate('Track Order')}>Track Order</button>
          </div>
          <div className="ph-footer-col">
            <h3>Company</h3>
            <button type="button" onClick={() => navigate('About')}>About Us</button>
            <button type="button" onClick={() => navigate('Portfolio')}>Portfolio</button>
            <button type="button" onClick={() => navigate('Contact')}>Contact</button>
            <button type="button" onClick={() => navigate('Corporate Solutions')}>Corporate Solutions</button>
          </div>
          <div className="ph-footer-col ph-footer-newsletter">
            <h3>Get print tips & offers</h3>
            <p>Join Nigerian brands getting exclusive deals and production tips.</p>
            <form className="ph-newsletter-form" onSubmit={(e) => { e.preventDefault(); if (newsletter.trim()) { notify('Thanks! You are subscribed.'); setNewsletter(''); } }}>
              <input type="email" required value={newsletter} onChange={(e) => setNewsletter(e.target.value)} placeholder="Enter your email" />
              <button type="submit">Subscribe</button>
            </form>
            <div className="ph-footer-payments">
              <span className="ph-pay-badge">Paystack</span>
              <span className="ph-pay-badge">Visa</span>
              <span className="ph-pay-badge">Mastercard</span>
              <span className="ph-pay-badge">Bank Transfer</span>
            </div>
          </div>
        </div>
        <div className="ph-footer-bottom">
          <p>? {new Date().getFullYear()} Dee's KraftPrint Hub. All rights reserved.</p>
          <div className="ph-footer-bottom-links">
            <span>Privacy Policy</span>
            <span>Terms of Service</span>
          </div>
        </div>
      </footer>

      <a
        href="https://wa.me/2348012345678"
        target="_blank"
        rel="noreferrer"
        className="ph-whatsapp-fab"
        aria-label="Chat on WhatsApp"
      >
        <FaWhatsapp />
        <span>Chat with Studio</span>
      </a>

      <nav className="ph-mobile-nav">
        {[
          ['Home', <FaHouse key="home" />],
          ['Products', <FaLayerGroup key="products" />],
          ['Quote', <FaSliders key="quote" />],
          ['Cart', <FaCartShopping key="cart" />],
          ['Account', <FaUser key="account" />],
        ].map(([label, icon]) => (
          <button
            key={label}
            type="button"
            className={(label === 'Cart' && cartOpen) || (label === 'Quote' && page === 'Instant Quote') || page === label ? 'active' : ''}
            onClick={() => label === 'Cart' ? setCartOpen(true) : label === 'Quote' ? navigate('Instant Quote') : navigate(label)}
          >
            {icon}<span>{label}</span>{label === 'Cart' && cartCount > 0 && <strong>{cartCount}</strong>}
          </button>
        ))}
      </nav>

      <Configurator
        key={activeProduct?.id || 'none'}
        product={activeProduct}
        onClose={() => setActiveProduct(null)}
        onNotify={notify}
        onAdd={(product, quantity, config) => {
          addToCart(product, quantity, config);
          setActiveProduct(null);
          setCartOpen(true);
        }}
      />
      {cartOpen && (
        <CartModal
          cart={cart}
          onClose={() => setCartOpen(false)}
          onIncrease={(key) => updateCartQuantity(key, 1)}
          onDecrease={(key) => updateCartQuantity(key, -1)}
          onRemove={(key) => setCart((current) => current.filter((item) => item.key !== key))}
          onCheckout={() => {
            setCart([]);
            setCartOpen(false);
            notify('Paystack payment initialized. Order received!');
          }}
        />
      )}
    </div>
  );
}
