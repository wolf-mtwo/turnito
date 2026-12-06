import React, { CSSProperties } from 'react';

import './ProductViewMockup.scss';

/**
 * Static mockup — "Mockup 1 — Product view" from
 * items/export/Product Admin static.html. Visual reference only:
 * no state, form logic, or API wiring.
 */

const SWATCH_BG = 'repeating-linear-gradient(135deg, var(--color-neutral-900) 0 7px, var(--color-surface) 7px 14px)';
const THUMB_BG = 'repeating-linear-gradient(135deg, var(--color-neutral-900) 0 5px, var(--color-surface) 5px 10px)';
const VARIANT_SWATCH_BG = 'repeating-linear-gradient(135deg, var(--color-neutral-900) 0 4px, var(--color-surface) 4px 8px)';

type IconName = 'copy' | 'pencil' | 'plus' | 'warning';

const Icon = ({ name, size = 14 }: { name: IconName; size?: number }) => {
  const common = {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.7,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
  };

  switch (name) {
    case 'copy':
      return (
        <svg {...common}>
          <rect x="9" y="9" width="12" height="12" rx="2" />
          <path d="M5 15V5a2 2 0 0 1 2-2h10" />
        </svg>
      );
    case 'pencil':
      return (
        <svg {...common}>
          <path d="M12 20h9" />
          <path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z" />
        </svg>
      );
    case 'plus':
      return (
        <svg {...common}>
          <path d="M12 5v14M5 12h14" />
        </svg>
      );
    case 'warning':
      return (
        <svg {...common}>
          <path d="M12 9v4M12 17h.01" />
          <path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0Z" />
        </svg>
      );
    default:
      return null;
  }
};

interface Variant {
  label: string;
  sku: string;
  price: string;
  on_hand: number;
  committed: number;
  low: boolean;
}

const VARIANTS: Variant[] = [
  { label: 'Navy · S/M', sku: 'GRR-CLS-NVY-SM', price: 'MX$289', on_hand: 96, committed: 18, low: false },
  { label: 'Navy · L/XL', sku: 'GRR-CLS-NVY-LX', price: 'MX$289', on_hand: 74, committed: 22, low: false },
  { label: 'Black · S/M', sku: 'GRR-CLS-BLK-SM', price: 'MX$289', on_hand: 118, committed: 31, low: false },
  { label: 'Black · L/XL', sku: 'GRR-CLS-BLK-LX', price: 'MX$289', on_hand: 9, committed: 6, low: true },
  { label: 'Sand · S/M', sku: 'GRR-CLS-SND-SM', price: 'MX$269', on_hand: 108, committed: 14, low: false },
  { label: 'Sand · L/XL', sku: 'GRR-CLS-SND-LX', price: 'MX$269', on_hand: 7, committed: 0, low: true },
];

interface ActivityEntry {
  text: string;
  when: string;
}

const ACTIVITY: ActivityEntry[] = [
  { text: 'Price changed MX$349 → MX$289 by M. Rivas', when: '2h ago' },
  { text: '150 units received from Textiles Andrade (PO-4412)', when: 'Yesterday' },
  { text: 'Variant Sand · L/XL fell below threshold', when: '3 days ago' },
  { text: 'Published to POS channel by L. Peña', when: '12 Mar' },
];

const SPECS = [
  { label: 'Material', value: '100% brushed cotton twill' },
  { label: 'Weight', value: '168 g' },
  { label: 'Origin', value: 'León, MX' },
  { label: 'Supplier', value: 'Textiles Andrade' },
];

const ORGANIZATION_TAGS = ['gorra', 'verano', 'unisex'];

const swatch_style: CSSProperties = {
  aspectRatio: '1',
  background: THUMB_BG,
  border: '1px solid var(--color-divider)',
  borderRadius: 'var(--radius-sm)',
};

const ProductViewMockup = () => (
  <div className="pv-mockup" style={{ padding: '26px 40px 80px' }}>

    <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 12, color: 'var(--color-neutral-500)', marginBottom: 14 }}>
      <a href="#" style={{ color: 'inherit' }}>Catalog</a><span>/</span>
      <a href="#" style={{ color: 'inherit' }}>Headwear</a><span>/</span>
      <span style={{ color: 'var(--color-text)' }}>GRR-CLS-NVY</span>
    </div>

    <div style={{ display: 'flex', alignItems: 'flex-start', gap: 24, marginBottom: 26 }}>
      <div style={{ flex: 1 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 6 }}>
          <h1 style={{ fontSize: 34, margin: 0 }}>Gorra Clásica Ala Curva</h1>
          <span className="tag tag-accent">Published</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16, fontSize: 12.5, color: 'var(--color-neutral-500)' }}>
          <span>SKU GRR-CLS-NVY</span>
          <span style={{ width: 1, height: 11, background: 'var(--color-divider)' }} />
          <span>{VARIANTS.length} variants</span>
          <span style={{ width: 1, height: 11, background: 'var(--color-divider)' }} />
          <span>Updated 2 hours ago by M. Rivas</span>
        </div>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, paddingTop: 6 }}>
        <button className="btn btn-secondary" type="button"><Icon name="copy" />Duplicate</button>
        <button className="btn btn-secondary" type="button">Unpublish</button>
        <button className="btn btn-primary" type="button"><Icon name="pencil" />Edit product</button>
      </div>
    </div>

    <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0,1fr) 336px', gap: 32, alignItems: 'start' }}>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 30, minWidth: 0 }}>

        <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0,1fr) 92px', gap: 10 }}>
          <div style={{ aspectRatio: '4/3', background: SWATCH_BG, border: '1px solid var(--color-divider)', borderRadius: 'var(--radius-md)', display: 'grid', placeItems: 'center' }}>
            <span style={{ font: '400 11px ui-monospace, Menlo, monospace', color: 'var(--color-neutral-400)', background: 'var(--color-bg)', padding: '5px 10px', borderRadius: 4 }}>
              product shot — 3/4 front, dark bg
            </span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div style={{ ...swatch_style, border: '1px solid var(--color-accent)' }} />
            <div style={swatch_style} />
            <div style={swatch_style} />
            <div style={{ aspectRatio: '1', border: '1px dashed var(--color-neutral-700)', borderRadius: 'var(--radius-sm)', display: 'grid', placeItems: 'center', color: 'var(--color-neutral-600)' }}>
              <Icon name="plus" size={16} />
            </div>
          </div>
        </div>

        <div>
          <h6 style={{ color: 'var(--color-neutral-500)', marginBottom: 10 }}>Description</h6>
          <p style={{ fontSize: 14, maxWidth: '62ch', color: 'var(--color-neutral-300)' }}>
            Six-panel curved-brim cap in brushed cotton twill, with a matte metal eyelet at each panel and an
            adjustable webbing strap. Cut for everyday wear; holds shape after washing. Embroidered mark on the
            front panel.
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 26, marginTop: 18 }}>
            {SPECS.map((spec) => (
              <div key={spec.label}>
                <div style={{ fontSize: 11, color: 'var(--color-neutral-500)', marginBottom: 3 }}>{spec.label}</div>
                <div style={{ fontSize: 13.5 }}>{spec.value}</div>
              </div>
            ))}
          </div>
        </div>

        <div>
          <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginBottom: 6 }}>
            <h6 style={{ color: 'var(--color-neutral-500)', margin: 0 }}>Variants · {VARIANTS.length}</h6>
            <a href="#" style={{ fontSize: 12 }}>Manage variants</a>
          </div>
          <table className="table">
            <thead>
              <tr>
                <th>Variant</th>
                <th>SKU</th>
                <th style={{ textAlign: 'right' }}>Price</th>
                <th style={{ textAlign: 'right' }}>On hand</th>
                <th style={{ textAlign: 'right' }}>Committed</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {VARIANTS.map((variant) => (
                <tr key={variant.sku}>
                  <td style={{ paddingLeft: 0 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
                      <span style={{ width: 22, height: 22, borderRadius: 'var(--radius-sm)', background: VARIANT_SWATCH_BG, flex: 'none' }} />
                      {variant.label}
                    </div>
                  </td>
                  <td style={{ font: '400 12.5px ui-monospace, Menlo, monospace', color: 'var(--color-neutral-400)' }}>{variant.sku}</td>
                  <td style={{ textAlign: 'right' }}>{variant.price}</td>
                  <td style={{ textAlign: 'right', color: variant.low ? 'var(--color-accent-300)' : 'var(--color-text)' }}>{variant.on_hand}</td>
                  <td style={{ textAlign: 'right', color: 'var(--color-neutral-500)' }}>{variant.committed}</td>
                  <td>
                    <span className={variant.low ? 'tag tag-outline' : 'tag tag-accent'}>{variant.low ? 'Low' : 'Active'}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div>
          <h6 style={{ color: 'var(--color-neutral-500)', marginBottom: 12 }}>Activity</h6>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 11 }}>
            {ACTIVITY.map((entry) => (
              <div key={entry.text} style={{ display: 'flex', alignItems: 'baseline', gap: 11, fontSize: 13 }}>
                <span style={{ width: 5, height: 5, borderRadius: '50%', background: 'var(--color-accent)', flex: 'none', transform: 'translateY(-2px)' }} />
                <span style={{ flex: 1, color: 'var(--color-neutral-300)' }}>{entry.text}</span>
                <span style={{ fontSize: 11.5, color: 'var(--color-neutral-600)' }}>{entry.when}</span>
              </div>
            ))}
          </div>
        </div>

      </div>

      <aside style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>

        <div className="card elev-sm">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <span className="card-kicker">Pricing</span>
            <a href="#" style={{ fontSize: 11.5 }}>Edit</a>
          </div>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 8 }}>
            <span style={{ fontFamily: 'var(--font-heading)', fontSize: 30, lineHeight: 1 }}>MX$289</span>
            <span style={{ fontSize: 12.5, color: 'var(--color-neutral-500)', textDecoration: 'line-through' }}>MX$349</span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6, fontSize: 12.5 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}><span style={{ color: 'var(--color-neutral-500)' }}>Unit cost</span><span>MX$124.50</span></div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}><span style={{ color: 'var(--color-neutral-500)' }}>Margin</span><span style={{ color: 'var(--color-accent-300)' }}>57%</span></div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}><span style={{ color: 'var(--color-neutral-500)' }}>Tax class</span><span>IVA 16%</span></div>
          </div>
        </div>

        <div className="card elev-sm">
          <span className="card-kicker">Inventory</span>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 7 }}>
            <span style={{ fontFamily: 'var(--font-heading)', fontSize: 30, lineHeight: 1 }}>412</span>
            <span style={{ fontSize: 12, color: 'var(--color-neutral-500)' }}>on hand across {VARIANTS.length} variants</span>
          </div>
          <div style={{ display: 'flex', height: 5, borderRadius: 3, overflow: 'hidden', background: 'var(--color-neutral-900)' }}>
            <span style={{ width: '64%', background: 'var(--color-accent)' }} />
            <span style={{ width: '22%', background: 'var(--color-accent-700)' }} />
            <span style={{ width: '14%', background: 'var(--color-neutral-700)' }} />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6, fontSize: 12.5 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}><span style={{ color: 'var(--color-neutral-500)' }}>Available</span><span>264</span></div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}><span style={{ color: 'var(--color-neutral-500)' }}>Committed</span><span>91</span></div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}><span style={{ color: 'var(--color-neutral-500)' }}>Incoming · Sep 4</span><span>150</span></div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 7, fontSize: 12, color: 'var(--color-accent-300)', paddingTop: 2 }}>
            <Icon name="warning" />2 variants below threshold
          </div>
        </div>

        <div className="card elev-sm">
          <span className="card-kicker">Publishing</span>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8, fontSize: 12.5 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}><span style={{ color: 'var(--color-neutral-500)' }}>Status</span><span className="tag tag-accent">Published</span></div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}><span style={{ color: 'var(--color-neutral-500)' }}>Live since</span><span>12 Mar 2026</span></div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}><span style={{ color: 'var(--color-neutral-500)' }}>Channels</span><span>Web · POS</span></div>
          </div>
        </div>

        <div className="card elev-sm">
          <span className="card-kicker">Organization</span>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8, fontSize: 12.5 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}><span style={{ color: 'var(--color-neutral-500)' }}>Category</span><span>Headwear</span></div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}><span style={{ color: 'var(--color-neutral-500)' }}>Brand</span><span>Andrade</span></div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}><span style={{ color: 'var(--color-neutral-500)' }}>Season</span><span>SS26</span></div>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5, paddingTop: 2 }}>
            {ORGANIZATION_TAGS.map((tag) => (
              <span key={tag} className="tag tag-neutral">{tag}</span>
            ))}
          </div>
        </div>

      </aside>
    </div>
  </div>
);

export { ProductViewMockup };
