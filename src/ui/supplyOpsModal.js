/* KS_ALWAYS_ICON_V3 */
if (typeof window !== 'undefined' && !window.__ksIconMounted) {
  window.__ksIconMounted = true;
  const mountNow = () => {
    if (document.getElementById('KS_STOREFRONT_BAR_V1')) return;
    const bar = document.createElement('div');
    bar.id = 'KS_STOREFRONT_BAR_V1';
    bar.style.cssText = 'position:fixed;left:16px;bottom:16px;z-index:99999;display:flex;align-items:center;gap:8px;padding:8px 10px;background:rgba(11,11,13,0.96);border:1px solid #D9162E;border-radius:10px;color:#F4F4F6;font-family:sans-serif;';
    bar.innerHTML = '<img src="/knocks-supply-icon.jpg" alt="KS" style="width:36px;height:36px;object-fit:cover;border-radius:6px;border:1px solid #D9162E;" /><button type="button" id="ks-open-ops-btn" style="padding:6px 10px;border-radius:6px;border:1px solid #3F3F46;background:#18181B;color:#FFF;font-weight:700;font-size:12px;cursor:pointer;">Supply Ops</button><button type="button" id="ks-open-krea-btn" style="padding:6px 10px;border-radius:6px;border:1px solid #3F3F46;background:#18181B;color:#FFF;font-weight:700;font-size:12px;cursor:pointer;">KREA</button><button type="button" id="ks-open-nano-btn" style="padding:6px 10px;border-radius:6px;border:1px solid #3F3F46;background:#18181B;color:#FFF;font-weight:700;font-size:12px;cursor:pointer;">NANO</button><button type="button" id="ks-open-social-btn" style="padding:6px 10px;border-radius:6px;border:1px solid #D9162E;background:#D9162E;color:#FFF;font-weight:700;font-size:12px;cursor:pointer;">Social</button>';
    document.body.appendChild(bar);
    bar.querySelector('#ks-open-ops-btn')?.addEventListener('click', () => {
      const m = document.getElementById('supply-ops-modal');
      if (m) { m.setAttribute('aria-hidden', 'false'); m.classList.add('is-open'); }
    });
    bar.querySelector('#ks-open-krea-btn')?.addEventListener('click', () => window.open('https://www.krea.ai/', '_blank', 'noopener,noreferrer'));
    bar.querySelector('#ks-open-nano-btn')?.addEventListener('click', () => window.open('https://aistudio.google.com/', '_blank', 'noopener,noreferrer'));
    bar.querySelector('#ks-open-social-btn')?.addEventListener('click', () => window.open('https://www.tiktok.com/', '_blank', 'noopener,noreferrer'));
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mountNow, { once: true });
  else mountNow();
}
/**
 * Gemini Supply - Channel & Fulfillment Operations Workspace (100vw x 100dvh, z-index: 52)
 * Prepares first-time sellers for Printify, Printful, TikTok Shop, and Etsy:
 * 01. Launch Checklist  02. SKU & Print Matrix  03. Margin & Fee Engine  04. Channel Sync & Export
 */

import { PRODUCTS, PRODUCTS_BY_ID, webPhoto } from '../data/catalog.js';
import {
  CHANNELS,
  PROVIDERS,
  DEFAULT_SKU_PROFILES,
  CHANNEL_POLICY_SUMMARY,
} from '../data/supplyOpsData.js';
import {
  IS_SCREENSHOT_MODE,
  prefersReducedMotion,
  openProductStage,
} from '../state/store.js';
import {
  getSupplyOpsSnapshot,
  subscribeSupplyOps,
  subscribeSupplyOpsModal,
  closeSupplyOps,
  isSupplyOpsOpen,
  setSupplyOpsTab,
  setChecklistFilter,
  toggleChecklistItem,
  addCustomChecklistItem,
  removeCustomChecklistItem,
  updateSkuConfig,
  updateMarginSettings,
  resetSupplyOpsState,
  getAllChecklistItems,
  calculateUnitEconomics,
  formatCurrency,
  runPreflightAudit,
  buildEtsyCsv,
  buildTikTokCsv,
  buildProviderRoutingJson,
} from '../state/supplyOpsStore.js';
import { createSparkSvgElement } from './proceduralSparkSvg.js';

function downloadTextFile(filename, content, mimeType) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function initSupplyOps(mountEl, { onLockScroll } = {}) {
  const hostEl = mountEl || document.body;
  hostEl.innerHTML = '';

  const overlayEl = document.createElement('div');
if (!document.getElementById('KS_STOREFRONT_BAR_V1')) {
const bar = document.createElement('div');
bar.id = 'KS_STOREFRONT_BAR_V1';
bar.style.cssText = 'position:fixed;left:16px;bottom:16px;z-index:99999;display:flex;align-items:center;gap:8px;padding:8px 10px;background:rgba(11,11,13,0.96);border:1px solid #D9162E;border-radius:10px;color:#F4F4F6;font-family:sans-serif;';
bar.innerHTML = '<img src="/knocks-supply-icon.jpg" alt="KS" style="width:34px;height:34px;object-fit:cover;border-radius:6px;border:1px solid #D9162E;" /><button type="button" id="ks-open-ops-btn" style="padding:6px 10px;border-radius:6px;border:1px solid #3F3F46;background:#18181B;color:#FFF;font-weight:700;font-size:12px;cursor:pointer;">Supply Ops</button><button type="button" id="ks-open-krea-btn" style="padding:6px 10px;border-radius:6px;border:1px solid #3F3F46;background:#18181B;color:#FFF;font-weight:700;font-size:12px;cursor:pointer;">KREA</button><button type="button" id="ks-open-nano-btn" style="padding:6px 10px;border-radius:6px;border:1px solid #3F3F46;background:#18181B;color:#FFF;font-weight:700;font-size:12px;cursor:pointer;">NANO</button><button type="button" id="ks-open-social-btn" style="padding:6px 10px;border-radius:6px;border:1px solid #D9162E;background:#D9162E;color:#FFF;font-weight:700;font-size:12px;cursor:pointer;">Social</button>';
document.body.appendChild(bar);
bar.querySelector('#ks-open-ops-btn')?.addEventListener('click', () => {
  overlayEl.setAttribute('aria-hidden', 'false');
  overlayEl.classList.add('is-open');
});
bar.querySelector('#ks-open-krea-btn')?.addEventListener('click', () => window.open('https://www.krea.ai/', '_blank', 'noopener,noreferrer'));
bar.querySelector('#ks-open-nano-btn')?.addEventListener('click', () => window.open('https://aistudio.google.com/', '_blank', 'noopener,noreferrer'));
bar.querySelector('#ks-open-social-btn')?.addEventListener('click', () => window.open('https://www.tiktok.com/', '_blank', 'noopener,noreferrer'));
}
  overlayEl.id = 'supply-ops-modal';
  overlayEl.className = 'gs-ops';
  overlayEl.setAttribute('data-lenis-prevent', '');
  overlayEl.setAttribute('role', 'dialog');
  overlayEl.setAttribute('aria-modal', 'true');
  overlayEl.setAttribute('aria-hidden', 'true');
  overlayEl.setAttribute('aria-labelledby', 'ops-topbar-title');

  overlayEl.innerHTML = `
    <div class="gs-ops__shell">
      <aside class="gs-ops__sidebar" aria-label="Operations sections">
        <div class="gs-ops__brand">
          <span class="gs-ops__brand-spark" aria-hidden="true"></span>
          <span class="gs-ops__brand-text">Supply Ops</span>
        </div>

        <nav class="gs-ops__nav" id="ops-nav">
          <button type="button" class="gs-ops__nav-btn" data-tab="checklist">
            <span class="gs-ops__nav-idx">01</span>
            <span class="gs-ops__nav-label">Launch Checklist</span>
          </button>
          <button type="button" class="gs-ops__nav-btn" data-tab="skus">
            <span class="gs-ops__nav-idx">02</span>
            <span class="gs-ops__nav-label">SKU &amp; Print Matrix</span>
          </button>
          <button type="button" class="gs-ops__nav-btn" data-tab="margins">
            <span class="gs-ops__nav-idx">03</span>
            <span class="gs-ops__nav-label">Margin &amp; Fee Engine</span>
          </button>
          <button type="button" class="gs-ops__nav-btn" data-tab="export">
            <span class="gs-ops__nav-idx">04</span>
            <span class="gs-ops__nav-label">Sync &amp; Export</span>
          </button>
        </nav>

        <div class="gs-ops__summary" id="ops-sidebar-summary"></div>
      </aside>

      <div class="gs-ops__workspace">
        <header class="gs-ops__topbar">
          <div class="gs-ops__breadcrumb">
            <span id="ops-topbar-title">KNOCKSSTUDiOS &middot; GEMINI SUPPLY</span>
            <span class="gs-ops__crumb-sep" aria-hidden="true">/</span>
            <span class="gs-ops__crumb-active" id="ops-crumb-active">Launch Checklist</span>
          </div>

          <div class="gs-ops__topbar-actions">
            <button type="button" id="ops-audit-jump-btn" class="gs-ops__action-btn gs-pressable">
              Run Preflight Audit
            </button>
            <button type="button" id="ops-close-btn" class="gs-ops__close gs-pressable" aria-label="Close Supply Ops">
              <span>CLOSE [ ESC ]</span>
              <span aria-hidden="true">Ã—</span>
            </button>
          </div>
        </header>

        <div class="gs-ops__content" id="ops-content-mount"></div>
      </div>
    </div>
  `;

  hostEl.appendChild(overlayEl);

  const brandSparkEl = overlayEl.querySelector('.gs-ops__brand-spark');
  if (brandSparkEl) {
    brandSparkEl.appendChild(createSparkSvgElement(14, 0.64));
  }

  const closeBtn = overlayEl.querySelector('#ops-close-btn');
  const auditJumpBtn = overlayEl.querySelector('#ops-audit-jump-btn');
  const navBtns = Array.from(overlayEl.querySelectorAll('.gs-ops__nav-btn'));
  const crumbActiveEl = overlayEl.querySelector('#ops-crumb-active');
  const summaryEl = overlayEl.querySelector('#ops-sidebar-summary');
  const contentEl = overlayEl.querySelector('#ops-content-mount');
  if (navContainer && !navContainer.querySelector('[data-tab="gallery"]')) {
    const galBtn = document.createElement('button');
    galBtn.type = 'button';
    galBtn.className = 'gs-ops__nav-btn';
    galBtn.dataset.tab = 'gallery';
    galBtn.innerHTML = '<span class="gs-ops__nav-idx">07</span><span class="gs-ops__nav-label">Gallery</span>';
    navContainer.appendChild(galBtn);
    navBtns.push(galBtn);
    const GAL_KEY = 'knocks_custom_gallery_v1';
    const NET_KEY = 'knocks_network_hubs_v1';
    const defaultGallery = [{ id: 'gal-ks-01', title: 'KS Crimson & Chrome Emblem', sku: 'GS-01-SW', engine: 'KREA', socialUrl: 'https://www.tiktok.com/', imageUrl: '/knocks-supply-icon.jpg', notes: 'STORIES BEYOND REALITY monogram render for KREA & NANO supply drops.' }];
    const defaultHubs = { KREA: 'https://www.krea.ai/', NANO: 'https://aistudio.google.com/', SOCIAL: 'https://www.tiktok.com/', DB_ENDPOINT: 'local://knocks_custom_gallery_v1' };
    const loadGallery = () => { try { const raw = localStorage.getItem(GAL_KEY); if (!raw) { localStorage.setItem(GAL_KEY, JSON.stringify(defaultGallery)); return defaultGallery.slice(); } const p = JSON.parse(raw); return Array.isArray(p) ? p : defaultGallery.slice(); } catch { return defaultGallery.slice(); } };
    const saveGallery = (items) => { try { localStorage.setItem(GAL_KEY, JSON.stringify(items)); } catch {} };
    const loadHubs = () => { try { return Object.assign({}, defaultHubs, JSON.parse(localStorage.getItem(NET_KEY) || '{}')); } catch { return Object.assign({}, defaultHubs); } };
    const saveHubs = (hubs) => { try { localStorage.setItem(NET_KEY, JSON.stringify(hubs)); } catch {} };
    const renderCustomGallery = () => {
      const items = loadGallery();
      const hubs = loadHubs();
      if (crumbActiveEl) crumbActiveEl.textContent = 'Custom Gallery · Engines, Social & Network';
      contentEl.innerHTML = '<div style="padding:14px;background:#0B0B0D;border:1px solid #D9162E;border-radius:10px;margin-bottom:14px;color:#F4F4F6;"><div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;"><div><div style="font-size:11px;letter-spacing:0.1em;color:#D9162E;font-weight:700;">KNOCKSSTUD<span style="color:#FF1E56;">i</span>OS &middot; GALLERY &amp; ENGINE NETWORK</div><div style="font-size:15px;font-weight:800;">CUSTOM GALLERY CREATOR &amp; CONNECTIONS</div></div><div style="display:flex;gap:8px;flex-wrap:wrap;"><button type="button" id="gs-hub-krea" style="padding:7px 11px;border-radius:6px;border:1px solid #3F3F46;background:#18181B;color:#FFFFFF;font-weight:700;font-size:12px;cursor:pointer;">KREA Engine</button><button type="button" id="gs-hub-nano" style="padding:7px 11px;border-radius:6px;border:1px solid #3F3F46;background:#18181B;color:#FFFFFF;font-weight:700;font-size:12px;cursor:pointer;">NANO Engine</button><button type="button" id="gs-hub-social" style="padding:7px 11px;border-radius:6px;border:1px solid #D9162E;background:#D9162E;color:#FFFFFF;font-weight:700;font-size:12px;cursor:pointer;">Social Hub</button></div></div><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:8px;margin-top:12px;"><label style="font-size:11px;color:#A1A1AA;display:flex;flex-direction:column;gap:4px;">KREA Link<input id="gs-hub-url-krea" type="text" value="' + hubs.KREA + '" style="padding:6px 8px;border-radius:6px;border:1px solid #27272A;background:#141418;color:#F4F4F6;font-size:12px;" /></label><label style="font-size:11px;color:#A1A1AA;display:flex;flex-direction:column;gap:4px;">NANO Link<input id="gs-hub-url-nano" type="text" value="' + hubs.NANO + '" style="padding:6px 8px;border-radius:6px;border:1px solid #27272A;background:#141418;color:#F4F4F6;font-size:12px;" /></label><label style="font-size:11px;color:#A1A1AA;display:flex;flex-direction:column;gap:4px;">Social Link<input id="gs-hub-url-social" type="text" value="' + hubs.SOCIAL + '" style="padding:6px 8px;border-radius:6px;border:1px solid #27272A;background:#141418;color:#F4F4F6;font-size:12px;" /></label><label style="font-size:11px;color:#A1A1AA;display:flex;flex-direction:column;gap:4px;">Database / Network Target<input id="gs-hub-url-db" type="text" value="' + hubs.DB_ENDPOINT + '" style="padding:6px 8px;border-radius:6px;border:1px solid #27272A;background:#141418;color:#F4F4F6;font-size:12px;" /></label></div></div><div style="padding:14px;background:#0B0B0D;border:1px solid #27272A;border-radius:10px;margin-bottom:16px;color:#F4F4F6;"><div style="font-size:13px;font-weight:700;margin-bottom:10px;">Create Gallery Entry</div><div style="display:grid;grid-template-columns:2fr 1fr 1fr;gap:8px;margin-bottom:8px;"><input id="gs-gal-title" type="text" placeholder="Gallery item title" style="padding:8px;border-radius:6px;border:1px solid #27272A;background:#141418;color:#F4F4F6;font-size:12px;" /><input id="gs-gal-sku" type="text" placeholder="SKU (e.g. GS-01-SW)" style="padding:8px;border-radius:6px;border:1px solid #27272A;background:#141418;color:#F4F4F6;font-size:12px;" /><select id="gs-gal-engine" style="padding:8px;border-radius:6px;border:1px solid #27272A;background:#141418;color:#F4F4F6;font-size:12px;"><option value="KREA">KREA</option><option value="NANO">NANO</option><option value="SOCIAL">SOCIAL</option></select></div><div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:8px;"><input id="gs-gal-img" type="text" placeholder="Image URL or /knocks-supply-icon.jpg" value="/knocks-supply-icon.jpg" style="padding:8px;border-radius:6px;border:1px solid #27272A;background:#141418;color:#F4F4F6;font-size:12px;" /><input id="gs-gal-social" type="text" placeholder="Social or Engine URL" value="' + hubs.KREA + '" style="padding:8px;border-radius:6px;border:1px solid #27272A;background:#141418;color:#F4F4F6;font-size:12px;" /></div><textarea id="gs-gal-notes" rows="2" placeholder="Render notes, prompt, or channel routing notes..." style="width:100%;box-sizing:border-box;padding:8px;border-radius:6px;border:1px solid #27272A;background:#141418;color:#F4F4F6;font-size:12px;margin-bottom:8px;"></textarea><div style="display:flex;flex-wrap:wrap;align-items:center;gap:10px;"><button type="button" id="gs-gal-add" style="padding:8px 14px;border-radius:6px;border:none;background:#22C55E;color:#050505;font-weight:700;font-size:12px;cursor:pointer;">Add to Gallery</button><button type="button" id="gs-gal-export" style="padding:8px 12px;border-radius:6px;border:1px solid #3F3F46;background:#18181B;color:#FFFFFF;font-weight:700;font-size:12px;cursor:pointer;">Export JSON DB</button><span id="gs-gal-status" style="font-size:12px;color:#A1A1AA;">Items in DB: ' + items.length + '</span></div></div><div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:12px;">' + items.map((item) => '<div style="background:#0B0B0D;border:1px solid #27272A;border-radius:10px;padding:12px;display:flex;flex-direction:column;justify-content:space-between;gap:10px;color:#F4F4F6;"><div><img src="' + (item.imageUrl || '/knocks-supply-icon.jpg') + '" alt="' + item.title + '" style="width:100%;height:140px;object-fit:cover;border-radius:6px;margin-bottom:8px;background:#141418;" /><div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:4px;"><span style="font-family:monospace;font-size:11px;color:#A1A1AA;">' + (item.sku || 'CUSTOM') + '</span><span style="font-size:10px;font-weight:700;padding:2px 7px;border-radius:4px;background:#18181B;color:#FF1E56;border:1px solid #D9162E;">' + (item.engine || 'KREA') + '</span></div><div style="font-weight:700;font-size:14px;margin-bottom:4px;">' + item.title + '</div><div style="font-size:12px;color:#D4D4D8;">' + (item.notes || '') + '</div></div><div style="display:flex;gap:8px;"><button type="button" data-gal-launch="' + item.id + '" style="flex:1;padding:7px;border-radius:6px;border:1px solid #3F3F46;background:#18181B;color:#FFFFFF;font-weight:700;font-size:11px;cursor:pointer;">Connect</button><button type="button" data-gal-del="' + item.id + '" style="padding:7px 10px;border-radius:6px;border:1px solid #D9162E;background:transparent;color:#FF1E56;font-weight:700;font-size:11px;cursor:pointer;">Delete</button></div></div>').join('') + '</div>';
      const statusEl = contentEl.querySelector('#gs-gal-status');
      const syncHubs = () => { const next = { KREA: (contentEl.querySelector('#gs-hub-url-krea')?.value || '').trim() || defaultHubs.KREA, NANO: (contentEl.querySelector('#gs-hub-url-nano')?.value || '').trim() || defaultHubs.NANO, SOCIAL: (contentEl.querySelector('#gs-hub-url-social')?.value || '').trim() || defaultHubs.SOCIAL, DB_ENDPOINT: (contentEl.querySelector('#gs-hub-url-db')?.value || '').trim() || defaultHubs.DB_ENDPOINT }; saveHubs(next); return next; };
      contentEl.querySelector('#gs-hub-krea')?.addEventListener('click', () => window.open(syncHubs().KREA, '_blank', 'noopener,noreferrer'));
      contentEl.querySelector('#gs-hub-nano')?.addEventListener('click', () => window.open(syncHubs().NANO, '_blank', 'noopener,noreferrer'));
      contentEl.querySelector('#gs-hub-social')?.addEventListener('click', () => window.open(syncHubs().SOCIAL, '_blank', 'noopener,noreferrer'));
      contentEl.querySelector('#gs-gal-add')?.addEventListener('click', () => {
        const title = (contentEl.querySelector('#gs-gal-title')?.value || '').trim();
        const sku = (contentEl.querySelector('#gs-gal-sku')?.value || '').trim() || 'KS-GAL';
        const engine = contentEl.querySelector('#gs-gal-engine')?.value || 'KREA';
        const imageUrl = (contentEl.querySelector('#gs-gal-img')?.value || '').trim() || '/knocks-supply-icon.jpg';
        const socialUrl = (contentEl.querySelector('#gs-gal-social')?.value || '').trim();
        const notes = (contentEl.querySelector('#gs-gal-notes')?.value || '').trim();
        if (!title) { if (statusEl) statusEl.textContent = 'Enter a gallery title first.'; return; }
        const next = loadGallery();
        next.unshift({ id: 'gal-' + Date.now(), title, sku, engine, imageUrl, socialUrl, notes });
        saveGallery(next);
        renderCustomGallery();
      });
      contentEl.querySelector('#gs-gal-export')?.addEventListener('click', () => {
        const payload = JSON.stringify({ hubs: syncHubs(), gallery: loadGallery() }, null, 2);
        try { navigator.clipboard?.writeText?.(payload); } catch {}
        if (statusEl) statusEl.textContent = 'Copied gallery + network JSON to clipboard.';
      });
      contentEl.querySelectorAll('[data-gal-launch]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const id = btn.getAttribute('data-gal-launch');
          const found = loadGallery().find((x) => x.id === id);
          const h = syncHubs();
          const target = (found && found.socialUrl) || (found && found.engine === 'NANO' ? h.NANO : found && found.engine === 'SOCIAL' ? h.SOCIAL : h.KREA);
          window.open(target, '_blank', 'noopener,noreferrer');
        });
      });
      contentEl.querySelectorAll('[data-gal-del]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const id = btn.getAttribute('data-gal-del');
          saveGallery(loadGallery().filter((x) => x.id !== id));
          renderCustomGallery();
        });
      });
    };
    galBtn.addEventListener('click', (e) => { e.stopImmediatePropagation(); navBtns.forEach((b) => b.classList.remove('is-active')); galBtn.classList.add('is-active'); renderCustomGallery(); }, true);
  }
  const navContainer = overlayEl.querySelector('.gs-ops__nav');
  if (navContainer && !navContainer.querySelector('[data-tab="templates"]')) {
    const tplBtn = document.createElement('button');
    tplBtn.type = 'button';
    tplBtn.className = 'gs-ops__nav-btn';
    tplBtn.dataset.tab = 'templates';
    tplBtn.innerHTML = '<span class="gs-ops__nav-idx">06</span><span class="gs-ops__nav-label">Prompt Studio</span>';
    navContainer.appendChild(tplBtn);
    navBtns.push(tplBtn);

    const TPL_KEY = 'knocks_render_templates_v1';
    const ENGINE_URLS_KEY = 'knocks_render_engine_urls_v1';
    const defaultTemplates = [
      {
        id: 'tpl-ks-blk-chrome',
        title: 'KS Black & Chrome Stories Beyond Reality',
        engine: 'KREA',
        sku: 'KS-001',
        prompt: 'Metallic scratched black and chrome KS monogram emblem centered over a dark background with repeating STORIES BEYOND REALITY diagonal pattern and four-pointed diamond star.'
      },
      {
        id: 'tpl-nano-drop',
        title: 'Printify Merch Preview Render',
        engine: 'NANO',
        sku: 'GS-DROP',
        prompt: 'Studio product render for KNOCKSSTUDiOS merch featuring crisp KS monogram and STORIES BEYOND REALITY styling on dark matte finish.'
      }
    ];
    const defaultUrls = {
      KREA: 'https://www.krea.ai/',
      NANO: 'https://aistudio.google.com/'
    };

    const loadTemplates = () => {
      try {
        const raw = localStorage.getItem(TPL_KEY);
        if (!raw) {
          localStorage.setItem(TPL_KEY, JSON.stringify(defaultTemplates));
          return defaultTemplates.slice();
        }
        const parsed = JSON.parse(raw);
        return Array.isArray(parsed) && parsed.length ? parsed : defaultTemplates.slice();
      } catch {
        return defaultTemplates.slice();
      }
    };
    const saveTemplates = (list) => {
      try { localStorage.setItem(TPL_KEY, JSON.stringify(list)); } catch {}
    };
    const loadUrls = () => {
      try {
        return { ...defaultUrls, ...JSON.parse(localStorage.getItem(ENGINE_URLS_KEY) || '{}') };
      } catch {
        return { ...defaultUrls };
      }
    };
    const saveUrls = (urls) => {
      try { localStorage.setItem(ENGINE_URLS_KEY, JSON.stringify(urls)); } catch {}
    };

    const renderPromptStudio = () => {
      const templates = loadTemplates();
      const urls = loadUrls();
      if (crumbActiveEl) crumbActiveEl.textContent = 'Prompt Template Studio · KREA & NANO';

      contentEl.innerHTML = `
        <div style="padding:14px;background:#0B0B0D;border:1px solid #D9162E;border-radius:10px;margin-bottom:14px;color:#F4F4F6;">
          <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;">
            <div>
              <div style="font-size:11px;letter-spacing:0.1em;color:#D9162E;font-weight:700;">KNOCKSSTUD<span style="color:#FF1E56;">i</span>OS &middot; RENDER LAUNCH MENU</div>
              <div style="font-size:15px;font-weight:800;">PROMPT TEMPLATES &amp; KREA / NANO GATEWAY</div>
            </div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              <button type="button" id="gs-open-krea" style="padding:8px 12px;border-radius:6px;border:1px solid #71717A;background:#18181B;color:#FFFFFF;font-weight:700;font-size:12px;cursor:pointer;">
                Open KREA &rarr;
              </button>
              <button type="button" id="gs-open-nano" style="padding:8px 12px;border-radius:6px;border:1px solid #D9162E;background:#D9162E;color:#FFFFFF;font-weight:700;font-size:12px;cursor:pointer;">
                Open NANO &rarr;
              </button>
            </div>
          </div>
          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:8px;margin-top:10px;">
            <label style="font-size:11px;color:#A1A1AA;display:flex;flex-direction:column;gap:4px;">
              KREA Target Link
              <input id="gs-url-krea" type="text" value="${urls.KREA}" style="padding:6px 8px;border-radius:6px;border:1px solid #27272A;background:#141418;color:#F4F4F6;font-size:12px;" />
            </label>
            <label style="font-size:11px;color:#A1A1AA;display:flex;flex-direction:column;gap:4px;">
              NANO Target Link
              <input id="gs-url-nano" type="text" value="${urls.NANO}" style="padding:6px 8px;border-radius:6px;border:1px solid #27272A;background:#141418;color:#F4F4F6;font-size:12px;" />
            </label>
          </div>
        </div>

        <div style="padding:14px;background:#0B0B0D;border:1px solid #27272A;border-radius:10px;margin-bottom:16px;color:#F4F4F6;">
          <div style="font-size:13px;font-weight:700;margin-bottom:10px;">Create New Prompt Template</div>
          <div style="display:grid;grid-template-columns:2fr 1fr 1fr;gap:8px;margin-bottom:8px;">
            <input id="gs-tpl-title" type="text" placeholder="Template name (e.g., KS Hoodie Render)" style="padding:8px;border-radius:6px;border:1px solid #27272A;background:#141418;color:#F4F4F6;font-size:12px;" />
            <select id="gs-tpl-engine" style="padding:8px;border-radius:6px;border:1px solid #27272A;background:#141418;color:#F4F4F6;font-size:12px;">
              <option value="KREA">KREA</option>
              <option value="NANO">NANO</option>
            </select>
            <input id="gs-tpl-sku" type="text" placeholder="SKU / Tag" style="padding:8px;border-radius:6px;border:1px solid #27272A;background:#141418;color:#F4F4F6;font-size:12px;" />
          </div>
          <textarea id="gs-tpl-body" rows="3" placeholder="Write your prompt template for STORIES BEYOND REALITY / KS supply renders..." style="width:100%;box-sizing:border-box;padding:8px;border-radius:6px;border:1px solid #27272A;background:#141418;color:#F4F4F6;font-size:12px;margin-bottom:8px;"></textarea>
          <div style="display:flex;align-items:center;gap:10px;">
            <button type="button" id="gs-save-tpl" style="padding:8px 14px;border-radius:6px;border:none;background:#22C55E;color:#050505;font-weight:700;font-size:12px;cursor:pointer;">
              Save Template
            </button>
            <span id="gs-tpl-status" style="font-size:12px;color:#A1A1AA;"></span>
          </div>
        </div>

        <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:12px;">
          ${templates.map((t) => `
            <div style="background:#0B0B0D;border:1px solid #27272A;border-radius:10px;padding:12px;display:flex;flex-direction:column;justify-content:space-between;gap:10px;color:#F4F4F6;">
              <div>
                <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:6px;">
                  <span style="font-family:monospace;font-size:11px;color:#A1A1AA;">${t.sku || 'CUSTOM'}</span>
                  <span style="font-size:10px;font-weight:700;padding:2px 7px;border-radius:4px;background:#18181B;color:#FF1E56;border:1px solid #D9162E;">${t.engine}</span>
                </div>
                <div style="font-weight:700;font-size:14px;margin-bottom:6px;">${t.title}</div>
                <div style="font-size:12px;color:#D4D4D8;background:#141418;padding:8px;border-radius:6px;white-space:pre-wrap;">${t.prompt}</div>
              </div>
              <div style="display:flex;gap:8px;">
                <button type="button" data-copy-tpl="${t.id}" style="flex:1;padding:7px;border-radius:6px;border:1px solid #3F3F46;background:#18181B;color:#FFFFFF;font-weight:700;font-size:11px;cursor:pointer;">
                  Copy &amp; Open ${t.engine}
                </button>
                <button type="button" data-del-tpl="${t.id}" style="padding:7px 10px;border-radius:6px;border:1px solid #D9162E;background:transparent;color:#FF1E56;font-weight:700;font-size:11px;cursor:pointer;">
                  Delete
                </button>
              </div>
            </div>
          `).join('')}
        </div>
      `;

      const statusEl = contentEl.querySelector('#gs-tpl-status');
      const syncUrls = () => {
        const next = {
          KREA: (contentEl.querySelector('#gs-url-krea')?.value || '').trim() || defaultUrls.KREA,
          NANO: (contentEl.querySelector('#gs-url-nano')?.value || '').trim() || defaultUrls.NANO
        };
        saveUrls(next);
        return next;
      };

      contentEl.querySelector('#gs-open-krea')?.addEventListener('click', () => {
        const u = syncUrls();
        window.open(u.KREA, '_blank', 'noopener,noreferrer');
      });
      contentEl.querySelector('#gs-open-nano')?.addEventListener('click', () => {
        const u = syncUrls();
        window.open(u.NANO, '_blank', 'noopener,noreferrer');
      });

      contentEl.querySelector('#gs-save-tpl')?.addEventListener('click', () => {
        const title = (contentEl.querySelector('#gs-tpl-title')?.value || '').trim();
        const engine = contentEl.querySelector('#gs-tpl-engine')?.value || 'KREA';
        const sku = (contentEl.querySelector('#gs-tpl-sku')?.value || '').trim() || 'KS-CUSTOM';
        const prompt = (contentEl.querySelector('#gs-tpl-body')?.value || '').trim();
        if (!title || !prompt) {
          if (statusEl) statusEl.textContent = 'Enter both a template name and prompt text.';
          return;
        }
        const next = loadTemplates();
        next.unshift({ id: 'tpl-' + Date.now(), title, engine, sku, prompt });
        saveTemplates(next);
        renderPromptStudio();
      });

      contentEl.querySelectorAll('[data-copy-tpl]').forEach((btn) => {
        btn.addEventListener('click', async () => {
          const id = btn.getAttribute('data-copy-tpl');
          const tpl = loadTemplates().find((item) => item.id === id);
          if (!tpl) return;
          try { await navigator.clipboard?.writeText?.(tpl.prompt); } catch {}
          const u = syncUrls();
          const target = tpl.engine === 'NANO' ? u.NANO : u.KREA;
          if (statusEl) statusEl.textContent = 'Copied "' + tpl.title + '" and opened ' + tpl.engine + '.';
          window.open(target, '_blank', 'noopener,noreferrer');
        });
      });

      contentEl.querySelectorAll('[data-del-tpl]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const id = btn.getAttribute('data-del-tpl');
          const filtered = loadTemplates().filter((item) => item.id !== id);
          saveTemplates(filtered);
          renderPromptStudio();
        });
      });
    };

    tplBtn.addEventListener('click', (e) => {
      e.stopImmediatePropagation();
      navBtns.forEach((b) => b.classList.remove('is-active'));
      tplBtn.classList.add('is-active');
      renderPromptStudio();
    }, true);
  }
  if (navContainer && !navContainer.querySelector('[data-tab="gallery"]')) {
    const galBtn = document.createElement('button');
    galBtn.type = 'button';
    galBtn.className = 'gs-ops__nav-btn';
    galBtn.dataset.tab = 'gallery';
    galBtn.innerHTML = '<span class="gs-ops__nav-idx">05</span><span class="gs-ops__nav-label">Merch Gallery</span>';
    navContainer.appendChild(galBtn);
    navBtns.push(galBtn);

    const APPROVAL_KEY = 'knocks_merch_approvals_v1';
    const loadApprovals = () => {
      try { return JSON.parse(localStorage.getItem(APPROVAL_KEY) || '{}'); } catch { return {}; }
    };
    const saveApprovals = (map) => {
      try { localStorage.setItem(APPROVAL_KEY, JSON.stringify(map)); } catch {}
    };

    const renderOwnerGallery = () => {
      const idxData = window.KNOCKS_OWNER_INDEX?.getIndex?.() || { entries: [], hiringRoster: [] };
      const approvals = loadApprovals();
      const entries = idxData.entries || [];
      const approvedCount = entries.filter((e) => approvals[e.skuNumber] === true).length;

      if (crumbActiveEl) crumbActiveEl.textContent = 'Merch Approval Gallery';
      contentEl.innerHTML = `
        <div style="padding:14px;background:#0B0B0D;border:1px solid #D9162E;border-radius:10px;margin-bottom:16px;color:#F4F4F6;">
          <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px;">
            <div>
              <div style="font-size:11px;letter-spacing:0.1em;color:#D9162E;font-weight:700;">OWNER CONSOLE &middot; GTAMAYO</div>
              <div style="font-size:16px;font-weight:800;">KNOCKSSTUD<span style="color:#FF1E56;">i</span>OS MERCH &amp; STYLE GATE</div>
            </div>
            <div style="font-size:12px;background:#16161A;padding:6px 10px;border-radius:6px;border:1px solid #27272A;">
              Approved: <strong style="color:#22C55E;">${approvedCount}</strong> / ${entries.length} &middot; Hiring Slots: <strong>${(idxData.hiringRoster || []).length} Open</strong>
            </div>
          </div>
          <div style="font-size:12px;color:#A1A1AA;margin-top:6px;">
            Nothing ships or drops without your explicit <strong>APPROVE</strong> lock. Store previews stay watermarked; Printify masters export clean.
          </div>
        </div>
        <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:12px;">
          ${entries.map((item) => {
            const isApproved = approvals[item.skuNumber] === true;
            const borderCol = isApproved ? '#22C55E' : '#D9162E';
            const badgeBg = isApproved ? 'rgba(34,197,94,0.16)' : 'rgba(217,22,46,0.18)';
            const badgeCol = isApproved ? '#4ADE80' : '#FF1E56';
            const badgeText = isApproved ? 'APPROVED FOR DROP' : 'HOLD · NEEDS OWNER APPROVAL';
            return `
              <div style="background:#0B0B0D;border:1px solid ${borderCol};border-radius:10px;padding:12px;display:flex;flex-direction:column;justify-content:space-between;gap:10px;color:#F4F4F6;">
                <div>
                  <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:6px;">
                    <span style="font-family:monospace;font-size:11px;color:#A1A1AA;">#${item.indexNo} &middot; ${item.skuNumber}</span>
                    <span style="font-size:10px;padding:2px 6px;border-radius:4px;background:#18181B;color:#E4E4E7;border:1px solid #27272A;">${item.engine}</span>
                  </div>
                  <div style="font-weight:700;font-size:14px;margin-bottom:4px;">${item.name}</div>
                  <div style="font-size:11px;color:#A1A1AA;margin-bottom:6px;">Genre: <strong style="color:#E4E4E7;">${item.genre}</strong></div>
                  <div style="font-size:11px;color:#D4D4D8;background:#141418;padding:6px 8px;border-radius:6px;margin-bottom:8px;">
                    <strong>Commercial Hook:</strong> ${item.commercialHook}
                  </div>
                  <div style="font-size:10px;font-weight:700;letter-spacing:0.05em;padding:4px 8px;border-radius:4px;background:${badgeBg};color:${badgeCol};display:inline-block;">
                    ${badgeText}
                  </div>
                </div>
                <div style="display:flex;gap:8px;margin-top:4px;">
                  <button type="button" data-approve-sku="${item.skuNumber}" style="flex:1;padding:8px;border-radius:6px;border:none;font-weight:700;font-size:12px;cursor:pointer;background:${isApproved ? '#166534' : '#22C55E'};color:#050505;">
                    APPROVE
                  </button>
                  <button type="button" data-hold-sku="${item.skuNumber}" style="flex:1;padding:8px;border-radius:6px;border:1px solid #D9162E;font-weight:700;font-size:12px;cursor:pointer;background:${!isApproved ? '#D9162E' : 'transparent'};color:#FFFFFF;">
                    NOT APPROVED
                  </button>
                </div>
              </div>
            `;
          }).join('')}
        </div>
      `;

      contentEl.querySelectorAll('[data-approve-sku]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const map = loadApprovals();
          map[btn.getAttribute('data-approve-sku')] = true;
          saveApprovals(map);
          renderOwnerGallery();
        });
      });
      contentEl.querySelectorAll('[data-hold-sku]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const map = loadApprovals();
          map[btn.getAttribute('data-hold-sku')] = false;
          saveApprovals(map);
          renderOwnerGallery();
        });
      });
    };

    galBtn.addEventListener('click', (e) => {
      e.stopImmediatePropagation();
      navBtns.forEach((b) => b.classList.remove('is-active'));
      galBtn.classList.add('is-active');
      renderOwnerGallery();
    }, true);
  }

  let lastFocusedEl = null;
  let skuSearchQuery = '';
  let resetConfirmArmed = false;
  let exportNotice = '';

  const TAB_TITLES = {
    checklist: 'Launch Checklist',
    skus: 'SKU & Print Matrix',
    margins: 'Margin & Fee Engine',
    export: 'Channel Sync & Export',
  };

  function renderSidebarSummary(snap) {
    const allTasks = getAllChecklistItems(snap);
    const doneCount = allTasks.filter((t) => snap.completedChecklistIds.includes(t.id)).length;
    const printReadyCount = PRODUCTS.filter((p) => snap.skuConfigs[p.id]?.printFileReady).length;
    const audit = runPreflightAudit(snap);

    summaryEl.innerHTML = `
      <div class="gs-ops__stat-row">
        <span class="gs-ops__stat-label">CHECKLIST</span>
        <span class="gs-ops__stat-val">${doneCount}/${allTasks.length}</span>
      </div>
      <div class="gs-ops__stat-row">
        <span class="gs-ops__stat-label">PRINT FILES</span>
        <span class="gs-ops__stat-val">${printReadyCount}/${PRODUCTS.length}</span>
      </div>
      <div class="gs-ops__stat-row">
        <span class="gs-ops__stat-label">AUDIT FLAGS</span>
        <span class="gs-ops__stat-val ${audit.issues.length === 0 ? 'is-nominal' : 'is-warn'}">${
          audit.issues.length === 0 ? 'ALL CLEAR' : `${audit.issues.length} OPEN`
        }</span>
      </div>
    `;
  }

  function renderChecklistView(snap) {
    const allTasks = getAllChecklistItems(snap);
    const filtered =
      snap.checklistFilter === 'all'
        ? allTasks
        : allTasks.filter((item) => item.channel === snap.checklistFilter);

    const completedSet = new Set(snap.completedChecklistIds);
    const totalDone = allTasks.filter((t) => completedSet.has(t.id)).length;

    const filterButtonsHtml = ['all', ...CHANNELS]
      .map((ch) => {
        const active = snap.checklistFilter === ch;
        const label = ch === 'all' ? 'All Channels' : ch;
        return `<button type="button" class="gs-ops__seg-btn ${active ? 'is-active' : ''}" data-filter="${escapeHtml(ch)}">${escapeHtml(label)}</button>`;
      })
      .join('');

    const rowsHtml = filtered
      .map((task) => {
        const checked = completedSet.has(task.id);
        return `
          <div class="gs-ops__check-row ${checked ? 'is-checked' : ''}" data-task-id="${escapeHtml(task.id)}">
            <label class="gs-ops__checkbox-wrap">
              <input type="checkbox" class="gs-ops__checkbox" data-toggle-task="${escapeHtml(task.id)}" ${checked ? 'checked' : ''} />
              <span class="gs-ops__checkbox-box" aria-hidden="true">${checked ? 'âœ“' : ''}</span>
            </label>
            <div class="gs-ops__check-body">
              <div class="gs-ops__check-meta">
                <span>${escapeHtml(task.channel)}</span>
                <span aria-hidden="true">Â·</span>
                <span class="${task.priority === 'Critical' ? 'is-critical-text' : ''}">${escapeHtml(task.priority)}</span>
              </div>
              <div class="gs-ops__check-title">${escapeHtml(task.title)}</div>
              <p class="gs-ops__check-detail">${escapeHtml(task.detail)}</p>
            </div>
            <div class="gs-ops__check-actions">
              ${
                task.jumpTab
                  ? `<button type="button" class="gs-ops__inline-btn" data-jump-tab="${escapeHtml(task.jumpTab)}">Configure â†’</button>`
                  : ''
              }
              ${
                task.isCustom
                  ? `<button type="button" class="gs-ops__inline-btn" data-remove-custom="${escapeHtml(task.id)}">Remove</button>`
                  : ''
              }
            </div>
          </div>
        `;
      })
      .join('');

    contentEl.innerHTML = `
      <section class="gs-ops__section">
        <div class="gs-ops__section-head">
          <div>
            <h2 class="gs-ops__h2">First-Timer Channel Launch Checklist</h2>
            <p class="gs-ops__lead">Step-by-step operational prep for Printify, Printful, TikTok Shop, and Etsy before your first live order.</p>
          </div>
          <div class="gs-ops__kpi-inline">
            <span class="gs-ops__kpi-num">${totalDone}/${allTasks.length}</span>
            <span class="gs-ops__kpi-unit">STEPS COMPLETE</span>
          </div>
        </div>

        <div class="gs-ops__toolbar">
          <div class="gs-ops__seg-group" role="tablist" aria-label="Filter checklist by platform">
            ${filterButtonsHtml}
          </div>
        </div>

        <div class="gs-ops__check-list">
          ${rowsHtml || '<p class="gs-ops__empty-msg">No tasks match this channel filter.</p>'}
        </div>

        <form class="gs-ops__add-form" id="ops-add-task-form">
          <input
            type="text"
            id="ops-custom-task-input"
            class="gs-ops__input"
            placeholder="Add a custom prep note (e.g. Order poly mailers for pins)..."
            aria-label="Custom checklist task"
          />
          <select id="ops-custom-task-channel" class="gs-ops__select" aria-label="Task channel">
            ${CHANNELS.map((c) => `<option value="${escapeHtml(c)}">${escapeHtml(c)}</option>`).join('')}
          </select>
          <button type="submit" class="gs-ops__btn-solid">Add Task</button>
        </form>
      </section>
    `;

    contentEl.querySelectorAll('[data-filter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        setChecklistFilter(btn.dataset.filter);
      });
    });

    contentEl.querySelectorAll('[data-toggle-task]').forEach((input) => {
      input.addEventListener('change', () => {
        toggleChecklistItem(input.dataset.toggleTask);
      });
    });

    contentEl.querySelectorAll('[data-jump-tab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        setSupplyOpsTab(btn.dataset.jumpTab);
      });
    });

    contentEl.querySelectorAll('[data-remove-custom]').forEach((btn) => {
      btn.addEventListener('click', () => {
        removeCustomChecklistItem(btn.dataset.removeCustom);
      });
    });

    const addForm = contentEl.querySelector('#ops-add-task-form');
    if (addForm) {
      addForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const input = contentEl.querySelector('#ops-custom-task-input');
        const sel = contentEl.querySelector('#ops-custom-task-channel');
        if (input && input.value.trim()) {
          addCustomChecklistItem(input.value, sel ? sel.value : 'Foundation');
        }
      });
    }
  }

  function renderSkuMatrixView(snap) {
    const query = skuSearchQuery.trim().toLowerCase();
    const filteredProducts = PRODUCTS.filter((p) => {
      if (!query) return true;
      const cfg = snap.skuConfigs[p.id];
      return (
        p.title.toLowerCase().includes(query) ||
        p.category.toLowerCase().includes(query) ||
        (cfg?.skuPrefix || '').toLowerCase().includes(query) ||
        (cfg?.primaryProvider || '').toLowerCase().includes(query)
      );
    });

    const rowsHtml = filteredProducts
      .map((product) => {
        const cfg = snap.skuConfigs[product.id];
        const profile = DEFAULT_SKU_PROFILES[product.id];
        const slaRisk = cfg.channels.tiktok && cfg.prodDaysMax > 3;

        return `
          <div class="gs-ops__sku-card" data-product-id="${product.id}">
            <div class="gs-ops__sku-head">
              <div class="gs-ops__sku-ident">
                <img
                  src="${webPhoto(product.cardPrimaryShot)}"
                  alt="${escapeHtml(product.title)}"
                  class="gs-ops__sku-thumb"
                  loading="lazy"
                />
                <div class="gs-ops__sku-titles">
                  <div class="gs-ops__sku-name">${escapeHtml(product.title)}</div>
                  <div class="gs-ops__sku-meta">
                    <span>${escapeHtml(product.category)}</span>
                    <span aria-hidden="true">Â·</span>
                    <span>${escapeHtml(product.sizes.join(' / '))}</span>
                    <span aria-hidden="true">Â·</span>
                    <span>${escapeHtml(profile.productionMethod)}</span>
                  </div>
                </div>
              </div>

              <div class="gs-ops__sku-head-right">
                <span class="gs-ops__sla-tag ${slaRisk ? 'is-warn' : 'is-nominal'}">
                  ${slaRisk ? `Watch TikTok SLA (${cfg.prodDaysMin}â€“${cfg.prodDaysMax}d)` : `Dispatch ${cfg.prodDaysMin}â€“${cfg.prodDaysMax}d`}
                </span>
                <button type="button" class="gs-ops__inline-btn" data-inspect-product="${product.id}">
                  Inspect Angles
                </button>
              </div>
            </div>

            <div class="gs-ops__sku-grid">
              <label class="gs-ops__field">
                <span class="gs-ops__field-label">CANONICAL SKU</span>
                <input
                  type="text"
                  class="gs-ops__input gs-ops__input--mono"
                  data-sku-field="skuPrefix"
                  data-pid="${product.id}"
                  value="${escapeHtml(cfg.skuPrefix)}"
                />
              </label>

              <label class="gs-ops__field">
                <span class="gs-ops__field-label">PRIMARY PROVIDER</span>
                <select class="gs-ops__select" data-sku-field="primaryProvider" data-pid="${product.id}">
                  ${PROVIDERS.filter((pr) => pr !== 'None')
                    .map(
                      (pr) =>
                        `<option value="${escapeHtml(pr)}" ${cfg.primaryProvider === pr ? 'selected' : ''}>${escapeHtml(pr)}</option>`
                    )
                    .join('')}
                </select>
              </label>

              <label class="gs-ops__field">
                <span class="gs-ops__field-label">BACKUP PROVIDER</span>
                <select class="gs-ops__select" data-sku-field="backupProvider" data-pid="${product.id}">
                  ${PROVIDERS.map(
                    (pr) =>
                      `<option value="${escapeHtml(pr)}" ${cfg.backupProvider === pr ? 'selected' : ''}>${escapeHtml(pr)}</option>`
                  ).join('')}
                </select>
              </label>

              <label class="gs-ops__field">
                <span class="gs-ops__field-label">STOCK BUFFER (QTY)</span>
                <input
                  type="number"
                  min="0"
                  step="1"
                  class="gs-ops__input gs-ops__input--mono"
                  data-sku-field="stockBuffer"
                  data-pid="${product.id}"
                  value="${cfg.stockBuffer}"
                />
              </label>
            </div>

            <div class="gs-ops__sku-spec-line">
              <span class="gs-ops__spec-k">PRINT FILE:</span>
              <span class="gs-ops__spec-v">${escapeHtml(profile.printFileSpec)}</span>
              <span class="gs-ops__spec-sep" aria-hidden="true">Â·</span>
              <span class="gs-ops__spec-v">${escapeHtml(profile.slaAdvisory)}</span>
            </div>

            <div class="gs-ops__sku-toggles">
              <label class="gs-ops__mini-check">
                <input type="checkbox" data-sku-bool="printFileReady" data-pid="${product.id}" ${cfg.printFileReady ? 'checked' : ''} />
                <span>Print File Ready (300 DPI / .DST)</span>
              </label>
              <label class="gs-ops__mini-check">
                <input type="checkbox" data-sku-bool="sampleOrdered" data-pid="${product.id}" ${cfg.sampleOrdered ? 'checked' : ''} />
                <span>Sample Verified</span>
              </label>
              <label class="gs-ops__mini-check">
                <input type="checkbox" data-sku-bool="etsyPartnerDisclosed" data-pid="${product.id}" ${cfg.etsyPartnerDisclosed ? 'checked' : ''} />
                <span>Etsy Partner Disclosed</span>
              </label>

              <div class="gs-ops__channel-switches" role="group" aria-label="Enabled sales and fulfillment channels">
                ${['printify', 'printful', 'tiktok', 'etsy']
                  .map((chKey) => {
                    const active = Boolean(cfg.channels[chKey]);
                    const labelMap = {
                      printify: 'Printify',
                      printful: 'Printful',
                      tiktok: 'TikTok',
                      etsy: 'Etsy',
                    };
                    return `
                      <button
                        type="button"
                        class="gs-ops__ch-toggle ${active ? 'is-on' : ''}"
                        data-sku-channel="${chKey}"
                        data-pid="${product.id}"
                        aria-pressed="${active ? 'true' : 'false'}"
                      >${labelMap[chKey]}: ${active ? 'ON' : 'OFF'}</button>
                    `;
                  })
                  .join('')}
              </div>
            </div>
          </div>
        `;
      })
      .join('');

    contentEl.innerHTML = `
      <section class="gs-ops__section">
        <div class="gs-ops__section-head">
          <div>
            <h2 class="gs-ops__h2">SKU &amp; Print Provider Matrix</h2>
            <p class="gs-ops__lead">Map all 8 Gemini Supply pieces to unified SKU codes, primary/backup POD partners, print files, and channel toggles.</p>
          </div>
          <div class="gs-ops__search-wrap">
            <input
              type="search"
              id="ops-sku-search"
              class="gs-ops__input"
              placeholder="Filter by name, SKU, or provider..."
              value="${escapeHtml(skuSearchQuery)}"
              aria-label="Filter SKUs"
            />
          </div>
        </div>

        <div class="gs-ops__sku-list">
          ${rowsHtml || '<p class="gs-ops__empty-msg">No products match your filter.</p>'}
        </div>
      </section>
    `;

    const searchInput = contentEl.querySelector('#ops-sku-search');
    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        skuSearchQuery = e.target.value;
        renderSkuMatrixView(getSupplyOpsSnapshot());
        const nextSearch = contentEl.querySelector('#ops-sku-search');
        if (nextSearch) {
          nextSearch.focus();
          nextSearch.setSelectionRange(nextSearch.value.length, nextSearch.value.length);
        }
      });
    }

    contentEl.querySelectorAll('[data-inspect-product]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const pid = btn.dataset.inspectProduct;
        const prod = PRODUCTS_BY_ID[pid];
        closeSupplyOps(true);
        openProductStage(pid, prod?.cardPrimaryShot || null, IS_SCREENSHOT_MODE || prefersReducedMotion());
      });
    });

    contentEl.querySelectorAll('[data-sku-field]').forEach((el) => {
      const eventName = el.tagName === 'SELECT' ? 'change' : 'change';
      el.addEventListener(eventName, () => {
        const pid = el.dataset.pid;
        const field = el.dataset.skuField;
        const val = el.type === 'number' ? Math.max(0, Number(el.value) || 0) : el.value.trim();
        updateSkuConfig(pid, { [field]: val });
      });
    });

    contentEl.querySelectorAll('[data-sku-bool]').forEach((el) => {
      el.addEventListener('change', () => {
        updateSkuConfig(el.dataset.pid, { [el.dataset.skuBool]: el.checked });
      });
    });

    contentEl.querySelectorAll('[data-sku-channel]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const pid = btn.dataset.pid;
        const ch = btn.dataset.skuChannel;
        const current = getSupplyOpsSnapshot().skuConfigs[pid];
        if (!current) return;
        updateSkuConfig(pid, {
          channels: {
            [ch]: !current.channels[ch],
          },
        });
      });
    });
  }

  function renderMarginsView(snap) {
    const ms = snap.marginSettings;
    const isUsd = ms.currency === 'USD';
    const rate = isUsd ? Number(ms.gbpToUsd) || 1.27 : 1;

    const tableRows = PRODUCTS.map((product) => {
      const cfg = snap.skuConfigs[product.id];
      const econ = calculateUnitEconomics(cfg, ms);
      const displayRetail = (cfg.retailPriceGbp * rate).toFixed(2);
      const displayCost = (cfg.unitCostGbp * rate).toFixed(2);
      const totalFees = econ.platformFeeGbp + econ.paymentFeeGbp + econ.affiliateFeeGbp;

      return `
        <tr>
          <td class="gs-ops__td-product">
            <div class="gs-ops__td-title">${escapeHtml(product.title)}</div>
            <div class="gs-ops__td-sub">${escapeHtml(cfg.skuPrefix)} Â· ${escapeHtml(cfg.primaryProvider)}</div>
          </td>
          <td class="gs-ops__td-num">
            <input
              type="number"
              min="0"
              step="0.5"
              class="gs-ops__table-input"
              data-econ-field="retailPriceGbp"
              data-pid="${product.id}"
              value="${displayRetail}"
              aria-label="Retail price for ${escapeHtml(product.title)}"
            />
          </td>
          <td class="gs-ops__td-num">
            <input
              type="number"
              min="0"
              step="0.5"
              class="gs-ops__table-input"
              data-econ-field="unitCostGbp"
              data-pid="${product.id}"
              value="${displayCost}"
              aria-label="Fulfillment cost for ${escapeHtml(product.title)}"
            />
          </td>
          <td class="gs-ops__td-num">${formatCurrency(totalFees, ms)}</td>
          <td class="gs-ops__td-num ${econ.netProfitGbp <= 0 ? 'is-loss' : ''}">${formatCurrency(econ.netProfitGbp, ms)}</td>
          <td class="gs-ops__td-num">${econ.netMarginPct.toFixed(1)}%</td>
          <td class="gs-ops__td-num">${econ.breakEvenRoas > 0 ? `${econ.breakEvenRoas.toFixed(2)}x` : 'â€”'}</td>
          <td class="gs-ops__td-status">
            <span class="gs-ops__status-label is-${econ.status.toLowerCase()}">${econ.status}</span>
          </td>
        </tr>
      `;
    }).join('');

    contentEl.innerHTML = `
      <section class="gs-ops__section">
        <div class="gs-ops__section-head">
          <div>
            <h2 class="gs-ops__h2">Margin &amp; Platform Fee Engine</h2>
            <p class="gs-ops__lead">Model real take-home profit after Printify/Printful blank + shipping costs, TikTok referral + creator commissions, or Etsy fees.</p>
          </div>

          <div class="gs-ops__seg-group" role="group" aria-label="Currency toggle">
            <button type="button" class="gs-ops__seg-btn ${ms.currency === 'GBP' ? 'is-active' : ''}" data-currency="GBP">GBP Â£</button>
            <button type="button" class="gs-ops__seg-btn ${ms.currency === 'USD' ? 'is-active' : ''}" data-currency="USD">USD $</button>
          </div>
        </div>

        <div class="gs-ops__controls-strip">
          <div class="gs-ops__field">
            <span class="gs-ops__field-label">CHANNEL FEE MODEL</span>
            <div class="gs-ops__seg-group">
              <button type="button" class="gs-ops__seg-btn ${ms.channel === 'tiktok' ? 'is-active' : ''}" data-econ-channel="tiktok">TikTok Shop</button>
              <button type="button" class="gs-ops__seg-btn ${ms.channel === 'etsy' ? 'is-active' : ''}" data-econ-channel="etsy">Etsy</button>
              <button type="button" class="gs-ops__seg-btn ${ms.channel === 'direct' ? 'is-active' : ''}" data-econ-channel="direct">Direct</button>
            </div>
          </div>

          <label class="gs-ops__field">
            <span class="gs-ops__field-label">BUYER SHIPPING CHARGED (${isUsd ? 'USD' : 'GBP'})</span>
            <input
              type="number"
              min="0"
              step="0.5"
              class="gs-ops__input gs-ops__input--mono"
              id="ops-buyer-shipping"
              value="${(ms.buyerShippingGbp * rate).toFixed(2)}"
            />
          </label>

          ${
            ms.channel === 'tiktok'
              ? `
            <label class="gs-ops__field">
              <span class="gs-ops__field-label">TIKTOK PLATFORM FEE (%)</span>
              <input type="number" min="0" max="30" step="0.5" class="gs-ops__input gs-ops__input--mono" id="ops-tiktok-fee" value="${ms.tiktokFeePct}" />
            </label>
            <label class="gs-ops__field">
              <span class="gs-ops__field-label">CREATOR AFFILIATE (%)</span>
              <input type="number" min="0" max="40" step="1" class="gs-ops__input gs-ops__input--mono" id="ops-tiktok-aff" value="${ms.tiktokAffiliatePct}" />
            </label>
          `
              : ''
          }

          ${
            ms.channel === 'etsy'
              ? `
            <label class="gs-ops__field">
              <span class="gs-ops__field-label">ETSY OFFSITE ADS (+15%)</span>
              <button type="button" id="ops-etsy-ads-btn" class="gs-ops__ch-toggle ${ms.includeEtsyOffsiteAds ? 'is-on' : ''}">
                ${ms.includeEtsyOffsiteAds ? 'Enabled (6.5% + 15%)' : 'Off (Standard 6.5% + 4%)'}
              </button>
            </label>
          `
              : ''
          }

          <label class="gs-ops__field">
            <span class="gs-ops__field-label">TARGET MARGIN FLOOR (%)</span>
            <input type="number" min="0" max="80" step="1" class="gs-ops__input gs-ops__input--mono" id="ops-target-margin" value="${ms.targetMarginPct}" />
          </label>
        </div>

        <div class="gs-ops__table-wrap">
          <table class="gs-ops__table">
            <thead>
              <tr>
                <th>Product / SKU</th>
                <th class="is-right">Retail (${isUsd ? '$' : 'Â£'})</th>
                <th class="is-right">POD + Ship (${isUsd ? '$' : 'Â£'})</th>
                <th class="is-right">Fees</th>
                <th class="is-right">Net Profit</th>
                <th class="is-right">Margin</th>
                <th class="is-right">Max ROAS</th>
                <th class="is-right">Status</th>
              </tr>
            </thead>
            <tbody>
              ${tableRows}
            </tbody>
          </table>
        </div>
      </section>
    `;

    contentEl.querySelectorAll('[data-currency]').forEach((btn) => {
      btn.addEventListener('click', () => {
        updateMarginSettings({ currency: btn.dataset.currency });
      });
    });

    contentEl.querySelectorAll('[data-econ-channel]').forEach((btn) => {
      btn.addEventListener('click', () => {
        updateMarginSettings({ channel: btn.dataset.econChannel });
      });
    });

    const buyerShipInput = contentEl.querySelector('#ops-buyer-shipping');
    if (buyerShipInput) {
      buyerShipInput.addEventListener('change', () => {
        const raw = Math.max(0, Number(buyerShipInput.value) || 0);
        updateMarginSettings({ buyerShippingGbp: raw / rate });
      });
    }

    const ttFeeInput = contentEl.querySelector('#ops-tiktok-fee');
    if (ttFeeInput) {
      ttFeeInput.addEventListener('change', () => {
        updateMarginSettings({ tiktokFeePct: Math.max(0, Number(ttFeeInput.value) || 0) });
      });
    }

    const ttAffInput = contentEl.querySelector('#ops-tiktok-aff');
    if (ttAffInput) {
      ttAffInput.addEventListener('change', () => {
        updateMarginSettings({ tiktokAffiliatePct: Math.max(0, Number(ttAffInput.value) || 0) });
      });
    }

    const etsyAdsBtn = contentEl.querySelector('#ops-etsy-ads-btn');
    if (etsyAdsBtn) {
      etsyAdsBtn.addEventListener('click', () => {
        updateMarginSettings({ includeEtsyOffsiteAds: !ms.includeEtsyOffsiteAds });
      });
    }

    const targetMarginInput = contentEl.querySelector('#ops-target-margin');
    if (targetMarginInput) {
      targetMarginInput.addEventListener('change', () => {
        updateMarginSettings({ targetMarginPct: Math.max(0, Number(targetMarginInput.value) || 0) });
      });
    }

    contentEl.querySelectorAll('[data-econ-field]').forEach((input) => {
      input.addEventListener('change', () => {
        const pid = input.dataset.pid;
        const field = input.dataset.econField;
        const val = Math.max(0, Number(input.value) || 0);
        updateSkuConfig(pid, { [field]: val / rate });
      });
    });
  }

  function renderExportView(snap) {
    const audit = runPreflightAudit(snap);

    const issuesHtml = audit.issues
      .map(
        (issue) => `
          <div class="gs-ops__audit-row is-issue">
            <div class="gs-ops__audit-main">
              <div class="gs-ops__audit-kicker">${escapeHtml(issue.severity)} Â· ${escapeHtml(issue.area)}</div>
              <div class="gs-ops__audit-msg">${escapeHtml(issue.message)}</div>
            </div>
            ${
              issue.jumpTab
                ? `<button type="button" class="gs-ops__inline-btn" data-jump-tab="${escapeHtml(issue.jumpTab)}">Resolve â†’</button>`
                : ''
            }
          </div>
        `
      )
      .join('');

    const passesHtml = audit.passes
      .map(
        (pass) => `
          <div class="gs-ops__audit-row is-pass">
            <div class="gs-ops__audit-main">
              <div class="gs-ops__audit-kicker">Verified Â· ${escapeHtml(pass.area)}</div>
              <div class="gs-ops__audit-msg">${escapeHtml(pass.message)}</div>
            </div>
          </div>
        `
      )
      .join('');

    const policyRowsHtml = CHANNEL_POLICY_SUMMARY.map(
      (p) => `
        <div class="gs-ops__policy-cell">
          <div class="gs-ops__policy-name">${escapeHtml(p.channel)}</div>
          <div class="gs-ops__policy-role">${escapeHtml(p.role)}</div>
          <div class="gs-ops__policy-meta">SLA: ${escapeHtml(p.dispatchWindow)}</div>
          <p class="gs-ops__policy-note">${escapeHtml(p.keyWatchout)}</p>
        </div>
      `
    ).join('');

    contentEl.innerHTML = `
      <section class="gs-ops__section">
        <div class="gs-ops__section-head">
          <div>
            <h2 class="gs-ops__h2">Channel Sync &amp; Bulk Export Pack</h2>
            <p class="gs-ops__lead">Run a live readiness audit across your catalog and export channel-ready CSVs and routing manifests.</p>
          </div>
          <div class="gs-ops__export-reset">
            ${
              resetConfirmArmed
                ? `
                  <button type="button" id="ops-reset-confirm" class="gs-ops__inline-btn is-danger">Confirm Reset</button>
                  <button type="button" id="ops-reset-cancel" class="gs-ops__inline-btn">Cancel</button>
                `
                : `<button type="button" id="ops-reset-arm" class="gs-ops__inline-btn">Reset Ops Data</button>`
            }
          </div>
        </div>

        <div class="gs-ops__export-grid">
          <div class="gs-ops__export-card">
            <div class="gs-ops__export-title">Etsy Bulk Listing CSV</div>
            <p class="gs-ops__export-desc">Includes titles, descriptions, 13 search tags, variation SKUs, processing profiles, and Production Partner disclosure state.</p>
            <button type="button" id="ops-dl-etsy" class="gs-ops__btn-solid">Download Etsy CSV</button>
          </div>

          <div class="gs-ops__export-card">
            <div class="gs-ops__export-title">TikTok Shop SKU Template CSV</div>
            <p class="gs-ops__export-desc">Expanded variant-level rows (GS-01-SW-S, M, L, XL) with weights, categories, stock buffers, and handling SLAs.</p>
            <button type="button" id="ops-dl-tiktok" class="gs-ops__btn-solid">Download TikTok CSV</button>
          </div>

          <div class="gs-ops__export-card">
            <div class="gs-ops__export-title">Printify &amp; Printful Routing JSON</div>
            <p class="gs-ops__export-desc">Canonical SKU mapping connecting primary and backup POD providers, DPI print specs, and target unit economics.</p>
            <button type="button" id="ops-dl-routing" class="gs-ops__btn-solid">Download Routing JSON</button>
          </div>
        </div>

        ${exportNotice ? `<div class="gs-ops__notice" role="status">${escapeHtml(exportNotice)}</div>` : ''}

        <div class="gs-ops__subblock">
          <h3 class="gs-ops__h3">Live Preflight Audit (${audit.issues.length} Action Items Â· ${audit.passes.length} Verified)</h3>
          <div class="gs-ops__audit-list">
            ${issuesHtml}
            ${passesHtml}
          </div>
        </div>

        <div class="gs-ops__subblock">
          <h3 class="gs-ops__h3">Platform Rules &amp; Dispatch Cheat Sheet</h3>
          <div class="gs-ops__policy-grid">
            ${policyRowsHtml}
          </div>
        </div>
      </section>
    `;

    contentEl.querySelectorAll('[data-jump-tab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        setSupplyOpsTab(btn.dataset.jumpTab);
      });
    });

    const dlEtsy = contentEl.querySelector('#ops-dl-etsy');
    if (dlEtsy) {
      dlEtsy.addEventListener('click', () => {
        downloadTextFile('gemini-supply-etsy-listings.csv', buildEtsyCsv(getSupplyOpsSnapshot()), 'text/csv;charset=utf-8');
        exportNotice = 'Exported gemini-supply-etsy-listings.csv (8 listings with 13 tags & partner status).';
        renderExportView(getSupplyOpsSnapshot());
      });
    }

    const dlTikTok = contentEl.querySelector('#ops-dl-tiktok');
    if (dlTikTok) {
      dlTikTok.addEventListener('click', () => {
        downloadTextFile('gemini-supply-tiktok-skus.csv', buildTikTokCsv(getSupplyOpsSnapshot()), 'text/csv;charset=utf-8');
        exportNotice = 'Exported gemini-supply-tiktok-skus.csv (all enabled size variants & handling SLAs).';
        renderExportView(getSupplyOpsSnapshot());
      });
    }

    const dlRouting = contentEl.querySelector('#ops-dl-routing');
    if (dlRouting) {
      dlRouting.addEventListener('click', () => {
        downloadTextFile('gemini-supply-pod-routing.json', buildProviderRoutingJson(getSupplyOpsSnapshot()), 'application/json;charset=utf-8');
        exportNotice = 'Exported gemini-supply-pod-routing.json (Printify/Printful SKU routing manifest).';
        renderExportView(getSupplyOpsSnapshot());
      });
    }

    const armBtn = contentEl.querySelector('#ops-reset-arm');
    if (armBtn) {
      armBtn.addEventListener('click', () => {
        resetConfirmArmed = true;
        renderExportView(getSupplyOpsSnapshot());
      });
    }

    const cancelBtn = contentEl.querySelector('#ops-reset-cancel');
    if (cancelBtn) {
      cancelBtn.addEventListener('click', () => {
        resetConfirmArmed = false;
        renderExportView(getSupplyOpsSnapshot());
      });
    }

    const confirmBtn = contentEl.querySelector('#ops-reset-confirm');
    if (confirmBtn) {
      confirmBtn.addEventListener('click', () => {
        resetConfirmArmed = false;
        exportNotice = 'Supply Ops configuration restored to default Gemini Supply baseline.';
        resetSupplyOpsState();
      });
    }
  }

  function render(snap) {
    navBtns.forEach((btn) => {
      const active = btn.dataset.tab === snap.activeTab;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-current', active ? 'page' : 'false');
    });
    if (crumbActiveEl) {
      crumbActiveEl.textContent = TAB_TITLES[snap.activeTab] || 'Launch Checklist';
    }
    renderSidebarSummary(snap);

    if (snap.activeTab === 'checklist') {
      renderChecklistView(snap);
    } else if (snap.activeTab === 'skus') {
      renderSkuMatrixView(snap);
    } else if (snap.activeTab === 'margins') {
      renderMarginsView(snap);
    } else {
      renderExportView(snap);
    }
  }

  function applyVisibility({ open, instant }) {
    const useInstant = Boolean(instant || IS_SCREENSHOT_MODE || prefersReducedMotion());
    overlayEl.classList.toggle('is-instant', useInstant);

    if (open) {
      lastFocusedEl = document.activeElement instanceof HTMLElement ? document.activeElement : null;
      overlayEl.setAttribute('aria-hidden', 'false');
      if (!useInstant) {
        overlayEl.classList.remove('is-open');
        void overlayEl.offsetWidth;
      }
      overlayEl.classList.add('is-open');
      onLockScroll?.(true);
      if (!IS_SCREENSHOT_MODE && closeBtn) {
        closeBtn.focus({ preventScroll: true });
      }
    } else {
      overlayEl.classList.remove('is-open');
      overlayEl.setAttribute('aria-hidden', 'true');
      onLockScroll?.(false);
      if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
        lastFocusedEl.focus({ preventScroll: true });
        lastFocusedEl = null;
      }
    }
  }

  navBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      exportNotice = '';
      resetConfirmArmed = false;
      setSupplyOpsTab(btn.dataset.tab);
    });
  });

  if (auditJumpBtn) {
    auditJumpBtn.addEventListener('click', () => {
      exportNotice = '';
      setSupplyOpsTab('export');
    });
  }

  if (closeBtn) {
    closeBtn.addEventListener('click', () => {
      closeSupplyOps(IS_SCREENSHOT_MODE || prefersReducedMotion());
    });
  }

  function onKeyDown(e) {
    if (!isSupplyOpsOpen()) return;
    if (e.key === 'Escape') {
      e.preventDefault();
      e.stopPropagation();
      closeSupplyOps(true);
    }
  }

  window.addEventListener('keydown', onKeyDown);

  const unsubStore = subscribeSupplyOps(render);
  const unsubModal = subscribeSupplyOpsModal(applyVisibility);

  if (isSupplyOpsOpen()) {
    applyVisibility({ open: true, instant: true });
  }

  return {
    destroy() {
      unsubStore();
      unsubModal();
      window.removeEventListener('keydown', onKeyDown);
    },
  };
}






