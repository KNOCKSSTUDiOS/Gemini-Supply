$modalPath = "C:\KNOCKSSTUDiOS\GEMINI-SUPPLY\src\ui\supplyOpsModal.js"
$code = Get-Content $modalPath -Raw
$marker = "Custom Gallery · Engines, Social & Network"
if ($code -notmatch [regex]::Escape($marker)) {
$patch = @"
const logoImg = document.createElement('img');
logoImg.src = '/knocks-supply-icon.jpg';
logoImg.alt = 'KS Emblem';
logoImg.style.cssText = 'width:28px;height:28px;object-fit:cover;border-radius:6px;border:1px solid #D9162E;margin-right:8px;vertical-align:middle;';
if (navContainer && !navContainer.querySelector('#gs-ks-logo')) {
logoImg.id = 'gs-ks-logo';
navContainer.prepend(logoImg);
}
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
  if (crumbActiveEl) crumbActiveEl.textContent = '$marker';
  contentEl.innerHTML = '<div style="padding:14px;background:#0B0B0D;border:1px solid #D9162E;border-radius:10px;margin-bottom:14px;color:#F4F4F6;"><div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;"><div style="display:flex;align-items:center;gap:10px;"><img src="/knocks-supply-icon.jpg" alt="KS" style="width:42px;height:42px;object-fit:cover;border-radius:8px;border:1px solid #D9162E;" /><div><div style="font-size:11px;letter-spacing:0.1em;color:#D9162E;font-weight:700;">KNOCKSSTUD<span style="color:#FF1E56;">i</span>OS &middot; GALLERY &amp; ENGINE NETWORK</div><div style="font-size:15px;font-weight:800;">CUSTOM GALLERY CREATOR &amp; CONNECTIONS</div></div></div><div style="display:flex;gap:8px;flex-wrap:wrap;"><button type="button" id="gs-hub-krea" style="padding:7px 11px;border-radius:6px;border:1px solid #3F3F46;background:#18181B;color:#FFFFFF;font-weight:700;font-size:12px;cursor:pointer;">KREA Engine</button><button type="button" id="gs-hub-nano" style="padding:7px 11px;border-radius:6px;border:1px solid #3F3F46;background:#18181B;color:#FFFFFF;font-weight:700;font-size:12px;cursor:pointer;">NANO Engine</button><button type="button" id="gs-hub-social" style="padding:7px 11px;border-radius:6px;border:1px solid #D9162E;background:#D9162E;color:#FFFFFF;font-weight:700;font-size:12px;cursor:pointer;">Social Hub</button></div></div><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:8px;margin-top:12px;"><label style="font-size:11px;color:#A1A1AA;display:flex;flex-direction:column;gap:4px;">KREA Link<input id="gs-hub-url-krea" type="text" value="' + hubs.KREA + '" style="padding:6px 8px;border-radius:6px;border:1px solid #27272A;background:#141418;color:#F4F4F6;font-size:12px;" /></label><label style="font-size:11px;color:#A1A1AA;display:flex;flex-direction:column;gap:4px;">NANO Link<input id="gs-hub-url-nano" type="text" value="' + hubs.NANO + '" style="padding:6px 8px;border-radius:6px;border:1px solid #27272A;background:#141418;color:#F4F4F6;font-size:12px;" /></label><label style="font-size:11px;color:#A1A1AA;display:flex;flex-direction:column;gap:4px;">Social Link<input id="gs-hub-url-social" type="text" value="' + hubs.SOCIAL + '" style="padding:6px 8px;border-radius:6px;border:1px solid #27272A;background:#141418;color:#F4F4F6;font-size:12px;" /></label><label style="font-size:11px;color:#A1A1AA;display:flex;flex-direction:column;gap:4px;">Database / Network Target<input id="gs-hub-url-db" type="text" value="' + hubs.DB_ENDPOINT + '" style="padding:6px 8px;border-radius:6px;border:1px solid #27272A;background:#141418;color:#F4F4F6;font-size:12px;" /></label></div></div><div style="padding:14px;background:#0B0B0D;border:1px solid #27272A;border-radius:10px;margin-bottom:16px;color:#F4F4F6;"><div style="font-size:13px;font-weight:700;margin-bottom:10px;">Create Gallery Entry</div><div style="display:grid;grid-template-columns:2fr 1fr 1fr;gap:8px;margin-bottom:8px;"><input id="gs-gal-title" type="text" placeholder="Gallery item title" style="padding:8px;border-radius:6px;border:1px solid #27272A;background:#141418;color:#F4F4F6;font-size:12px;" /><input id="gs-gal-sku" type="text" placeholder="SKU (e.g. GS-01-SW)" style="padding:8px;border-radius:6px;border:1px solid #27272A;background:#141418;color:#F4F4F6;font-size:12px;" /><select id="gs-gal-engine" style="padding:8px;border-radius:6px;border:1px solid #27272A;background:#141418;color:#F4F4F6;font-size:12px;"><option value="KREA">KREA</option><option value="NANO">NANO</option><option value="SOCIAL">SOCIAL</option></select></div><div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:8px;"><input id="gs-gal-img" type="text" placeholder="Image URL or /knocks-supply-icon.jpg" value="/knocks-supply-icon.jpg" style="padding:8px;border-radius:6px;border:1px solid #27272A;background:#141418;color:#F4F4F6;font-size:12px;" /><input id="gs-gal-social" type="text" placeholder="Social or Engine URL" value="' + hubs.KREA + '" style="padding:8px;border-radius:6px;border:1px solid #27272A;background:#141418;color:#F4F4F6;font-size:12px;" /></div><textarea id="gs-gal-notes" rows="2" placeholder="Render notes, prompt, or channel routing notes..." style="width:100%;box-sizing:border-box;padding:8px;border-radius:6px;border:1px solid #27272A;background:#141418;color:#F4F4F6;font-size:12px;margin-bottom:8px;"></textarea><div style="display:flex;flex-wrap:wrap;align-items:center;gap:10px;"><button type="button" id="gs-gal-add" style="padding:8px 14px;border-radius:6px;border:none;background:#22C55E;color:#050505;font-weight:700;font-size:12px;cursor:pointer;">Add to Gallery</button><button type="button" id="gs-gal-export" style="padding:8px 12px;border-radius:6px;border:1px solid #3F3F46;background:#18181B;color:#FFFFFF;font-weight:700;font-size:12px;cursor:pointer;">Export JSON DB</button><span id="gs-gal-status" style="font-size:12px;color:#A1A1AA;">Items in DB: ' + items.length + '</span></div></div><div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:12px;">' + items.map((item) => '<div style="background:#0B0B0D;border:1px solid #27272A;border-radius:10px;padding:12px;display:flex;flex-direction:column;justify-content:space-between;gap:10px;color:#F4F4F6;"><div><img src="' + (item.imageUrl || '/knocks-supply-icon.jpg') + '" alt="' + item.title + '" style="width:100%;height:140px;object-fit:cover;border-radius:6px;margin-bottom:8px;background:#141418;" /><div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:4px;"><span style="font-family:monospace;font-size:11px;color:#A1A1AA;">' + (item.sku || 'CUSTOM') + '</span><span style="font-size:10px;font-weight:700;padding:2px 7px;border-radius:4px;background:#18181B;color:#FF1E56;border:1px solid #D9162E;">' + (item.engine || 'KREA') + '</span></div><div style="font-weight:700;font-size:14px;margin-bottom:4px;">' + item.title + '</div><div style="font-size:12px;color:#D4D4D8;">' + (item.notes || '') + '</div></div><div style="display:flex;gap:8px;"><button type="button" data-gal-launch="' + item.id + '" style="flex:1;padding:7px;border-radius:6px;border:1px solid #3F3F46;background:#18181B;color:#FFFFFF;font-weight:700;font-size:11px;cursor:pointer;">Connect</button><button type="button" data-gal-del="' + item.id + '" style="padding:7px 10px;border-radius:6px;border:1px solid #D9162E;background:transparent;color:#FF1E56;font-weight:700;font-size:11px;cursor:pointer;">Delete</button></div></div>').join('') + '</div>';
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
"@
$code = $code -replace "(const contentEl = overlayEl\.querySelector\('#ops-content-mount'\);)", ('$1' + "`r`n" + $patch)
Set-Content -Path $modalPath -Value $code -Encoding UTF8
}
