/* =========================================================
   VIŠNJA DEKORACIJE — kalendar dostupnosti
   Podaci se čuvaju lokalno (localStorage) na uređaju/pregledaču
   na kom je admin panel korišćen za podešavanje termina.
   ========================================================= */

const VDCal = (() => {
  const KEY = 'vd_calendar';
  const MONTHS = ['Januar','Februar','Mart','April','Maj','Jun','Jul','Avgust','Septembar','Oktobar','Novembar','Decembar'];
  const DOWS = ['Pon','Uto','Sre','Čet','Pet','Sub','Ned'];

  function getData(){
    try{ return JSON.parse(localStorage.getItem(KEY)) || {}; }
    catch(e){ return {}; }
  }
  function setData(obj){
    localStorage.setItem(KEY, JSON.stringify(obj));
    window.dispatchEvent(new CustomEvent('vd-calendar-change'));
  }
  function fmt(date){
    const y = date.getFullYear();
    const m = String(date.getMonth()+1).padStart(2,'0');
    const d = String(date.getDate()).padStart(2,'0');
    return `${y}-${m}-${d}`;
  }
  function getStatus(dateStr){
    const data = getData();
    return data[dateStr] ? data[dateStr].status : 'free';
  }
  function getNote(dateStr){
    const data = getData();
    return data[dateStr] ? (data[dateStr].note || '') : '';
  }
  function setStatus(dateStr, status, note){
    const data = getData();
    if(status === 'free'){ delete data[dateStr]; }
    else { data[dateStr] = { status, note: note || '' }; }
    setData(data);
  }
  function removeStatus(dateStr){
    const data = getData();
    delete data[dateStr];
    setData(data);
  }

  function startOfDay(d){ const x = new Date(d); x.setHours(0,0,0,0); return x; }

  /**
   * Renders a month calendar grid into `container`.
   * opts: { year, month (0-11), selectable, selected, onSelect(dateStr), editable, onEdit(dateStr) }
   * Returns { next(), prev(), refresh() }
   */
  function renderMonth(container, opts = {}){
    let state = {
      year: opts.year ?? new Date().getFullYear(),
      month: opts.month ?? new Date().getMonth(),
      selected: opts.selected || null,
    };
    const today = startOfDay(new Date());

    function build(){
      container.innerHTML = '';
      const head = document.createElement('div');
      head.className = 'cal-head';
      head.innerHTML = `<b>${MONTHS[state.month]} ${state.year}</b>
        <div class="cal-nav">
          <button type="button" aria-label="Prethodni mesec" data-dir="-1">‹</button>
          <button type="button" aria-label="Sledeći mesec" data-dir="1">›</button>
        </div>`;
      container.appendChild(head);
      head.querySelectorAll('button[data-dir]').forEach(btn=>{
        btn.addEventListener('click', ()=>{
          const dir = parseInt(btn.dataset.dir,10);
          state.month += dir;
          if(state.month<0){ state.month=11; state.year--; }
          if(state.month>11){ state.month=0; state.year++; }
          build();
        });
      });

      const grid = document.createElement('div');
      grid.className = 'cal-grid';
      DOWS.forEach(d=>{
        const el = document.createElement('div');
        el.className = 'dow'; el.textContent = d;
        grid.appendChild(el);
      });

      const first = new Date(state.year, state.month, 1);
      let startOffset = first.getDay() - 1; // Monday-first
      if(startOffset < 0) startOffset = 6;
      const daysInMonth = new Date(state.year, state.month+1, 0).getDate();

      for(let i=0;i<startOffset;i++){
        const el = document.createElement('div');
        el.className = 'cal-day muted';
        grid.appendChild(el);
      }
      for(let d=1; d<=daysInMonth; d++){
        const dateObj = new Date(state.year, state.month, d);
        const dateStr = fmt(dateObj);
        const status = getStatus(dateStr);
        const el = document.createElement('button');
        el.type = 'button';
        el.className = 'cal-day';
        el.textContent = d;
        el.dataset.date = dateStr;
        if(startOfDay(dateObj) < today) el.classList.add('past');
        if(startOfDay(dateObj).getTime() === today.getTime()) el.classList.add('today');
        if(status === 'busy') el.classList.add('busy');
        if(status === 'pending') el.classList.add('pending');
        if(state.selected === dateStr) el.classList.add('selected');
        if(getNote(dateStr)) el.title = getNote(dateStr);

        el.addEventListener('click', ()=>{
          if(opts.editable){
            opts.onEdit && opts.onEdit(dateStr, el);
            return;
          }
          if(opts.selectable && status !== 'busy' && startOfDay(dateObj) >= today){
            state.selected = dateStr;
            build();
            opts.onSelect && opts.onSelect(dateStr);
          }
        });
        grid.appendChild(el);
      }
      container.appendChild(grid);

      if(opts.legend !== false){
        const leg = document.createElement('div');
        leg.className = 'cal-legend';
        leg.innerHTML = `
          <span><i class="lg-ok"></i>Slobodno</span>
          <span><i class="lg-busy"></i>Zauzeto</span>
          ${opts.selectable ? '<span><i class="lg-sel"></i>Vaš izbor</span>' : ''}
        `;
        container.appendChild(leg);
      }
    }
    build();
    return {
      refresh: build,
      getSelected: ()=> state.selected,
      setSelected: (d)=>{ state.selected = d; build(); },
    };
  }

  function renderDotStrip(container, days = 14){
    function build(){
      container.innerHTML = '';
      const today = startOfDay(new Date());
      for(let i=0;i<days;i++){
        const d = new Date(today);
        d.setDate(d.getDate()+i);
        const dateStr = fmt(d);
        const status = getStatus(dateStr);
        const dot = document.createElement('span');
        dot.className = 'd' + (status === 'busy' ? ' busy' : '');
        dot.title = `${d.getDate()}.${d.getMonth()+1}. — ${status === 'busy' ? 'zauzeto' : 'slobodno'}`;
        container.appendChild(dot);
      }
    }
    build();
    window.addEventListener('vd-calendar-change', build);
  }

  return { getData, setData, getStatus, getNote, setStatus, removeStatus, renderMonth, renderDotStrip, fmt, MONTHS, DOWS };
})();
