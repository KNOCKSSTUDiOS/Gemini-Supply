$modalPath = "src\ui\supplyOpsModal.js"
$code = Get-Content $modalPath -Raw
$marker = "KS_ALWAYS_ICON_V3"
if ($code -notmatch [regex]::Escape($marker)) {
  $alwaysBlock = @"
/* $marker */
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
"@
  Set-Content -Path $modalPath -Value ($alwaysBlock + "`r`n" + $code) -Encoding UTF8
}
