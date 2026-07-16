/* =========================================================
   VIŠNJA DEKORACIJE — prodavnica / upit / rezervacija
   ========================================================= */

const VDShop = (() => {
  const CART_KEY = 'vd_cart';

  function getCart(){
    try{ return JSON.parse(localStorage.getItem(CART_KEY)) || []; }
    catch(e){ return []; }
  }
  function setCart(items){
    localStorage.setItem(CART_KEY, JSON.stringify(items));
    window.dispatchEvent(new CustomEvent('vd-cart-change'));
  }
  function addToCart(id){
    const cart = getCart();
    if(!cart.includes(id)) cart.push(id);
    setCart(cart);
  }
  function removeFromCart(id){
    setCart(getCart().filter(x=>x!==id));
  }
  function findProduct(id){
    return VD_PRODUCTS.find(p=>p.id===id);
  }
  function money(n){
    return n.toLocaleString('sr-RS') + ' din';
  }

  /* ---------- product grid ---------- */
  function renderGrid(container, activeCat){
    container.innerHTML = '';
    const list = (!activeCat || activeCat==='sve') ? VD_PRODUCTS : VD_PRODUCTS.filter(p=>p.cat===activeCat);
    if(!list.length){
      container.innerHTML = `<p class="d-empty">Nema dekoracija u ovoj kategoriji trenutno.</p>`;
      return;
    }
    list.forEach((p,i)=>{
      const card = document.createElement('div');
      card.className = 'product-card reveal';
      card.style.setProperty('--i', i%6);
      const catLabel = (VD_CATEGORIES.find(c=>c.id===p.cat)||{}).label || '';
      card.innerHTML = `
        <div class="ph" data-label="${p.name}"></div>
        <div class="pc-body">
          <span class="pc-cat">${catLabel}</span>
          <h3 class="pc-name">${p.name}</h3>
          <p class="pc-desc">${p.short}</p>
          <div class="pc-foot">
            <span class="pc-price">${p.priceLabel}</span>
            <button type="button" class="pc-add" data-add="${p.id}" aria-label="Dodaj u upit">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 5v14M5 12h14"/></svg>
            </button>
          </div>
        </div>`;
      card.addEventListener('click', (e)=>{
        if(e.target.closest('[data-add]')) return;
        openModal(p.id);
      });
      card.querySelector('[data-add]').addEventListener('click', (e)=>{
        e.stopPropagation();
        addToCart(p.id);
        const btn = e.currentTarget;
        btn.classList.add('added');
        btn.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M20 6 9 17l-5-5"/></svg>`;
        setTimeout(()=>{ btn.classList.remove('added'); btn.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 5v14M5 12h14"/></svg>`; }, 1400);
        openDrawer();
      });
      container.appendChild(card);
      if('IntersectionObserver' in window){
        const io = new IntersectionObserver(es=>es.forEach(en=>{ if(en.isIntersecting){ en.target.classList.add('in'); io.unobserve(en.target);} }), {threshold:.1});
        io.observe(card);
      } else card.classList.add('in');
    });
  }

  /* ---------- modal ---------- */
  let modalOverlay, drawerOverlay;

  function ensureModal(){
    if(modalOverlay) return modalOverlay;
    modalOverlay = document.createElement('div');
    modalOverlay.className = 'modal-overlay';
    modalOverlay.innerHTML = `<div class="modal"></div>`;
    document.body.appendChild(modalOverlay);
    modalOverlay.addEventListener('click', (e)=>{ if(e.target===modalOverlay) closeModal(); });
    return modalOverlay;
  }
  function openModal(id){
    const p = findProduct(id);
    if(!p) return;
    ensureModal();
    const catLabel = (VD_CATEGORIES.find(c=>c.id===p.cat)||{}).label || '';
    modalOverlay.querySelector('.modal').innerHTML = `
      <div class="ph" data-label="${p.name}"></div>
      <div class="modal-body">
        <button type="button" class="modal-close" aria-label="Zatvori">✕</button>
        <span class="pc-cat">${catLabel}</span>
        <h3>${p.name}</h3>
        <div class="m-price">${p.priceLabel}</div>
        <p>${p.long}</p>
        <button type="button" class="btn btn-primary" data-modal-add="${p.id}">Dodaj u upit</button>
        <button type="button" class="btn btn-ghost" data-modal-close>Zatvori</button>
      </div>`;
    modalOverlay.querySelector('.modal-close').addEventListener('click', closeModal);
    modalOverlay.querySelector('[data-modal-close]').addEventListener('click', closeModal);
    modalOverlay.querySelector('[data-modal-add]').addEventListener('click', ()=>{
      addToCart(p.id);
      closeModal();
      openDrawer();
    });
    modalOverlay.classList.add('open');
    document.body.style.overflow = 'hidden';
  }
  function closeModal(){
    if(!modalOverlay) return;
    modalOverlay.classList.remove('open');
    document.body.style.overflow = '';
  }

  /* ---------- drawer (upit / rezervacija) ---------- */
  let selectedDate = null;

  function ensureDrawer(){
    if(drawerOverlay) return drawerOverlay;
    drawerOverlay = document.createElement('div');
    drawerOverlay.className = 'drawer-overlay';
    drawerOverlay.innerHTML = `
      <div class="drawer">
        <div class="drawer-head">
          <h3>Vaš upit</h3>
          <button type="button" class="icon-btn" data-drawer-close aria-label="Zatvori">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6 6 18M6 6l12 12"/></svg>
          </button>
        </div>
        <div class="drawer-body" data-drawer-body></div>
        <div class="drawer-foot" data-drawer-foot></div>
      </div>`;
    document.body.appendChild(drawerOverlay);
    drawerOverlay.addEventListener('click', (e)=>{ if(e.target===drawerOverlay) closeDrawer(); });
    drawerOverlay.querySelector('[data-drawer-close]').addEventListener('click', closeDrawer);
    window.addEventListener('vd-cart-change', ()=>{ if(drawerOverlay.classList.contains('open')) renderCartStep(); });
    return drawerOverlay;
  }

  function openDrawer(){
    ensureDrawer();
    renderCartStep();
    drawerOverlay.classList.add('open');
    document.body.style.overflow = 'hidden';
  }
  function closeDrawer(){
    if(!drawerOverlay) return;
    drawerOverlay.classList.remove('open');
    document.body.style.overflow = '';
  }

  function renderCartStep(){
    const body = drawerOverlay.querySelector('[data-drawer-body]');
    const foot = drawerOverlay.querySelector('[data-drawer-foot]');
    const cart = getCart().map(findProduct).filter(Boolean);
    drawerOverlay.querySelector('h3').textContent = 'Vaš upit';

    if(!cart.length){
      body.innerHTML = `<p class="d-empty">Vaš upit je trenutno prazan.<br>Dodajte dekoracije iz prodavnice koje vas zanimaju.</p>`;
      foot.innerHTML = `<a class="btn btn-ghost btn-block" href="shop.html">Pogledaj dekoracije</a>`;
      return;
    }
    body.innerHTML = cart.map(p => `
      <div class="d-item" data-row="${p.id}">
        <div class="ph" data-label=""></div>
        <div class="di-body">
          <b>${p.name}</b>
          <span>${p.priceLabel}</span>
        </div>
        <button type="button" class="di-x" data-remove="${p.id}" aria-label="Ukloni">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6 6 18M6 6l12 12"/></svg>
        </button>
      </div>`).join('');
    body.querySelectorAll('[data-remove]').forEach(btn=>{
      btn.addEventListener('click', ()=> removeFromCart(btn.dataset.remove));
    });

    const total = cart.reduce((s,p)=>s+p.price,0);
    foot.innerHTML = `
      <div class="d-total"><span>Okvirna vrednost</span><b>od ${money(total)}</b></div>
      <button type="button" class="btn btn-primary btn-block" data-go-book>Proveri dostupnost i pošalji upit</button>`;
    foot.querySelector('[data-go-book]').addEventListener('click', renderBookStep);
  }

  function renderBookStep(){
    const body = drawerOverlay.querySelector('[data-drawer-body]');
    const foot = drawerOverlay.querySelector('[data-drawer-foot]');
    drawerOverlay.querySelector('h3').textContent = 'Proverite termin';
    selectedDate = null;

    body.innerHTML = `
      <button type="button" class="btn btn-ghost btn-sm" data-back style="margin-bottom:18px;">← Nazad na upit</button>
      <p style="margin-bottom:14px;">Izaberite željeni datum proslave. Datumi obeleženi crvenom bojom su već zauzeti.</p>
      <div data-cal-mount></div>
      <div class="field" style="margin-top:20px;">
        <label for="f-name">Ime i prezime</label>
        <input id="f-name" type="text" placeholder="Vaše ime" required>
      </div>
      <div class="field">
        <label for="f-phone">Telefon</label>
        <input id="f-phone" type="tel" placeholder="06X XXX XXXX" required>
      </div>
      <div class="field">
        <label for="f-loc">Lokacija proslave</label>
        <input id="f-loc" type="text" placeholder="Adresa ili naziv sale, Beograd">
      </div>
      <div class="field">
        <label for="f-msg">Poruka (opciono)</label>
        <textarea id="f-msg" placeholder="Tema, broj gostiju, boje koje želite..."></textarea>
      </div>
      <div class="cal-status" data-cal-status style="display:none;"></div>
    `;
    const calMount = body.querySelector('[data-cal-mount]');
    const statusEl = body.querySelector('[data-cal-status]');
    const now = new Date();
    VDCal.renderMonth(calMount, {
      year: now.getFullYear(), month: now.getMonth(),
      selectable: true,
      onSelect: (dateStr)=>{
        selectedDate = dateStr;
        statusEl.style.display = 'block';
        statusEl.className = 'cal-status ok';
        const d = new Date(dateStr);
        statusEl.textContent = `✓ ${d.getDate()}.${d.getMonth()+1}.${d.getFullYear()}. je slobodan termin. Popunite podatke i pošaljite upit.`;
      }
    });
    body.querySelector('[data-back]').addEventListener('click', renderCartStep);

    foot.innerHTML = `<button type="button" class="btn btn-primary btn-block" data-submit>Pošalji upit putem WhatsApp-a</button>
      <p class="muted" style="font-size:.72rem;margin-top:12px;text-align:center;">Otvoriće se WhatsApp sa unapred pripremljenom porukom — ništa se ne šalje automatski bez vaše potvrde.</p>`;

    foot.querySelector('[data-submit]').addEventListener('click', ()=>{
      const name = body.querySelector('#f-name').value.trim();
      const phone = body.querySelector('#f-phone').value.trim();
      const loc = body.querySelector('#f-loc').value.trim();
      const msg = body.querySelector('#f-msg').value.trim();

      if(!name || !phone){ alert('Molimo unesite ime i telefon.'); return; }
      if(!selectedDate){ alert('Molimo izaberite datum proslave.'); return; }

      const cart = getCart().map(findProduct).filter(Boolean);
      submitInquiry({ name, phone, loc, msg, date: selectedDate, items: cart });
    });
  }

  function submitInquiry({name, phone, loc, msg, date, items}){
    const d = new Date(date);
    const dateFmt = `${d.getDate()}.${d.getMonth()+1}.${d.getFullYear()}.`;
    const itemsList = items.map(p=>`• ${p.name} (${p.priceLabel})`).join('%0A');
    const total = items.reduce((s,p)=>s+p.price,0);

    // best-effort local log for admin visibility on this device
    try{
      const log = JSON.parse(localStorage.getItem('vd_inquiries')) || [];
      log.unshift({ name, phone, loc, msg, date, items: items.map(p=>p.name), total, ts: Date.now() });
      localStorage.setItem('vd_inquiries', JSON.stringify(log.slice(0,50)));
    }catch(e){}

    const text = `Zdravo Višnja Dekoracije! Želim upit za termin ${dateFmt}%0A%0ADekoracije:%0A${itemsList}%0A%0AOkvirna vrednost: od ${money(total)}%0A%0AIme: ${name}%0ATelefon: ${phone}%0ALokacija: ${loc || '-'}%0APoruka: ${msg || '-'}`;
    const waUrl = `https://wa.me/${VD_WHATSAPP_NUMBER}?text=${text}`;

    setCart([]);
    const body = drawerOverlay.querySelector('[data-drawer-body]');
    const foot = drawerOverlay.querySelector('[data-drawer-foot]');
    drawerOverlay.querySelector('h3').textContent = 'Upit spreman';
    body.innerHTML = `
      <div style="text-align:center;padding:30px 10px;">
        <div style="width:52px;height:52px;border-radius:50%;background:var(--ok);display:flex;align-items:center;justify-content:center;margin:0 auto 20px;">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#07231b" stroke-width="3"><path d="M20 6 9 17l-5-5"/></svg>
        </div>
        <h3 style="margin-bottom:10px;">Hvala, ${name.split(' ')[0]}!</h3>
        <p>Vaš upit za <b style="color:var(--text)">${dateFmt}</b> je pripremljen. Potvrdite slanje putem WhatsApp-a da bismo vam odgovorili u najkraćem roku.</p>
      </div>`;
    foot.innerHTML = `
      <a class="btn btn-primary btn-block" href="${waUrl}" target="_blank" rel="noopener">Otvori WhatsApp i pošalji</a>
      <a class="btn btn-ghost btn-block" style="margin-top:10px;" href="mailto:info@visnjadekoracije.rs?subject=Upit%20za%20termin%20${encodeURIComponent(dateFmt)}&body=${text}">Ili pošalji putem e-maila</a>`;
  }

  return { getCart, setCart, addToCart, removeFromCart, renderGrid, openModal, openDrawer, money };
})();

document.addEventListener('DOMContentLoaded', ()=>{
  document.querySelectorAll('[data-open-drawer]').forEach(btn=>{
    btn.addEventListener('click', (e)=>{ e.preventDefault(); VDShop.openDrawer(); });
  });
});
