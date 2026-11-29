$modalPath = "C:\KNOCKSSTUDiOS\GEMINI-SUPPLY\src\ui\supplyOpsModal.js"
$code = Get-Content $modalPath -Raw
$marker = "KS_STOREFRONT_INAPP_V2"
if ($code -notmatch [regex]::Escape($marker)) {
  $inAppSnippet = @"
  function ensureInAppHub(mode) {
    let drawer = document.getElementById('KS_INAPP_DRAWER_V2');
    if (!drawer) {
      drawer = document.createElement('div');
      drawer.id = 'KS_INAPP_DRAWER_V2';
      drawer.style.cssText = 'position:fixed;left:16px;bottom:64px;width:min(440px,calc(100vw - 32px));max-height:70vh;overflow:auto;z-index:99999;background:#0B0B0D;border:1px solid #D9162E;border-radius:12px;padding:14px;color:#F4F4F6;font-family:sans-serif;box-shadow:0 12px 32px rgba(0,0,0,0.75);';
      document.body.appendChild(drawer);
    }
    const key = 'knocks_custom_gallery_v1';
    let items = [];
    try { items = JSON.parse(localStorage.getItem(key) || '[]'); } catch { items = []; }
    if (!Array.isArray(items) || items.length === 0) {
      items = [{ id: 'ks-1', title: 'KS Emblem Drop', engine: 'KREA', notes: 'STORIES BEYOND REALITY' }];
    }
    drawer.style.display = 'block';
    drawer.innerHTML = '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;"><div style="display:flex;align-items:center;gap:8px;"><img src="/knocks-supply-icon.jpg" alt="KS" style="width:32px;height:32px;object-fit:cover;border-radius:6px;border:1px solid #D9162E;" /><strong>' + (mode || '07 GALLERY') + '</strong></div><button type="button" id="ks-drawer-close" style="padding:4px 8px;border-radius:6px;border:1px solid #3F3F46;background:#18181B;color:#FFF;cursor:pointer;">X</button></div><div style="display:flex;gap:6px;margin-bottom:10px;"><input id="ks-new-item-title" type="text" placeholder="Add item title..." style="flex:1;padding:6px 8px;border-radius:6px;border:1px solid #27272A;background:#141418;color:#FFF;font-size:12px;" /><button type="button" id="ks-new-item-add" style="padding:6px 10px;border-radius:6px;border:none;background:#22C55E;color:#050505;font-weight:700;font-size:12px;cursor:pointer;">Save</button></div><div style="display:flex;flex-direction:column;gap:8px;">' + items.map((x) => '<div style="padding:8px;border:1px solid #27272A;border-radius:8px;background:#141418;font-size:12px;"><strong>' + (x.title || '') + '</strong> <span style="color:#FF1E56;">[' + (x.engine || mode || 'KS') + ']</span><div style="color:#A1A1AA;">' + (x.notes || '') + '</div></div>').join('') + '</div>';
    drawer.querySelector('#ks-drawer-close')?.addEventListener('click', () => { drawer.style.display = 'none'; });
    drawer.querySelector('#ks-new-item-add')?.addEventListener('click', () => {
      const inp = drawer.querySelector('#ks-new-item-title');
      const val = (inp?.value || '').trim();
      if (!val) return;
      items.unshift({ id: 'ks-' + Date.now(), title: val, engine: mode || 'KS', notes: 'Saved locally' });
      try { localStorage.setItem(key, JSON.stringify(items)); } catch {}
      ensureInAppHub(mode);
    });
  }
  function mountStorefrontBar() {
    if (document.getElementById('KS_STOREFRONT_BAR_V1')) return;
    const bar = document.createElement('div');
    bar.id = 'KS_STOREFRONT_BAR_V1';
    bar.style.cssText = 'position:fixed;left:16px;bottom:16px;z-index:99999;display:flex;align-items:center;gap:8px;padding:8px 10px;background:rgba(11,11,13,0.96);border:1px solid #D9162E;border-radius:10px;color:#F4F4F6;font-family:sans-serif;';
    bar.innerHTML = '<img src="/knocks-supply-icon.jpg" alt="KS Logo" style="width:36px;height:36px;object-fit:cover;border-radius:6px;border:1px solid #D9162E;" /><button type="button" id="ks-btn-ops" style="padding:6px 10px;border-radius:6px;border:1px solid #3F3F46;background:#18181B;color:#FFF;font-weight:700;font-size:12px;cursor:pointer;">Supply Ops</button><button type="button" id="ks-btn-gal" style="padding:6px 10px;border-radius:6px;border:1px solid #D9162E;background:#D9162E;color:#FFF;font-weight:700;font-size:12px;cursor:pointer;">07 Gallery</button><button type="button" id="ks-btn-krea" style="padding:6px 10px;border-radius:6px;border:1px solid #3F3F46;background:#18181B;color:#FFF;font-weight:700;font-size:12px;cursor:pointer;">KREA</button><button type="button" id="ks-btn-nano" style="padding:6px 10px;border-radius:6px;border:1px solid #3F3F46;background:#18181B;color:#FFF;font-weight:700;font-size:12px;cursor:pointer;">NANO</button><button type="button" id="ks-btn-social" style="padding:6px 10px;border-radius:6px;border:1px solid #3F3F46;background:#18181B;color:#FFF;font-weight:700;font-size:12px;cursor:pointer;">Social</button>';
    document.body.appendChild(bar);
    bar.querySelector('#ks-btn-ops')?.addEventListener('click', () => {
      const modal = document.getElementById('supply-ops-modal');
      if (modal) { modal.setAttribute('aria-hidden', 'false'); modal.classList.add('is-open'); }
      else ensureInAppHub('SUPPLY OPS');
    });
    bar.querySelector('#ks-btn-gal')?.addEventListener('click', () => ensureInAppHub('07 GALLERY'));
    bar.querySelector('#ks-btn-krea')?.addEventListener('click', () => ensureInAppHub('KREA'));
    bar.querySelector('#ks-btn-nano')?.addEventListener('click', () => ensureInAppHub('NANO'));
    bar.querySelector('#ks-btn-social')?.addEventListener('click', () => ensureInAppHub('SOCIAL'));
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mountStorefrontBar, { once: true });
  } else {
    mountStorefrontBar();
  }
"@
  $code = $inAppSnippet + "`r`n/* " + $marker + " */`r`n" + ($code -replace "window\.open\([^\)]*\);", "ensureInAppHub('STUDIO');")
  Set-Content -Path $modalPath -Value $code -Encoding UTF8
}
