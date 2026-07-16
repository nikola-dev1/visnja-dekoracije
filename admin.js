/* =========================================================
   VIŠNJA DEKORACIJE — admin panel
   Napomena: ovo je zaštita na nivou pregledača (client-side),
   pogodna za jednostavno interno korišćenje. Za pravu zaštitu
   osetljivih podataka potreban je serverski login.
   ========================================================= */

(function(){
  const ADMIN_USER = 'admin';
  const ADMIN_PASS = 'ringeraja';
  const SESSION_KEY = 'vd_admin_session';

  const loginCard = document.querySelector('.login-card');
  const panel = document.querySelector('.admin-panel');
  const loginForm = document.querySelector('#login-form');
  const loginError = document.querySelector('#login-error');
  const logoutBtn = document.querySelector('[data-logout]');
  const toast = document.querySelector('.toast');

  function showToast(msg){
    if(!toast) return;
    toast.textContent = msg;
    toast.classList.add('show');
    setTimeout(()=> toast.classList.remove('show'), 2400);
  }

  function isLoggedIn(){ return sessionStorage.getItem(SESSION_KEY) === '1'; }

  function enterPanel(){
    loginCard.classList.add('hide');
    panel.classList.add('active');
    initCalendarAdmin();
    renderBusyList();
    renderInquiries();
  }

  if(isLoggedIn()) enterPanel();

  if(loginForm){
    loginForm.addEventListener('submit', (e)=>{
      e.preventDefault();
      const u = document.querySelector('#u').value.trim();
      const p = document.querySelector('#p').value;
      if(u === ADMIN_USER && p === ADMIN_PASS){
        sessionStorage.setItem(SESSION_KEY, '1');
        loginError.style.display = 'none';
        enterPanel();
      } else {
        loginError.style.display = 'block';
      }
    });
  }

  if(logoutBtn){
    logoutBtn.addEventListener('click', ()=>{
      sessionStorage.removeItem(SESSION_KEY);
      panel.classList.remove('active');
      loginCard.classList.remove('hide');
      loginForm.reset();
    });
  }

  /* ---------- editable calendar ---------- */
  let calApi;
  let activeDate = null;

  function initCalendarAdmin(){
    const mount = document.querySelector('[data-admin-cal]');
    if(!mount) return;
    const now = new Date();
    calApi = VDCal.renderMonth(mount, {
      year: now.getFullYear(), month: now.getMonth(),
      editable: true,
      legend: false,
      onEdit: (dateStr, el)=>{
        openDayEditor(dateStr);
      }
    });
  }

  function openDayEditor(dateStr){
    activeDate = dateStr;
    const editor = document.querySelector('[data-day-editor]');
    const label = document.querySelector('[data-day-label]');
    const note = document.querySelector('#day-note');
    const current = VDCal.getStatus(dateStr);
    const d = new Date(dateStr);
    label.textContent = `${d.getDate()}.${d.getMonth()+1}.${d.getFullYear()}.`;
    note.value = VDCal.getNote(dateStr);
    editor.querySelectorAll('.status-picker button').forEach(b=>{
      b.classList.toggle('sel', b.dataset.s === current);
    });
    editor.style.display = 'block';
    editor.scrollIntoView({ behavior:'smooth', block:'nearest' });
  }

  document.addEventListener('click', (e)=>{
    const sBtn = e.target.closest('.status-picker button');
    if(sBtn){
      sBtn.parentElement.querySelectorAll('button').forEach(b=>b.classList.remove('sel'));
      sBtn.classList.add('sel');
    }
  });

  const saveDayBtn = document.querySelector('[data-save-day]');
  if(saveDayBtn){
    saveDayBtn.addEventListener('click', ()=>{
      const sel = document.querySelector('.status-picker button.sel');
      const status = sel ? sel.dataset.s : 'free';
      const note = document.querySelector('#day-note').value.trim();
      VDCal.setStatus(activeDate, status, note);
      calApi.refresh();
      renderBusyList();
      document.querySelector('[data-day-editor]').style.display = 'none';
      showToast('Termin je sačuvan.');
    });
  }
  const cancelDayBtn = document.querySelector('[data-cancel-day]');
  if(cancelDayBtn){
    cancelDayBtn.addEventListener('click', ()=>{
      document.querySelector('[data-day-editor]').style.display = 'none';
    });
  }

  /* ---------- busy list ---------- */
  function renderBusyList(){
    const wrap = document.querySelector('[data-busy-list]');
    if(!wrap) return;
    const data = VDCal.getData();
    const dates = Object.keys(data).sort();
    if(!dates.length){
      wrap.innerHTML = `<p class="d-empty">Trenutno nema podešenih zauzetih ili rezervisanih termina.</p>`;
      return;
    }
    wrap.innerHTML = dates.map(dateStr=>{
      const entry = data[dateStr];
      const d = new Date(dateStr);
      return `<div class="bl-row">
        <span>${d.getDate()}.${d.getMonth()+1}.${d.getFullYear()}. ${entry.note ? '— '+entry.note : ''}</span>
        <span style="display:flex;align-items:center;gap:10px;">
          <span class="bl-tag ${entry.status}">${entry.status === 'busy' ? 'Zauzeto' : 'Na čekanju'}</span>
          <button type="button" class="bl-del" data-del="${dateStr}" aria-label="Obriši">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6 6 18M6 6l12 12"/></svg>
          </button>
        </span>
      </div>`;
    }).join('');
    wrap.querySelectorAll('[data-del]').forEach(btn=>{
      btn.addEventListener('click', ()=>{
        VDCal.removeStatus(btn.dataset.del);
        calApi && calApi.refresh();
        renderBusyList();
        showToast('Termin je uklonjen.');
      });
    });
  }

  /* ---------- inquiries log ---------- */
  function renderInquiries(){
    const wrap = document.querySelector('[data-inquiries]');
    if(!wrap) return;
    let log = [];
    try{ log = JSON.parse(localStorage.getItem('vd_inquiries')) || []; }catch(e){}
    if(!log.length){
      wrap.innerHTML = `<p class="d-empty">Još uvek nema zabeleženih upita na ovom uređaju.</p>`;
      return;
    }
    wrap.innerHTML = log.map(inq=>{
      const d = new Date(inq.date);
      return `<div class="bl-row" style="flex-direction:column;align-items:flex-start;gap:4px;">
        <span>${inq.name} — ${d.getDate()}.${d.getMonth()+1}.${d.getFullYear()}.</span>
        <span class="muted" style="font-size:.78rem;">${inq.phone} · ${(inq.items||[]).join(', ')}</span>
      </div>`;
    }).join('');
  }

  const clearInqBtn = document.querySelector('[data-clear-inquiries]');
  if(clearInqBtn){
    clearInqBtn.addEventListener('click', ()=>{
      localStorage.removeItem('vd_inquiries');
      renderInquiries();
      showToast('Lista upita je obrisana.');
    });
  }
})();
