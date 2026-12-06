import React, { CSSProperties } from 'react';

import './NewProductMockup.scss';

/**
 * Static mockup — "Mockup 2 — New product" from
 * items/export/Product Admin static.html. Visual reference only:
 * no state, form logic, or API wiring.
 */

const SWATCH_BG = 'repeating-linear-gradient(135deg, var(--color-neutral-900) 0 6px, var(--color-surface) 6px 12px)';

type IconName = 'plus' | 'trash' | 'upload';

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
    case 'plus':
      return (
        <svg {...common}>
          <path d="M12 5v14M5 12h14" />
        </svg>
      );
    case 'trash':
      return (
        <svg {...common}>
          <path d="M5 7h14M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2M8 7l1 13a1 1 0 0 0 1 1h4a1 1 0 0 0 1-1l1-13" />
        </svg>
      );
    case 'upload':
      return (
        <svg {...common}>
          <path d="M12 16V5M7 9l5-5 5 5" />
          <path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2" />
        </svg>
      );
    default:
      return null;
  }
};

const SECTION_NAV = ['Basics', 'Media', 'Pricing', 'Inventory', 'Variants', 'Organization & shipping', 'Review'];

const VARIANT_OPTIONS = [
  { name: 'Size', values: ['25', '26', '27'] },
  { name: 'Color', values: ['Café', 'Negro'] },
];

const GENERATED_VARIANTS = [
  { label: '25 · Café', sku: 'ZAP-OXF-CAF-25' },
  { label: '25 · Negro', sku: 'ZAP-OXF-NEG-25' },
  { label: '26 · Café', sku: 'ZAP-OXF-CAF-26' },
  { label: '26 · Negro', sku: 'ZAP-OXF-NEG-26' },
  { label: '27 · Café', sku: 'ZAP-OXF-CAF-27' },
  { label: '27 · Negro', sku: 'ZAP-OXF-NEG-27' },
];

const ORGANIZATION_TAGS = ['zapato', 'cuero', 'oxford'];

const PUBLISH_CHECKLIST = [
  { label: 'Name and SKU set', done: true },
  { label: 'Price above unit cost', done: true },
  { label: 'At least one image', done: false },
  { label: 'Category assigned', done: false },
];

const swatch_style: CSSProperties = {
  aspectRatio: '1',
  background: SWATCH_BG,
  border: '1px solid var(--color-divider)',
  borderRadius: 'var(--radius-md)',
};

const NewProductMockup = () => (
  <div className="np-mockup" style={{ padding: '26px 40px 80px' }}>

    <div style={{ display: 'flex', alignItems: 'flex-start', gap: 24, marginBottom: 26 }}>
      <div style={{ flex: 1 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 12, color: 'var(--color-neutral-500)', marginBottom: 10 }}>
          <a href="#" style={{ color: 'inherit' }}>Catalog</a><span>/</span><span style={{ color: 'var(--color-text)' }}>New product</span>
        </div>
        <h1 style={{ margin: '0 0 6px' }}>New product</h1>
        <div style={{ fontSize: 12.5, color: 'var(--color-neutral-500)' }}>Draft · autosaved 14 seconds ago</div>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, paddingTop: 24 }}>
        <button className="btn btn-ghost" type="button">Discard</button>
        <button className="btn btn-secondary" type="button">Save draft</button>
        <button className="btn btn-primary" type="button">Publish product</button>
      </div>
    </div>

    <div style={{ display: 'grid', gridTemplateColumns: '172px minmax(0,1fr) 312px', gap: 34, alignItems: 'start' }}>

      <nav style={{ position: 'sticky', top: 24, display: 'flex', flexDirection: 'column', gap: 1 }}>
        {SECTION_NAV.map((section, index) => (
          <a
            key={section}
            href="#"
            style={{
              display: 'flex', alignItems: 'center', gap: 9, padding: '6px 10px', borderRadius: 'var(--radius-sm)',
              fontSize: 13, color: index === 0 ? 'var(--color-text)' : 'var(--color-neutral-500)',
              background: index === 0 ? 'color-mix(in srgb, var(--color-text) 6%, transparent)' : 'transparent',
            }}
          >
            <span style={{ width: 3, height: 13, borderRadius: 2, background: index === 0 ? 'var(--color-accent)' : 'transparent', flex: 'none' }} />
            {section}
          </a>
        ))}
      </nav>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 34, minWidth: 0 }}>

        <section>
          <h4 style={{ margin: '0 0 3px' }}>Basics</h4>
          <p style={{ fontSize: 12.5, color: 'var(--color-neutral-500)', marginBottom: 16 }}>Name and copy shown to customers.</p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div className="field">
              <label>Product name</label>
              <input className="input" defaultValue="Zapato Oxford Cuero" placeholder="e.g. Zapato Oxford Cuero" />
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
              <div className="field"><label>Base SKU</label><input className="input" style={{ fontFamily: 'ui-monospace, Menlo, monospace' }} placeholder="ZAP-OXF-BRN" /></div>
              <div className="field"><label>Barcode (GTIN)</label><input className="input" style={{ fontFamily: 'ui-monospace, Menlo, monospace' }} placeholder="7 501234 567890" /></div>
            </div>
            <div className="field">
              <label>Description</label>
              <textarea className="input" placeholder="What it is, what it's made of, how it fits." />
            </div>
          </div>
        </section>

        <div className="hr" style={{ margin: 0 }} />

        <section>
          <h4 style={{ margin: '0 0 3px' }}>Media</h4>
          <p style={{ fontSize: 12.5, color: 'var(--color-neutral-500)', marginBottom: 16 }}>First image becomes the catalog thumbnail. Shoot on a dark ground.</p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 10 }}>
            <div style={{ ...swatch_style, display: 'grid', placeItems: 'end start', padding: 8 }}>
              <span className="tag tag-accent">Thumbnail</span>
            </div>
            <div style={swatch_style} />
            <div style={{ aspectRatio: '1', border: '1px dashed var(--color-neutral-700)', borderRadius: 'var(--radius-md)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 6, color: 'var(--color-neutral-500)' }}>
              <Icon name="upload" size={19} />
              <span style={{ font: '400 10.5px ui-monospace, Menlo, monospace' }}>drop image</span>
            </div>
            <div />
          </div>
        </section>

        <div className="hr" style={{ margin: 0 }} />

        <section>
          <h4 style={{ margin: '0 0 3px' }}>Pricing</h4>
          <p style={{ fontSize: 12.5, color: 'var(--color-neutral-500)', marginBottom: 16 }}>Margin recalculates as you type.</p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 14 }}>
            <div className="field"><label>Price (MX$)</label><input className="input" defaultValue="1290.00" /></div>
            <div className="field"><label>Compare at</label><input className="input" placeholder="—" /></div>
            <div className="field"><label>Unit cost</label><input className="input" defaultValue="540.00" /></div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 20, marginTop: 14, padding: '11px 14px', borderRadius: 'var(--radius-md)', background: 'var(--color-surface)', boxShadow: 'var(--shadow-sm)' }}>
            <div><div style={{ fontSize: 11, color: 'var(--color-neutral-500)' }}>Margin</div><div style={{ fontFamily: 'var(--font-heading)', fontSize: 19, color: 'var(--color-accent-300)' }}>58%</div></div>
            <span style={{ width: 1, height: 26, background: 'var(--color-divider)' }} />
            <div><div style={{ fontSize: 11, color: 'var(--color-neutral-500)' }}>Profit per unit</div><div style={{ fontFamily: 'var(--font-heading)', fontSize: 19 }}>MX$750.00</div></div>
            <span style={{ width: 1, height: 26, background: 'var(--color-divider)' }} />
            <div className="field" style={{ marginLeft: 'auto', minWidth: 150 }}>
              <label>Tax class</label>
              <select className="input" defaultValue="IVA 16%">
                <option>IVA 16%</option>
                <option>Exempt</option>
                <option>Reduced 8%</option>
              </select>
            </div>
          </div>
        </section>

        <div className="hr" style={{ margin: 0 }} />

        <section>
          <h4 style={{ margin: '0 0 3px' }}>Inventory</h4>
          <p style={{ fontSize: 12.5, color: 'var(--color-neutral-500)', marginBottom: 16 }}>Counts are per variant once options are added.</p>
          <label className="radio" style={{ gap: 11, marginBottom: 14 }}>
            <span style={{ width: 34, height: 19, borderRadius: 999, flex: 'none', background: 'color-mix(in srgb, var(--color-accent) 30%, transparent)', border: '1px solid var(--color-accent)', position: 'relative', display: 'block' }}>
              <span style={{ position: 'absolute', top: 2, left: 18, width: 13, height: 13, borderRadius: '50%', background: 'var(--color-accent)' }} />
            </span>
            <span>Track inventory for this product</span>
          </label>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 14 }}>
            <div className="field"><label>Opening stock</label><input className="input" placeholder="0" /></div>
            <div className="field"><label>Low-stock threshold</label><input className="input" placeholder="12" /></div>
            <div className="field">
              <label>Warehouse</label>
              <select className="input" defaultValue="León · Central">
                <option>León · Central</option>
                <option>CDMX · Norte</option>
                <option>Guadalajara</option>
              </select>
            </div>
          </div>
        </section>

        <div className="hr" style={{ margin: 0 }} />

        <section>
          <h4 style={{ margin: '0 0 3px' }}>Variants</h4>
          <p style={{ fontSize: 12.5, color: 'var(--color-neutral-500)', marginBottom: 16 }}>Add an option and every combination is generated below.</p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {VARIANT_OPTIONS.map((option) => (
              <div key={option.name} style={{ display: 'grid', gridTemplateColumns: '160px minmax(0,1fr) 36px', gap: 10, alignItems: 'end' }}>
                <div className="field"><label>Option name</label><input className="input" defaultValue={option.name} /></div>
                <div className="field">
                  <label>Values</label>
                  <div className="input" style={{ display: 'flex', flexWrap: 'wrap', gap: 5, alignItems: 'center', minHeight: 36 }}>
                    {option.values.map((value) => (
                      <span key={value} className="tag tag-neutral">{value} <span style={{ opacity: 0.5, marginLeft: 4 }}>×</span></span>
                    ))}
                    <span style={{ fontSize: 12, color: 'var(--color-neutral-600)' }}>Add value…</span>
                  </div>
                </div>
                <button className="btn btn-secondary btn-icon" type="button"><Icon name="trash" /></button>
              </div>
            ))}
            <button className="btn btn-ghost" style={{ alignSelf: 'flex-start' }} type="button"><Icon name="plus" />Add another option</button>
          </div>
          <table className="table" style={{ marginTop: 14 }}>
            <thead><tr><th>Generated variant</th><th>SKU</th><th style={{ textAlign: 'right' }}>Price</th><th style={{ textAlign: 'right' }}>Stock</th></tr></thead>
            <tbody>
              {GENERATED_VARIANTS.map((variant) => (
                <tr key={variant.sku}>
                  <td style={{ paddingLeft: 0 }}>{variant.label}</td>
                  <td style={{ font: '400 12.5px ui-monospace, Menlo, monospace', color: 'var(--color-neutral-400)' }}>{variant.sku}</td>
                  <td style={{ textAlign: 'right', color: 'var(--color-neutral-400)' }}>MX$1,290.00</td>
                  <td style={{ textAlign: 'right', color: 'var(--color-neutral-600)' }}>0</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <div className="hr" style={{ margin: 0 }} />

        <section>
          <h4 style={{ margin: '0 0 3px' }}>Organization &amp; shipping</h4>
          <p style={{ fontSize: 12.5, color: 'var(--color-neutral-500)', marginBottom: 16 }}>How the product is filed and how it ships.</p>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
            <div className="field">
              <label>Category</label>
              <select className="input" defaultValue="Footwear">
                <option>Footwear</option>
                <option>Headwear</option>
                <option>Accessories</option>
              </select>
            </div>
            <div className="field">
              <label>Brand</label>
              <select className="input" defaultValue="Andrade">
                <option>Andrade</option>
                <option>Casa León</option>
              </select>
            </div>
            <div className="field" style={{ gridColumn: '1/-1' }}>
              <label>Tags</label>
              <div className="input" style={{ display: 'flex', flexWrap: 'wrap', gap: 5, alignItems: 'center', minHeight: 36 }}>
                {ORGANIZATION_TAGS.map((tag) => (
                  <span key={tag} className="tag tag-neutral">{tag} <span style={{ opacity: 0.5, marginLeft: 4 }}>×</span></span>
                ))}
                <span style={{ fontSize: 12, color: 'var(--color-neutral-600)' }}>Add tag…</span>
              </div>
            </div>
            <div className="field"><label>Shipping weight (g)</label><input className="input" placeholder="820" /></div>
            <div className="field"><label>Box dimensions (cm)</label><input className="input" placeholder="32 × 20 × 12" /></div>
          </div>
        </section>

        <div className="hr" style={{ margin: 0 }} />

        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <button className="btn btn-primary" type="button">Publish product</button>
          <button className="btn btn-secondary" type="button">Save draft</button>
          <span style={{ fontSize: 12, color: 'var(--color-neutral-500)', marginLeft: 6 }}>2 checks left before publishing</span>
        </div>

      </div>

      <aside style={{ position: 'sticky', top: 24, display: 'flex', flexDirection: 'column', gap: 12 }}>
        <div className="card elev-sm">
          <span className="card-kicker">Catalog preview</span>
          <div style={{ aspectRatio: '4/3', background: SWATCH_BG, borderRadius: 'var(--radius-sm)', display: 'grid', placeItems: 'center' }}>
            <span style={{ font: '400 10.5px ui-monospace, Menlo, monospace', color: 'var(--color-neutral-500)' }}>product shot</span>
          </div>
          <div>
            <div style={{ fontFamily: 'var(--font-heading)', fontSize: 15, lineHeight: 1.2 }}>Zapato Oxford Cuero</div>
            <div style={{ fontSize: 12, color: 'var(--color-neutral-500)', marginTop: 2 }}>Footwear · 6 variants</div>
          </div>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 7 }}>
            <span style={{ fontFamily: 'var(--font-heading)', fontSize: 20 }}>MX$1,290.00</span>
            <span style={{ fontSize: 11.5, color: 'var(--color-accent-300)' }}>58% margin</span>
          </div>
        </div>

        <div className="card elev-sm">
          <span className="card-kicker">Before publishing</span>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 9, fontSize: 12.5 }}>
            {PUBLISH_CHECKLIST.map((item) => (
              <div key={item.label} style={{ display: 'flex', alignItems: 'center', gap: 9, color: item.done ? 'var(--color-neutral-500)' : 'var(--color-text)' }}>
                <span style={{
                  width: 14, height: 14, borderRadius: '50%', flex: 'none',
                  border: `1px solid ${item.done ? 'var(--color-accent)' : 'var(--color-neutral-700)'}`,
                  background: item.done ? 'var(--color-accent)' : 'transparent',
                  display: 'grid', placeItems: 'center', fontSize: 9, color: 'var(--color-bg)',
                }}
                >
                  {item.done ? '✓' : ''}
                </span>
                {item.label}
              </div>
            ))}
          </div>
        </div>

        <div style={{ fontSize: 11.5, color: 'var(--color-neutral-600)', padding: '0 4px', lineHeight: 1.5 }}>Publishing pushes to Web and POS at the next sync (every 5 min).</div>
      </aside>
    </div>
  </div>
);

export { NewProductMockup };
