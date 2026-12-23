import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  fetchOrderStatus,
  submitOrderToAws,
  submitQuoteToAws,
  uploadArtworkToS3,
} from './lib/awsApi';
import {
  FaArrowRight,
  FaBell,
  FaBoxOpen,
  FaBriefcase,
  FaBuilding,
  FaCalendarCheck,
  FaCartShopping,
  FaCheck,
  FaChevronDown,
  FaCloudArrowUp,
  FaCopy,
  FaCreditCard,
  FaEnvelope,
  FaFileInvoice,
  FaGift,
  FaHeart,
  FaHouse,
  FaLayerGroup,
  FaLocationDot,
  FaMagnifyingGlass,
  FaMinus,
  FaPalette,
  FaPlus,
  FaPrint,
  FaRegHeart,
  FaRotateRight,
  FaShirt,
  FaSliders,
  FaTag,
  FaTruckFast,
  FaUser,
  FaWhatsapp,
  FaXmark,
} from 'react-icons/fa6';

const brand = "Dee's KraftPrint Hub";
const CURRENT_YEAR = 2026;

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
  Navy: '#0a1931',
  Red: '#ff1600',
  Blue: '#0026ff',
  'Full color': 'linear-gradient(135deg, #0026ff, #ff1600, #eab308)',
  'Black and gold': 'linear-gradient(135deg, #111827 55%, #d4af37 55%)',
  Minimal: '#e2e8f0',
  'Matte black': '#1e293b',
  Transparent: 'repeating-conic-gradient(#cbd5e1 0% 25%, #fff 0% 50%) 50% / 10px 10px',
};

const products = [
  {
    id: 'round-neck-tshirt',
    name: 'Round Neck T-Shirt',
    category: 'Apparel',
    subcategory: '180ΓÇô220gsm Combed Cotton',
    price: 4500,
    image: productImages.tshirt,
    tags: ['shirt', 'tshirt', 'fashion', 'campaign'],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['White', 'Black', 'Navy', 'Blue', 'Red'],
    materials: ['180GSM Cotton', '220GSM Heavy Cotton', 'Dry Fit'],
    finishes: ['DTF Full Color', 'Screen Print', 'Embroidery'],
    positions: ['Front Center', 'Left Chest', 'Back Large', 'Front + Back'],
    estimate: '2ΓÇô4 business days',
  },
  {
    id: 'corporate-mug',
    name: 'Ceramic Branded Mug',
    category: 'Promotional Items',
    subcategory: '11oz / 15oz Sublimation',
    price: 3200,
    image: productImages.mug,
    tags: ['mug', 'magic mug', 'photo mug', 'sublimation mug'],
    sizes: ['11oz', '15oz'],
    colors: ['White', 'Black', 'Blue'],
    materials: ['Grade-A Ceramic', 'Magic Heat-Reveal Ceramic'],
    finishes: ['Full Wrap Sublimation', 'UV Gloss'],
    positions: ['Front', 'Wraparound', 'Two-Sided'],
    estimate: '1ΓÇô3 business days',
  },
  {
    id: 'business-cards',
    name: 'Matte Business Cards',
    category: 'Business Essentials',
    subcategory: 'Pack of 100 ┬╖ 350gsmΓÇô600gsm',
    price: 12000,
    image: productImages.cards,
    tags: ['business cards', 'cards', 'complimentary cards'],
    sizes: ['Standard (3.5├ù2")', 'Square (2.5├ù2.5")', 'Folded'],
    colors: ['Full color', 'Black and gold', 'Minimal'],
    materials: ['350gsm Matte', '450gsm Soft Touch', '600gsm Duplex'],
    finishes: ['Matte Lamination', 'Spot UV', 'Gold Foil'],
    positions: ['Double-Sided', 'Single-Sided'],
    estimate: '2ΓÇô3 business days',
  },
  {
    id: 'roll-up-banner',
    name: 'Roll-Up Banner & Stand',
    category: 'Signage',
    subcategory: 'Aluminum Base + Padded Bag',
    price: 45000,
    image: productImages.banner,
    tags: ['banner', 'roll up', 'poster', 'large format'],
    sizes: ['2├ù5ft', '3├ù6ft', '4├ù6ft'],
    colors: ['Full color'],
    materials: ['PVC Flex', 'Anti-Curl Greyback', 'Outdoor Vinyl'],
    finishes: ['Matte Anti-Glare', 'High Gloss'],
    positions: ['Full Face'],
    estimate: '2ΓÇô5 business days',
  },
  {
    id: 'laptop-branding',
    name: 'Laptop Skin & Sticker Kit',
    category: 'Branding',
    subcategory: 'Laminated Die-Cut Vinyl',
    price: 8500,
    image: productImages.laptop,
    tags: ['laptop', 'stickers', 'vinyl', 'branding'],
    sizes: ['13 inch', '14 inch', '15 inch', 'Custom'],
    colors: ['Full color', 'Matte black', 'Transparent'],
    materials: ['3M Cast Vinyl', 'Matte Lamination', 'Gloss Lamination'],
    finishes: ['Die-Cut Contour', 'Full Lid Wrap'],
    positions: ['Top Lid', 'Lid + Palm Rest'],
    estimate: '2ΓÇô4 business days',
  },
  {
    id: 'id-lanyard',
    name: 'PVC ID Cards & Lanyards',
    category: 'Office Branding',
    subcategory: 'Double-Sided CR80 + Satin Strap',
    price: 2500,
    image: productImages.cards,
    tags: ['id cards', 'lanyards', 'schools', 'staff'],
    sizes: ['Portrait', 'Landscape'],
    colors: ['Full color'],
    materials: ['CR80 PVC Card', 'Satin Branded Lanyard', 'Metal Clip'],
    finishes: ['Double-Sided Print', 'QR / Barcode Variable'],
    positions: ['Front + Back'],
    estimate: '3ΓÇô5 business days',
  },
];

const categories = [
  { name: 'Souvenirs & Stationery', items: 'Customized journals, jotters, notebooks', image: productImages.cards, icon: <FaBriefcase /> },
  { name: 'Packaging', items: 'Gift boxes, paper bags, five-senses bags', image: productImages.mug, icon: <FaGift /> },
  { name: 'Apparel & Branding', items: 'T-shirts, face caps, branded wear', image: productImages.tshirt, icon: <FaShirt /> },
  { name: 'Gifts & Souvenirs', items: 'Personalized bottles, towels, keyholders, resin', image: productImages.laptop, icon: <FaPalette /> },
  { name: 'Party & Event Packs', items: 'Party gifts, souvenir packs, bulk journals', image: productImages.cards, icon: <FaBoxOpen /> },
  { name: 'Signage & Branding', items: '3D signage, branded displays', image: productImages.banner, icon: <FaLayerGroup /> },
];

const processSteps = [
  { step: '01', title: 'Select Specs', desc: 'Choose your product, dimensions, stock weight, and quantity.' },
  { step: '02', title: 'Send Artwork', desc: 'Upload print-ready PDF, AI, or PNG filesΓÇöor request layout help.' },
  { step: '03', title: 'Proof Approval', desc: 'We send a digital proof for sign-off before anything goes to press.' },
  { step: '04', title: 'In-House Print', desc: 'Produced on calibrated offset, DTF, and large-format presses.' },
  { step: '05', title: 'Pickup or Dispatch', desc: 'Pick up in Ilesa, Osun State or arrange delivery across Nigeria.' },
];

const industries = [
  {
    name: 'Corporate & Startups',
    items: 'Staff ID cards, welcome boxes, matte business cards, branded polos, and presentation folders.',
  },
  {
    name: 'Events & Conferences',
    items: 'Roll-up banners, stage backdrops, lanyards, wrist-bands, and attendee tote bags.',
  },
  {
    name: 'Retail & Food Brands',
    items: 'Waterproof product labels, die-cut stickers, takeaway packaging sleeves, and menus.',
  },
  {
    name: 'Schools & Churches',
    items: 'Bulk event T-shirts, notebooks, certificates, directional signage, and souvenirs.',
  },
];

const faqs = [
  {
    q: 'What file formats should I upload for printing?',
    a: 'Vector PDF, AI, EPS, or 300 DPI PNG/PSD files give the sharpest results. If you only have a logo or rough sketch, our studio team can format it for press.',
  },
  {
    q: 'How do bulk discounts work?',
    a: 'Pricing adjusts automatically by volume: 8% off for 50ΓÇô99 units, 15% off for 100ΓÇô249 units, and 22% off for 250+ units.',
  },
  {
    q: 'Where are you located and how does delivery work?',
    a: 'We are based in Ilesa, Osun State, Nigeria. Pick up directly or request delivery to Ibadan and other locations across Nigeria.',
  },
  {
    q: 'Do I see a proof before you print?',
    a: 'Yes. Every custom order goes through a pre-press check and digital proof confirmation before production begins.',
  },
];

const services = [
  { title: 'Custom Journals & Jotters', desc: 'Personalized A6/A7 journals, notebooks, and bulk souvenir jotters for events and brands.' },
  { title: 'Gift Boxes & Packaging', desc: 'Branded gift boxes, product boxes, paper bags, and five-senses gift packaging.' },
  { title: 'Branded Apparel', desc: 'Custom T-shirts and face caps for events, campaigns, teams, and businesses.' },
  { title: 'Personalized Gifts & Souvenirs', desc: 'Monogrammed towels, bottles, keyholders, resin souvenirs, and party gift items.' },
  { title: 'Bulk Event & Party Souvenirs', desc: 'Large-quantity souvenir packs for birthdays, retirements, weddings, and corporate events.' },
  { title: '3D Signage & Brand Displays', desc: '3D signage and branded display pieces for shops, offices, and events.' },
];

const portfolio = [
  { title: '1,500 Customized Journals for 60th Birthday & Retirement', type: 'Events', image: productImages.cards },
  { title: '500 Branded T-Shirts & 500 Caps (Ibadan Delivery)', type: 'Bulk Branding', image: productImages.tshirt },
  { title: 'Personalized Gift & Souvenir Set', type: 'Gifts', image: productImages.mug },
  { title: 'Five-Senses Gift Bag & Packaging', type: 'Packaging', image: productImages.banner },
  { title: 'Resin Jotters & Party Souvenirs', type: 'Souvenirs', image: productImages.cards },
  { title: 'Branded Monogram Towels & Gift Items', type: 'Gifts', image: productImages.laptop },
];

const orderSteps = [
  'Order Received',
  'Artwork Review',
  'Proof Sent',
  'Approved',
  'Printing',
  'Finishing & QC',
  'Packed',
  'Dispatched',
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
      <span className="ph-logo-mark" aria-hidden="true">
        <span className="ph-logo-mark-d">D</span>
        <span className="ph-logo-mark-k">K</span>
      </span>
      <span className="ph-logo-wordmark">
        <strong>DEE'S</strong>
        <span>
          KraftPr<span className="ph-logo-dot-i">i</span>nt Hub
        </span>
      </span>
    </button>
  );
}

function SectionHeader({ eyebrow, title, text, align = 'left' }) {
  return (
    <div className={`ph-section-head ${align === 'center' ? 'center' : ''}`}>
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
        <button
          type="button"
          className={`ph-like ${liked ? 'active' : ''}`}
          onClick={() => onLike(product)}
          aria-label={`Save ${product.name}`}
        >
          {liked ? <FaHeart /> : <FaRegHeart />}
        </button>
        <img src={product.image} alt={product.name} loading="lazy" />
      </div>
      <div className="ph-product-body">
        <small>{product.category}</small>
        <h3>{product.name}</h3>
        <p>{product.subcategory}</p>
        <div className="ph-product-price-row">
          <div>
            <span className="ph-price-label">From</span>
            <strong>{formatNaira(product.price)}</strong>
          </div>
          <span className="ph-turnaround">{product.estimate}</span>
        </div>
        <div className="ph-card-actions">
          <button type="button" onClick={() => onConfigure(product)}>Customize</button>
          <button type="button" onClick={() => onAdd(product)}>Add to Cart</button>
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
        <div className="ph-quote-block">
          <label className="ph-field-label">1. Product</label>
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

        <div className="ph-quote-selects">
          <label>
            2. Size
            <select value={size} onChange={(e) => setSize(e.target.value)}>
              {product.sizes.map((s) => <option key={s}>{s}</option>)}
            </select>
          </label>
          <label>
            3. Material / Stock
            <select value={material} onChange={(e) => setMaterial(e.target.value)}>
              {product.materials.map((m) => <option key={m}>{m}</option>)}
            </select>
          </label>
          <label>
            4. Finishing
            <select value={finishing} onChange={(e) => setFinishing(e.target.value)}>
              {product.finishes.map((f) => <option key={f}>{f}</option>)}
            </select>
          </label>
        </div>

        <div className="ph-quote-block">
          <div className="ph-qty-header">
            <label className="ph-field-label">5. Quantity: <strong>{quantity} units</strong></label>
            {savings > 0 && <span className="ph-savings-tag">{Math.round((1 - rate) * 100)}% bulk discount applied</span>}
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

        <div className="ph-quote-block">
          <label className="ph-field-label">6. Turnaround</label>
          <div className="ph-delivery-toggle">
            <button type="button" className={!express ? 'active' : ''} onClick={() => setExpress(false)}>
              <strong>Standard ({product.estimate})</strong>
              <span>Included</span>
            </button>
            <button type="button" className={express ? 'active' : ''} onClick={() => setExpress(true)}>
              <strong>Express 24h (select items)</strong>
              <span>+{formatNaira(7500)}</span>
            </button>
          </div>
        </div>
      </div>

      <aside className="ph-quote-summary">
        <div className="ph-quote-preview-head">
          <img src={product.image} alt={product.name} />
          <div>
            <span>Quote Summary</span>
            <h3>{product.name}</h3>
            <p>{size} ┬╖ {material} ┬╖ {finishing}</p>
          </div>
        </div>

        <div className="ph-quote-breakdown">
          <div><span>Unit rate</span><strong>{formatNaira(unitPrice)}</strong></div>
          <div><span>Quantity</span><strong>{quantity} units</strong></div>
          {savings > 0 && (
            <div className="ph-discount-line">
              <span>Bulk savings ({Math.round((1 - rate) * 100)}%)</span>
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
                material: `${material} ┬╖ ${finishing}`,
                text: 'Quote specification',
                fileName: '',
                total: finalTotal,
              })
            }
          >
            Add to Cart <FaArrowRight />
          </button>
          <button
            type="button"
            className="ph-btn-outline-dark"
            onClick={() => {
              const summary = `Dee's KraftPrint Hub Quote: ${quantity}x ${product.name} (${size}, ${material}, ${finishing}) = ${formatNaira(finalTotal)}`;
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
  const [artworkKey, setArtworkKey] = useState('');
  const [previewUrl, setPreviewUrl] = useState('');
  const [uploading, setUploading] = useState(false);

  if (!product) return null;

  const handleFileSelect = async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    setFileName(file.name);
    if (file.type.startsWith('image/')) {
      setPreviewUrl(URL.createObjectURL(file));
    } else {
      setPreviewUrl('');
    }
    setUploading(true);
    try {
      const res = await uploadArtworkToS3(file);
      if (res.key) {
        setArtworkKey(res.key);
        onNotify('Artwork uploaded to AWS S3.');
      } else {
        onNotify('Artwork attached locally (set VITE_API_URL for S3 upload).');
      }
    } catch (err) {
      onNotify(err.message || 'Artwork upload failed.');
    } finally {
      setUploading(false);
    }
  };

  const bulkRate = getBulkRate(quantity);
  const total = Math.round(product.price * quantity * bulkRate);
  const unitPrice = Math.round(total / quantity);
  const discountPct = Math.round((1 - bulkRate) * 100);

  return (
    <div className="ph-modal-backdrop" role="dialog" aria-modal="true" aria-label={`Customize ${product.name}`}>
      <button type="button" className="ph-modal-scrim" onClick={onClose} aria-label="Close customizer" />
      <section className="ph-configurator">
        <button type="button" className="ph-close" onClick={onClose} aria-label="Close"><FaXmark /></button>
        <div className="ph-preview">
          <div className="ph-preview-toolbar">
            <span>Print Position: {position}</span>
            <span>{color} ┬╖ {size}</span>
          </div>
          <div className="ph-preview-stage">
            <img src={product.image} alt={product.name} />
            <div className="ph-live-mark">
              {previewUrl ? (
                <img src={previewUrl} alt="Uploaded artwork" style={{ maxWidth: '100%', maxHeight: 56, objectFit: 'contain' }} />
              ) : (
                <span>{text || 'Your Brand'}</span>
              )}
              {fileName && <small>{uploading ? 'Uploading to S3...' : fileName}</small>}
            </div>
          </div>
          <div className="ph-preview-footer">
            <span>Pre-press file check included before printing</span>
          </div>
        </div>

        <div className="ph-config-panel">
          <span className="ph-eyebrow">{product.category}</span>
          <h2>{product.name}</h2>
          <p>{product.subcategory}. Configure your options and upload print-ready artwork.</p>

          <label>
            Label / Mockup Text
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
              <strong>{uploading ? 'Uploading to AWS S3...' : fileName || 'Upload Artwork (PDF, AI, SVG, PNG, PSD)'}</strong>
              <small>300 DPI recommended ┬╖ Stored on AWS S3 (Max 50MB)</small>
            </div>
            <input type="file" onChange={handleFileSelect} />
          </label>

          <div className="ph-price-box">
            <div><span>Estimated turnaround</span><strong>{product.estimate}</strong></div>
            <div>
              <span>Unit price {discountPct > 0 && <em>({discountPct}% bulk off)</em>}</span>
              <strong>{formatNaira(unitPrice)}</strong>
            </div>
            <div className="ph-price-total"><span>Total</span><strong>{formatNaira(total)}</strong></div>
          </div>

          <div className="ph-config-actions">
            <button
              type="button"
              onClick={() => {
                onNotify('Design assistance request noted. Our studio team will contact you.');
              }}
            >
              Need Design Help
            </button>
            <button
              type="button"
              disabled={uploading}
              onClick={() =>
                onAdd(product, quantity, {
                  color,
                  size,
                  material: `${material} ┬╖ ${finish}`,
                  text,
                  fileName,
                  artworkKey,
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
  const [customerName, setCustomerName] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [submitting, setSubmitting] = useState(false);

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
          <div><span>Order Summary</span><h2>Your Cart</h2></div>
          <button type="button" onClick={onClose} aria-label="Close"><FaXmark /></button>
        </header>

        {cart.length > 0 && (
          <div className="ph-free-shipping">
            <p>
              {remainingForFree === 0
                ? 'Free delivery threshold reached'
                : `Add ${formatNaira(remainingForFree)} more to qualify for free delivery`}
            </p>
            <div className="ph-progress-bar"><span style={{ width: `${progressPct}%` }} /></div>
          </div>
        )}

        <div className="ph-cart-list">
          {cart.length === 0 ? (
            <div className="ph-empty">
              <FaBoxOpen />
              <h3>Your cart is empty</h3>
              <p>Select a product or build an instant quote to start an order.</p>
            </div>
          ) : cart.map((item) => (
            <article key={item.key} className="ph-cart-item">
              <img src={item.product.image} alt={item.product.name} />
              <div>
                <h3>{item.product.name}</h3>
                <p>{item.config.color} ┬╖ {item.config.size} ┬╖ {item.config.material}</p>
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
                placeholder="Promo code (e.g. DEES10)"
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
          {promoApplied && <div className="ph-discount-line"><span>Promo (DEES10 ┬╖ 10%)</span><strong>-{formatNaira(promoDiscount)}</strong></div>}
          <div><span>Delivery</span><strong>{delivery ? formatNaira(delivery) : 'Free'}</strong></div>
          <div><span>Total</span><strong>{formatNaira(afterDiscount + delivery)}</strong></div>
          {cart.length > 0 && (
            <div className="ph-checkout-fields">
              <input
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                placeholder="Your name"
              />
              <input
                type="email"
                value={customerEmail}
                onChange={(e) => setCustomerEmail(e.target.value)}
                placeholder="Email for receipt & tracking"
              />
            </div>
          )}
          <button
            type="button"
            className="ph-checkout-btn"
            disabled={!cart.length || submitting}
            onClick={async () => {
              setSubmitting(true);
              try {
                await onCheckout({
                  items: cart,
                  total: afterDiscount + delivery,
                  promoCode: promoApplied ? 'DEES10' : null,
                  customerName,
                  customerEmail,
                });
              } finally {
                setSubmitting(false);
              }
            }}
          >
            {submitting ? 'Submitting Order...' : 'Place Order / Request Invoice'}
          </button>
        </footer>
      </aside>
    </div>
  );
}

export default function App() {
  const [page, setPage] = useState(() => {
    const hash = window.location.hash.replace('#', '').toLowerCase();
    const map = {
      home: 'Home',
      products: 'Products',
      'instant-quote': 'Instant Quote',
      services: 'Services',
      'corporate-solutions': 'Corporate Solutions',
      portfolio: 'Portfolio',
      'track-order': 'Track Order',
      about: 'About',
      contact: 'Contact',
      account: 'Account',
    };
    return map[hash] || 'Home';
  });
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const [sortBy, setSortBy] = useState('featured');
  const [portfolioFilter, setPortfolioFilter] = useState('All');
  const [liked, setLiked] = useState({});
  const [cart, setCart] = useState([]);
  const [orders, setOrders] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem('dk_orders_v1') || '[]');
      return Array.isArray(saved) ? saved : [];
    } catch {
      return [];
    }
  });
  const [trackRef, setTrackRef] = useState('');
  const [trackedOrder, setTrackedOrder] = useState(null);
  const [trackError, setTrackError] = useState('');
  const [activeProduct, setActiveProduct] = useState(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);
  const [toast, setToast] = useState('');
  const searchRef = useRef(null);

  useEffect(() => {
    try {
      localStorage.setItem('dk_orders_v1', JSON.stringify(orders));
    } catch {
      // Storage may be unavailable in private browsing.
    }
  }, [orders]);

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
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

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
    const slug = next.toLowerCase().replace(/\s+/g, '-');
    window.history.replaceState(null, '', slug === 'home' ? '#home' : `#${slug}`);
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

  const placeOrder = async (orderPayload) => {
    const items = cart.map((item) => ({
      name: item.product.name,
      quantity: item.quantity,
      total: item.total,
      config: item.config,
    }));
    const total = orderPayload?.total ?? cart.reduce((sum, item) => sum + item.total, 0);

    try {
      const res = await submitOrderToAws({
        items,
        total,
        promoCode: orderPayload?.promoCode || null,
        customerName: orderPayload?.customerName || '',
        customerEmail: orderPayload?.customerEmail || '',
      });
      const ref = res.orderId;
      const order = {
        ref,
        createdAt: res.createdAt || new Date().toISOString(),
        step: typeof res.stepIndex === 'number' ? res.stepIndex : 0,
        total,
        items,
      };
      setOrders((current) => [order, ...current]);
      setCart([]);
      setCartOpen(false);
      setTrackRef(ref);
      setTrackedOrder(order);
      setTrackError('');
      notify(`Order ${ref} received. You can now track it.`);
      navigate('Track Order');
    } catch (err) {
      notify(err.message || 'Could not submit order.');
    }
  };

  const handleTrackOrder = async (event) => {
    event.preventDefault();
    const cleaned = trackRef.trim().toUpperCase();
    if (!cleaned) {
      setTrackedOrder(null);
      setTrackError('Enter an order number to check its status.');
      return;
    }
    const match = orders.find((order) => order.ref.toUpperCase() === cleaned);
    if (match) {
      setTrackedOrder(match);
      setTrackError('');
      return;
    }
    try {
      const remote = await fetchOrderStatus(cleaned);
      setTrackedOrder({
        ref: remote.orderId || cleaned,
        createdAt: remote.createdAt || new Date().toISOString(),
        step: typeof remote.stepIndex === 'number' ? remote.stepIndex : 0,
        total: remote.total || 0,
        items: remote.items || [],
      });
      setTrackError('');
    } catch {
      setTrackedOrder(null);
      setTrackError(`No order found for ${cleaned}. Use the reference from your order confirmation.`);
    }
  };



  const navItems = ['Home', 'Products', 'Instant Quote', 'Services', 'Corporate Solutions', 'Track Order', 'About', 'Contact'];

  return (
    <div className="ph-app">
      {toast && <div className="ph-toast"><FaCheck />{toast}</div>}

      <div className="ph-topbar">
        <div className="ph-topbar-inner">
          <span>WhatsApp/Call: +234 814 792 4928 ? Ilesa, Osun State ? Nationwide delivery</span>
        </div>
      </div>

      <header className="ph-header" onMouseLeave={() => setMegaOpen(false)}>
        <div className="ph-header-main">
          <Logo onClick={() => navigate('Home')} />
          <div className="ph-search">
            <FaMagnifyingGlass />
            <input
              ref={searchRef}
              value={query}
              placeholder="Search business cards, t-shirts, mugs, banners..."
              onChange={(event) => {
                setQuery(event.target.value);
                if (page !== 'Products') setPage('Products');
              }}
            />
            {query && (
              <button type="button" className="ph-search-clear" onClick={() => setQuery('')} aria-label="Clear search">
                <FaXmark />
              </button>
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
            <button type="button" className="ph-icon-btn" onClick={() => notify(`${wishlistCount} saved item(s).`)} aria-label="Saved items">
              <FaHeart />{wishlistCount > 0 && <span>{wishlistCount}</span>}
            </button>
            <button type="button" className="ph-icon-btn" onClick={() => setCartOpen(true)} aria-label="Open cart">
              <FaCartShopping />{cartCount > 0 && <span>{cartCount}</span>}
            </button>
            <button type="button" className="ph-icon-btn" onClick={() => navigate('Account')} aria-label="Account">
              <FaUser /><small>Account</small>
            </button>
            <button type="button" className="ph-header-cta" onClick={() => navigate('Instant Quote')}>
              Get a Quote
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
                <span className="ph-eyebrow">Print Categories</span>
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
                <span className="ph-eyebrow">Popular Run</span>
                <div className="ph-mega-card">
                  <img src={products[0].image} alt={products[0].name} />
                  <div>
                    <strong>{products[0].name}</strong>
                    <p>From {formatNaira(products[0].price)} ┬╖ Bulk rates from 50+ units</p>
                    <button type="button" onClick={() => { setMegaOpen(false); setActiveProduct(products[0]); }}>
                      Customize <FaArrowRight />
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
              <div className="ph-hero-inner">
                <div className="ph-hero-copy">
                  <span className="ph-eyebrow">Dee's KraftPrint Hub ? Ilesa, Osun State</span>
                  <h1>Creative print, packaging &amp; gifts that people remember.</h1>
                  <p>
                    Custom journals, gift boxes, branded T-shirts, caps, paper bags, and personalized souvenirs made with care and delivered nationwide.
                  </p>
                  <div className="ph-hero-ctas">
                    <button type="button" className="ph-btn-primary" onClick={() => navigate('Products')}>
                      Browse Products <FaArrowRight />
                    </button>
                    <button type="button" className="ph-btn-secondary" onClick={() => navigate('Instant Quote')}>
                      Calculate Instant Quote
                    </button>
                  </div>
                  <div className="ph-hero-notes">
                    <span>Custom names &amp; bulk orders</span>
                    <span>Gift packaging &amp; souvenirs</span>
                    <span>Ilesa, Osun &amp; nationwide delivery</span>
                  </div>
                </div>

                <div className="ph-hero-mosaic">
                  <button type="button" className="ph-mosaic-card large" onClick={() => setActiveProduct(products[0])}>
                    <img src={productImages.tshirt} alt="Custom printed T-shirts" />
                    <div><strong>Apparel &amp; Tees</strong><span>From {formatNaira(4500)}</span></div>
                  </button>
                  <button type="button" className="ph-mosaic-card" onClick={() => setActiveProduct(products[2])}>
                    <img src={productImages.cards} alt="Matte business cards" />
                    <div><strong>Business Cards</strong><span>From {formatNaira(12000)}</span></div>
                  </button>
                  <button type="button" className="ph-mosaic-card" onClick={() => setActiveProduct(products[1])}>
                    <img src={productImages.mug} alt="Branded corporate mugs" />
                    <div><strong>Corporate Mugs</strong><span>From {formatNaira(3200)}</span></div>
                  </button>
                  <button type="button" className="ph-mosaic-card wide" onClick={() => setActiveProduct(products[3])}>
                    <img src={productImages.banner} alt="Roll-up banners" />
                    <div><strong>Large Format &amp; Roll-Up Banners</strong><span>From {formatNaira(45000)}</span></div>
                  </button>
                </div>
              </div>
            </section>

            <section className="ph-strip">
              {[
                [<FaPrint key="print" />, 'Custom-Made Quality', 'Journals, packaging, apparel & souvenirs'],
                [<FaSliders key="proof" />, 'Personalized For You', 'Names, logos & designs done to your brief'],
                [<FaCreditCard key="card" />, 'Bulk Orders Welcome', 'Events, parties, schools & corporate packs'],
                [<FaTruckFast key="truck" />, 'Ilesa & Nationwide', 'Delivery to Ibadan, Osun & nationwide'],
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

            <section className="ph-section">
              <SectionHeader
                eyebrow="Categories"
                title="What we make"
                text="Pick a category to see the kind of custom work we handle every day."
              />
              <div className="ph-category-grid">
                {categories.map((item) => (
                  <button key={item.name} type="button" onClick={() => { setCategory(item.name); navigate('Products'); }}>
                    <img src={item.image} alt="" loading="lazy" />
                    <div>
                      <h3>{item.name}</h3>
                      <p>{item.items}</p>
                    </div>
                  </button>
                ))}
              </div>
            </section>

            <section className="ph-section ph-section-alt">
              <div className="ph-section-inner">
                <SectionHeader
                  eyebrow="Popular Items"
                  title="Popular custom-made items"
                  text="Click Customize to select material, upload artwork, and calculate bulk pricing."
                />
                <div className="ph-products">
                  {products.slice(0, 4).map((product) => (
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
              </div>
            </section>

            <section className="ph-section">
              <SectionHeader
                eyebrow="Price Calculator"
                title="Instant print quote"
                text="Estimate unit cost, bulk discounts, and turnaround before placing your order."
              />
              <InstantQuoteWizard onAddToCart={addToCart} onNotify={notify} />
            </section>

            <section className="ph-section ph-section-alt">
              <div className="ph-section-inner">
                <SectionHeader
                  eyebrow="Production Workflow"
                  title="How your order moves from file to delivery"
                />
                <div className="ph-process-grid">
                  {processSteps.map((item) => (
                    <article key={item.step} className="ph-process-card">
                      <span className="ph-process-num">{item.step}</span>
                      <h3>{item.title}</h3>
                      <p>{item.desc}</p>
                    </article>
                  ))}
                </div>
              </div>
            </section>

            <section className="ph-section">
              <SectionHeader
                eyebrow="Who We Print For"
                title="Made for personal gifts and bulk orders"
              />
              <div className="ph-industries-grid">
                {industries.map((ind) => (
                  <article key={ind.name} className="ph-industry-card">
                    <h3>{ind.name}</h3>
                    <p>{ind.items}</p>
                  </article>
                ))}
              </div>
            </section>

            <section className="ph-section">
              <SectionHeader eyebrow="Questions" title="Frequently asked questions" />
              <div className="ph-faq-list">
                {faqs.map((item, idx) => (
                  <div key={item.q} className={`ph-faq-item ${openFaq === idx ? 'open' : ''}`}>
                    <button type="button" onClick={() => setOpenFaq(openFaq === idx ? -1 : idx)}>
                      <span>{item.q}</span>
                      <FaChevronDown />
                    </button>
                    {openFaq === idx && <p>{item.a}</p>}
                  </div>
                ))}
              </div>
            </section>

            <section className="ph-section">
              <div className="ph-cta-banner">
                <div>
                  <span className="ph-eyebrow">Corporate &amp; Bulk Orders</span>
                  <h2>Need a custom quotation or LPO invoice for your organization?</h2>
                  <p>Send us your item list, quantities, and delivery deadline for a formal quote.</p>
                </div>
                <div className="ph-cta-banner-actions">
                  <button type="button" className="ph-btn-primary" onClick={() => navigate('Instant Quote')}>
                    Build Instant Quote <FaArrowRight />
                  </button>
                  <button type="button" className="ph-btn-outline-dark" onClick={() => navigate('Contact')}>
                    Contact Studio
                  </button>
                </div>
              </div>
            </section>
          </>
        )}

        {page === 'Products' && (
          <section className="ph-section ph-page">
            <SectionHeader
              eyebrow={`${visibleProducts.length} products`}
              title="Product Catalog"
              text="Select any item to configure dimensions, paper or fabric grade, and upload artwork."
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
            <SectionHeader
              eyebrow="Price Calculator"
              title="Instant Print Quote"
              text="Configure your specifications, see volume discounts, and add directly to your cart."
            />
            <InstantQuoteWizard onAddToCart={addToCart} onNotify={notify} />
          </section>
        )}

        {page === 'Services' && (
          <section className="ph-section ph-page">
            <SectionHeader eyebrow="Capabilities" title="Print, branding & finishing services" />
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
            <SectionHeader
              eyebrow="B2B & Institutional"
              title="Corporate printing & recurring brand kits"
              text="Volume pricing, formal proforma invoices, dedicated account coordination, and multi-address dispatch."
            />
            <div className="ph-corp-grid">
              {[
                ['Bulk Volume Pricing', 'Automatic tier discounts up to 22% off on 250+ unit runs.'],
                ['Proforma & LPO Billing', 'Formal PDF quotations and tax-ready invoices for procurement teams.'],
                ['Dedicated Coordinator', 'Single point of contact from pre-press check to final delivery.'],
                ['Stored Brand Templates', 'Reorder staff IDs, business cards, and welcome kits with saved specs.'],
                ['Executive Gift Boxes', 'Curated branded notebooks, mugs, pens, and apparel packaging.'],
                ['Multi-Site Dispatch', 'Split deliveries across Lagos offices and regional branches.'],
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
            <SectionHeader eyebrow="Recent Jobs" title="Sample Work" text="Filter completed print runs by category." />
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
            <SectionHeader eyebrow="Order Status" title="Track Your Print Job" text="Enter your order reference to check production and dispatch progress." />
            <form className="ph-track-card" onSubmit={handleTrackOrder}>
              <label>Order number
                <input
                  value={trackRef}
                  onChange={(event) => setTrackRef(event.target.value)}
                  placeholder="e.g. DK-2026-0188"
                  autoComplete="off"
                />
              </label>
              <button type="submit">Track Order</button>
            </form>

            {trackError && <p className="ph-track-error">{trackError}</p>}

            {!orders.length && !trackedOrder && (
              <div className="ph-track-empty">
                <span className="ph-service-icon"><FaBoxOpen /></span>
                <h3>No orders to track yet</h3>
                <p>Once you place an order, your reference will appear here and you can follow it from pre-press to delivery.</p>
                <div className="ph-track-empty-actions">
                  <button type="button" className="ph-btn-primary" onClick={() => navigate('Products')}>
                    Browse Products <FaArrowRight />
                  </button>
                  <button type="button" className="ph-btn-secondary" onClick={() => navigate('Instant Quote')}>
                    Get an Instant Quote
                  </button>
                </div>
              </div>
            )}

            {!!orders.length && !trackedOrder && !trackError && (
              <div className="ph-track-empty">
                <span className="ph-service-icon"><FaBoxOpen /></span>
                <h3>Select an order to view its status</h3>
                <p>Choose one of your recent order references below.</p>
                <div className="ph-track-refs">
                  {orders.map((order) => (
                    <button
                      key={order.ref}
                      type="button"
                      onClick={() => { setTrackRef(order.ref); setTrackedOrder(order); setTrackError(''); }}
                    >
                      <strong>{order.ref}</strong>
                      <span>{formatNaira(order.total)} ┬╖ {new Date(order.createdAt).toLocaleDateString('en-NG')}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {trackedOrder && (
              <div className="ph-track-results">
                <div className="ph-track-meta">
                  <div>
                    <small>Order reference</small>
                    <strong>{trackedOrder.ref}</strong>
                  </div>
                  <div>
                    <small>Placed</small>
                    <strong>{new Date(trackedOrder.createdAt).toLocaleDateString('en-NG')}</strong>
                  </div>
                  <div>
                    <small>Current stage</small>
                    <strong>{orderSteps[trackedOrder.step]}</strong>
                  </div>
                  <div>
                    <small>Order total</small>
                    <strong>{formatNaira(trackedOrder.total)}</strong>
                  </div>
                </div>
                <div className="ph-track-summary">
                  {trackedOrder.items.map((item) => (
                    <div key={`${item.name}-${item.quantity}`}>
                      <span>{item.quantity} ├ù {item.name}</span>
                      <strong>{formatNaira(item.total)}</strong>
                    </div>
                  ))}
                </div>
                <div className="ph-progress">
                  {orderSteps.map((step, index) => (
                    <div key={step} className={index < trackedOrder.step ? 'done' : index === trackedOrder.step ? 'active' : ''}>
                      <span>{index < trackedOrder.step ? <FaCheck /> : index + 1}</span>
                      <p>{step}</p>
                    </div>
                  ))}
                </div>
                <p className="ph-track-note">Status updates as your job moves through pre-press, production, and dispatch. Need an update? WhatsApp +234 814 792 4928 with your reference.</p>
              </div>
            )}
          </section>
        )}

        {page === 'About' && (
          <section className="ph-section ph-page ph-about">
            <SectionHeader
              eyebrow="About Us"
              title="Dee's KraftPrint Hub"
              text="Based in Ilesa, Osun State, Dee's KraftPrint Hub creates creative print, packaging, branded souvenirs, and custom gifts for businesses, events, schools, and individuals across Nigeria."
            />
            <div className="ph-service-grid">
              {[
                ['Color Consistency', 'Calibrated presses so your brand blues, reds, and blacks stay true across runs.'],
                ['Human File Check', 'Every uploaded artwork is inspected for bleed, margins, and resolution.'],
                ['Upfront Pricing', 'Clear unit and bulk rates with no surprise setup charges.'],
                ['Reliable Deadlines', 'Realistic turnaround windows with 24-hour express options in Lagos.'],
                ['Durable Stocks', 'Heavyweight card stocks, combed cotton blanks, and laminated vinyls.'],
                ['Nationwide Courier', 'Pickup in Ilesa, Osun State or dispatch nationwide.'],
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
            <SectionHeader eyebrow="Contact" title="Talk to our print studio" text="Request a custom quote, schedule a consultation, or ask about bulk production." />
            <div className="ph-contact-grid">
              <form
                onSubmit={async (event) => {
                  event.preventDefault();
                  const form = event.currentTarget;
                  const data = new FormData(form);
                  try {
                    const res = await submitQuoteToAws({
                      name: data.get('name'),
                      email: data.get('email'),
                      phone: data.get('phone'),
                      category: data.get('category'),
                      details: data.get('details'),
                    });
                    form.reset();
                    notify(`Quote request ${res.quoteId} submitted.`);
                  } catch (err) {
                    notify(err.message || 'Failed to submit quote.');
                  }
                }}
              >
                <input name="name" required placeholder="Full name" />
                <input name="email" required type="email" placeholder="Email address" />
                <input name="phone" required placeholder="Phone or WhatsApp number" />
                <select name="category">{categories.map((item) => <option key={item.name}>{item.name}</option>)}</select>
                <textarea name="details" required rows="5" placeholder="Describe what you need printed, quantity, deadline, and delivery location." />
                <button type="submit">Send Request</button>
              </form>
              <aside>
                <h3>Studio Details</h3>
                <p><FaWhatsapp /> WhatsApp / Call: +234 814 792 4928</p>
                <p><FaEnvelope /> hello@kraftprinthub.ng</p>
                <p><FaLocationDot /> Ilesa, Osun State, Nigeria</p>
              </aside>
            </div>
          </section>
        )}

        {page === 'Account' && (
          <section className="ph-section ph-page">
            <SectionHeader eyebrow="Customer Portal" title="Orders, proofs, invoices & saved files" />
            <div className="ph-dashboard-grid">
              {[
                [<FaTruckFast key="track" />, 'Active Orders', 'Follow jobs from pre-press to delivery', () => navigate('Track Order')],
                [<FaRotateRight key="reorder" />, 'Quick Reorder', 'Browse catalog to repeat previous runs', () => navigate('Products')],
                [<FaFileInvoice key="invoice" />, 'Invoices & Receipts', 'Request a formal quote or proforma', () => navigate('Instant Quote')],
                [<FaCloudArrowUp key="artwork" />, 'Artwork Files', 'Open customizer to upload print files', () => setActiveProduct(products[0])],
                [<FaBell key="proofs" />, 'Proof Approvals', 'Check order stage and proof status', () => navigate('Track Order')],
                [<FaCalendarCheck key="bookings" />, 'Studio Consultations', 'Book a call with our print specialists', () => navigate('Contact')],
              ].map(([icon, label, desc, action]) => (
                <article key={label} onClick={action} style={{ cursor: 'pointer' }}>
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
        <div>
          <Logo onClick={() => navigate('Home')} />
          <p>Creative print, custom packaging, branded souvenirs, and gift items in Ilesa, Osun State, Nigeria. Bulk orders delivered nationwide.</p>
          <p className="ph-footer-copy">┬⌐ {CURRENT_YEAR} Dee's KraftPrint Hub. All rights reserved.</p>
        </div>
        <div>
          <h3>Navigation</h3>
          {navItems.slice(1, 6).map((item) => <button key={item} type="button" onClick={() => navigate(item)}>{item}</button>)}
        </div>
        <div>
          <h3>Print Services</h3>
          <p>Business Cards &amp; Stationery</p>
          <p>Branded Apparel &amp; Embroidery</p>
          <p>Roll-Up Banners &amp; Signage</p>
          <p>Corporate Gift Boxes</p>
        </div>
        <div>
          <h3>Studio &amp; Support</h3>
          <p>Ilesa, Osun State</p>
          <p>+234 814 792 4928</p>
          <p></p>
          <p>Paystack ┬╖ Bank Transfer</p>
        </div>
      </footer>

      <a
        href="https://wa.me/2348147924928"
        target="_blank"
        rel="noreferrer"
        className="ph-whatsapp-fab"
        aria-label="Chat on WhatsApp"
      >
        <FaWhatsapp />
        <span>Chat on WhatsApp</span>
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
          onCheckout={placeOrder}
        />
      )}
    </div>
  );
}
