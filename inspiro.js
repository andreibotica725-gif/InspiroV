/* ---- 11 / SCROLL REVEAL ---- */
(function(){
  var items = document.querySelectorAll('.reveal');
  if(!('IntersectionObserver' in window)){
    items.forEach(function(el){el.classList.add('is-visible');});
    return;
  }
  var io = new IntersectionObserver(function(entries){
    entries.forEach(function(e){
      if(e.isIntersecting){ e.target.classList.add('is-visible'); io.unobserve(e.target); }
    });
  },{threshold:0.12, rootMargin:'0px 0px -60px 0px'});
  items.forEach(function(el){io.observe(el);});
})();

/* ---- CAROUSELS ---- */
document.querySelectorAll('[data-scroll]').forEach(function(btn){
  btn.addEventListener('click', function(){
    var track = document.getElementById(btn.dataset.target);
    if(!track || track.dataset.carousel) return;
    var card = track.querySelector(':scope > *');
    var step = card ? card.getBoundingClientRect().width + 24 : track.clientWidth * 0.6;
    track.scrollBy({left: btn.dataset.scroll === 'next' ? step : -step, behavior:'smooth'});
  });
});

/* ---- FAQ ACCORDION ---- */
document.querySelectorAll('.faq-q').forEach(function(q){
  q.addEventListener('click', function(){
    var item = q.parentElement;
    var open = item.classList.contains('open');
    document.querySelectorAll('.faq-item').forEach(function(i){
      i.classList.remove('open');
      i.querySelector('.faq-a').style.maxHeight = null;
      i.querySelector('.sign').textContent = '+';
      i.querySelector('.faq-q').setAttribute('aria-expanded','false');
    });
    if(!open){
      var panel = item.querySelector('.faq-a');
      item.classList.add('open');
      panel.style.maxHeight = panel.scrollHeight + 'px';
      q.querySelector('.sign').textContent = '\u2212';
      q.setAttribute('aria-expanded','true');
    }
  });
});
/* open the first FAQ item on load, as designed */
window.addEventListener('load', function(){
  var first = document.querySelector('.faq-item.open .faq-a');
  if(first) first.style.maxHeight = first.scrollHeight + 'px';
});

/* ---- MOBILE NAV ---- */
(function(){
  var toggle = document.querySelector('.nav-toggle');
  var links  = document.querySelector('.nav-links');
  if(!toggle) return;
  toggle.addEventListener('click', function(){
    var shown = links.style.display === 'flex';
    links.style.display = shown ? '' : 'flex';
    links.style.position = 'absolute';
    links.style.top = (document.querySelector('.site-header').offsetHeight)+'px';
    links.style.left = '0';
    links.style.right = '0';
    links.style.flexDirection = 'column';
    links.style.alignItems = 'flex-start';
    links.style.gap = '4px';
    links.style.background = '#fff';
    links.style.borderBottom = '1px solid var(--border-grey)';
    links.style.padding = '16px 20px 20px';
    links.style.margin = '0';
  });
})();

/* ---- FORM ---- */
document.querySelectorAll('form[data-booking]').forEach(function(form){
  form.addEventListener('submit', function(e){
    e.preventDefault();
    var btn = form.querySelector('button[type="submit"]');
    if(!btn) return;
    btn.textContent = 'Meeting requested.';
    btn.disabled = true;
  });
});

/* ---- PORTFOLIO FILTERS ---- */
(function(){
  var chips = document.querySelectorAll('.filter-chip');
  if(!chips.length) return;
  var cards = document.querySelectorAll('.work-card');
  chips.forEach(function(chip){
    chip.addEventListener('click', function(){
      chips.forEach(function(c){c.classList.remove('active');});
      chip.classList.add('active');
      var f = chip.dataset.filter;
      cards.forEach(function(card){
        var show = (f === 'all' || card.dataset.category === f);
        card.style.display = show ? '' : 'none';
        if(show){ card.classList.remove('is-visible'); void card.offsetWidth; card.classList.add('is-visible'); }
      });
    });
  });
})();

/* ---- LOAD MORE ---- */
(function(){
  var btn = document.querySelector('[data-loadmore]');
  if(!btn) return;
  btn.addEventListener('click', function(){
    btn.textContent = 'Archive request sent.';
    btn.disabled = true;
  });
})();


/* ---- CUSTOM DROPDOWNS (replace native selects) ---- */
(function(){
  document.querySelectorAll('select.select:not([multiple])').forEach(function(sel){
    if(sel.dataset.dd) return;
    sel.dataset.dd = '1';
    sel.setAttribute('tabindex','-1');
    sel.setAttribute('aria-hidden','true');
    sel.style.position='absolute';
    sel.style.opacity='0';
    sel.style.pointerEvents='none';
    sel.style.height='0';

    var wrap = document.createElement('div');
    wrap.className = 'dd';

    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'dd-btn';
    btn.setAttribute('aria-haspopup','listbox');
    btn.setAttribute('aria-expanded','false');
    if(sel.id) btn.id = sel.id + '-button';
    var val = document.createElement('span');
    val.className = 'dd-val';
    var arrow = document.createElement('span');
    arrow.className = 'dd-arrow';
    btn.appendChild(val); btn.appendChild(arrow);

    var list = document.createElement('div');
    list.className = 'dd-list';
    list.setAttribute('role','listbox');

    var items = Array.prototype.map.call(sel.options, function(opt, i){
      var it = document.createElement('button');
      it.type = 'button';
      it.className = 'dd-item';
      it.setAttribute('role','option');
      it.textContent = opt.textContent;
      it.addEventListener('click', function(){ choose(i); close(); btn.focus(); });
      list.appendChild(it);
      return it;
    });

    sel.parentNode.insertBefore(wrap, sel);
    wrap.appendChild(btn); wrap.appendChild(list); wrap.appendChild(sel);

    var cursor = sel.selectedIndex < 0 ? 0 : sel.selectedIndex;

    function choose(i){
      sel.selectedIndex = i;
      cursor = i;
      val.textContent = sel.options[i].textContent;
      items.forEach(function(it,k){
        it.setAttribute('aria-selected', k === i ? 'true' : 'false');
        it.classList.toggle('cursor', k === i);
      });
      sel.dispatchEvent(new Event('change', {bubbles:true}));
    }
    function open(){
      wrap.classList.add('open');
      btn.setAttribute('aria-expanded','true');
      items[cursor] && items[cursor].classList.add('cursor');
    }
    function close(){
      wrap.classList.remove('open');
      btn.setAttribute('aria-expanded','false');
    }
    function move(step){
      cursor = Math.max(0, Math.min(items.length - 1, cursor + step));
      items.forEach(function(it,k){ it.classList.toggle('cursor', k === cursor); });
      items[cursor].scrollIntoView({block:'nearest'});
    }

    btn.addEventListener('click', function(e){
      e.stopPropagation();
      wrap.classList.contains('open') ? close() : open();
    });
    btn.addEventListener('keydown', function(e){
      if(e.key === 'ArrowDown' || e.key === 'ArrowUp'){
        e.preventDefault();
        if(!wrap.classList.contains('open')) return open();
        move(e.key === 'ArrowDown' ? 1 : -1);
      } else if(e.key === 'Enter' || e.key === ' '){
        if(wrap.classList.contains('open')){ e.preventDefault(); choose(cursor); close(); }
      } else if(e.key === 'Escape'){ close(); }
    });
    document.addEventListener('click', function(e){ if(!wrap.contains(e.target)) close(); });

    choose(sel.selectedIndex < 0 ? 0 : sel.selectedIndex);

    document.addEventListener('langchange', function(){
      items.forEach(function(it,k){ if(sel.options[k]) it.textContent = sel.options[k].textContent; });
      if(sel.options[sel.selectedIndex]) val.textContent = sel.options[sel.selectedIndex].textContent;
    });
  });
})();

/* ---- SLOT CAROUSELS (testimonials + client cards) ----
   Two slots: a wide leading card and a narrow one beside it. Advancing
   pushes the leading card out to the left, the second card takes its
   exact slot and the third slides into the narrow slot. The rail is
   translated with the same duration/easing as the card width change,
   so the two never desync. */
(function(){
  var DUR = 420;

  function wire(trackId, itemSel){
    var track = document.getElementById(trackId);
    if(!track) return;
    var cards = Array.prototype.slice.call(track.querySelectorAll(itemSel));
    if(cards.length < 2) return;

    /* move the cards onto a rail we can transform */
    var rail = document.createElement('div');
    rail.className = 'carousel-rail';
    while(track.firstChild) rail.appendChild(track.firstChild);
    track.appendChild(rail);
    track.classList.add('is-carousel');
    track.dataset.carousel = '1';

    var index = 0;
    var buttons = Array.prototype.slice.call(document.querySelectorAll('[data-target="' + trackId + '"]'));

    function metrics(){
      var w = track.clientWidth;
      var cs = getComputedStyle(rail);
      var gap = parseFloat(cs.columnGap || cs.gap) || 24;
      var vw = window.innerWidth, a, f, perView;
      if(vw <= 720){ a = 0.90; f = 0.90; perView = 1; }
      else if(vw <= 1080){ a = 0.82; f = 0.60; perView = 2; }
      else { a = 0.63; f = 0.31; perView = 2; }
      return { gap:gap, faded:w*f, active:w*a, perView:perView };
    }

    function maxIndex(){
      /* always keep a companion card in the narrow slot */
      return Math.max(0, cards.length - metrics().perView);
    }

    function go(i, animate){
      var m = metrics();
      index = Math.max(0, Math.min(maxIndex(), i));

      rail.style.transition = animate === false ? 'none' : 'transform ' + DUR + 'ms cubic-bezier(0.25,1,0.5,1)';
      cards.forEach(function(c,k){ c.classList.toggle('faded', k !== index); });
      rail.style.transform = 'translateX(-' + (index * (m.faded + m.gap)) + 'px)';

      buttons.forEach(function(b){
        var next = b.getAttribute('data-scroll') === 'next';
        b.classList.toggle('is-off', next ? index >= maxIndex() : index === 0);
      });
    }

    buttons.forEach(function(b){
      b.addEventListener('click', function(e){
        e.preventDefault(); e.stopPropagation();
        go(index + (b.getAttribute('data-scroll') === 'next' ? 1 : -1));
      });
    });

    cards.forEach(function(c,k){
      c.addEventListener('click', function(){ if(k !== index) go(k); });
    });

    /* swipe on touch devices */
    var x0 = null;
    track.addEventListener('touchstart', function(e){ x0 = e.touches[0].clientX; }, {passive:true});
    track.addEventListener('touchend', function(e){
      if(x0 === null) return;
      var dx = e.changedTouches[0].clientX - x0;
      x0 = null;
      if(Math.abs(dx) > 40) go(index + (dx < 0 ? 1 : -1));
    }, {passive:true});

    window.addEventListener('resize', function(){ go(index, false); });
    go(0, false);
  }

  wire('review-track', '.review-card');
  wire('industry-track', '.industry-card');
})();

/* ---- DATE PICKER ---- */
(function(){
  var L = {
    ro:{ months:['ianuarie','februarie','martie','aprilie','mai','iunie','iulie','august','septembrie','octombrie','noiembrie','decembrie'],
         dows:['L','Ma','Mi','J','V','S','D'], today:'Astăzi', clear:'Șterge' },
    en:{ months:['January','February','March','April','May','June','July','August','September','October','November','December'],
         dows:['M','T','W','T','F','S','S'], today:'Today', clear:'Clear' }
  };
  function lang(){ return document.documentElement.lang === 'en' ? 'en' : 'ro'; }

  document.querySelectorAll('[data-datepicker]').forEach(function(input){
    if(input.dataset.dpReady) return;
    input.dataset.dpReady = '1';
    input.setAttribute('readonly','readonly');
    input.setAttribute('autocomplete','off');

    var wrap = document.createElement('div');
    wrap.className = 'dp';
    input.parentNode.insertBefore(wrap, input);
    wrap.appendChild(input);

    var pop = document.createElement('div');
    pop.className = 'dp-pop';
    pop.innerHTML = '<div class="dp-head">' +
        '<button type="button" class="dp-nav" data-prev aria-label="←">&#8249;</button>' +
        '<span class="dp-title"></span>' +
        '<button type="button" class="dp-nav" data-next aria-label="→">&#8250;</button>' +
      '</div><div class="dp-grid"></div>' +
      '<div class="dp-foot"><button type="button" class="dp-link" data-today></button>' +
      '<button type="button" class="dp-link" data-clear></button></div>';
    wrap.appendChild(pop);

    var today = new Date(); today.setHours(0,0,0,0);
    var view = new Date(today.getFullYear(), today.getMonth(), 1);
    var selected = null;

    function fmt(d){
      var t = L[lang()];
      return lang() === 'en'
        ? d.getDate() + ' ' + t.months[d.getMonth()] + ' ' + d.getFullYear()
        : d.getDate() + ' ' + t.months[d.getMonth()] + ' ' + d.getFullYear();
    }

    function render(){
      var t = L[lang()];
      pop.querySelector('.dp-title').textContent = t.months[view.getMonth()] + ' ' + view.getFullYear();
      pop.querySelector('[data-today]').textContent = t.today;
      pop.querySelector('[data-clear]').textContent = t.clear;

      var grid = pop.querySelector('.dp-grid');
      grid.innerHTML = t.dows.map(function(d){ return '<div class="dp-dow">' + d + '</div>'; }).join('');

      var first = new Date(view.getFullYear(), view.getMonth(), 1);
      var offset = (first.getDay() + 6) % 7;                 // week starts Monday
      var days = new Date(view.getFullYear(), view.getMonth() + 1, 0).getDate();

      for(var i = 0; i < offset; i++){
        var b = document.createElement('button');
        b.type = 'button'; b.className = 'dp-day blank'; b.disabled = true;
        grid.appendChild(b);
      }
      for(var day = 1; day <= days; day++){
        (function(day){
          var d = new Date(view.getFullYear(), view.getMonth(), day);
          var btn = document.createElement('button');
          btn.type = 'button'; btn.className = 'dp-day'; btn.textContent = day;
          if(d < today) btn.disabled = true;
          if(d.getTime() === today.getTime()) btn.classList.add('today');
          if(selected && d.getTime() === selected.getTime()) btn.classList.add('selected');
          btn.addEventListener('click', function(){
            selected = d;
            input.value = fmt(d);
            input.dispatchEvent(new Event('change', {bubbles:true}));
            close();
          });
          grid.appendChild(btn);
        })(day);
      }
    }

    function open(){ wrap.classList.add('open'); render(); }
    function close(){ wrap.classList.remove('open'); }

    input.addEventListener('click', function(e){
      e.stopPropagation();
      wrap.classList.contains('open') ? close() : open();
    });
    input.addEventListener('keydown', function(e){
      if(e.key === 'Enter' || e.key === ' '){ e.preventDefault(); open(); }
      if(e.key === 'Escape') close();
    });
    pop.addEventListener('click', function(e){ e.stopPropagation(); });
    document.addEventListener('click', function(e){ if(!wrap.contains(e.target)) close(); });

    pop.querySelector('[data-prev]').addEventListener('click', function(){
      view.setMonth(view.getMonth() - 1); render();
    });
    pop.querySelector('[data-next]').addEventListener('click', function(){
      view.setMonth(view.getMonth() + 1); render();
    });
    pop.querySelector('[data-today]').addEventListener('click', function(){
      selected = new Date(today); input.value = fmt(selected); close();
    });
    pop.querySelector('[data-clear]').addEventListener('click', function(){
      selected = null; input.value = ''; render();
    });

    document.addEventListener('langchange', function(){
      if(selected) input.value = fmt(selected);
      render();
    });
  });
})();

/* ---- MULTI-SELECT SERVICE CHIPS ---- */
(function(){
  document.querySelectorAll('[data-chipgroup]').forEach(function(group){
    var out = document.getElementById(group.getAttribute('data-chipgroup'));
    group.querySelectorAll('.chip').forEach(function(chip){
      chip.addEventListener('click', function(){
        chip.classList.toggle('on');
        chip.setAttribute('aria-pressed', chip.classList.contains('on') ? 'true' : 'false');
        if(out){
          out.value = Array.prototype.map.call(group.querySelectorAll('.chip.on'),
            function(c){ return c.textContent.trim(); }).join(', ');
        }
      });
    });
  });
})();


/* ---- MULTI-SELECT DROPDOWN ---- */
(function(){
  document.querySelectorAll('select[data-multiselect]').forEach(function(sel){
    if(sel.dataset.msReady) return;
    sel.dataset.msReady = '1';
    sel.setAttribute('aria-hidden','true');
    sel.setAttribute('tabindex','-1');
    sel.style.position='absolute'; sel.style.opacity='0';
    sel.style.pointerEvents='none'; sel.style.height='0';

    var wrap = document.createElement('div');
    wrap.className = 'dd ms';
    var btn = document.createElement('button');
    btn.type='button'; btn.className='dd-btn';
    btn.setAttribute('aria-haspopup','listbox');
    btn.setAttribute('aria-expanded','false');
    var val = document.createElement('span'); val.className='dd-val';
    var arrow = document.createElement('span'); arrow.className='dd-arrow';
    btn.appendChild(val); btn.appendChild(arrow);

    var list = document.createElement('div');
    list.className='dd-list'; list.setAttribute('role','listbox');
    list.setAttribute('aria-multiselectable','true');

    var items = Array.prototype.map.call(sel.options, function(opt,i){
      var it = document.createElement('button');
      it.type='button'; it.className='dd-item ms-item';
      it.setAttribute('role','option');
      it.innerHTML = '<span class="ms-box"></span><span class="ms-label"></span>';
      it.querySelector('.ms-label').textContent = opt.textContent;
      it.addEventListener('click', function(e){
        e.stopPropagation();
        opt.selected = !opt.selected;
        sync();
        sel.dispatchEvent(new Event('change', {bubbles:true}));
      });
      list.appendChild(it);
      return it;
    });

    sel.parentNode.insertBefore(wrap, sel);
    wrap.appendChild(btn); wrap.appendChild(list); wrap.appendChild(sel);

    function label(){
      var chosen = Array.prototype.filter.call(sel.options, function(o){ return o.selected; });
      var en = document.documentElement.lang === 'en';
      if(!chosen.length) return en ? (sel.getAttribute('data-en-placeholder') || 'Choose services')
                                   : (sel.getAttribute('data-placeholder') || 'Alege serviciile');
      if(chosen.length === 1) return chosen[0].textContent;
      return chosen.length + ' ' + (en ? (sel.getAttribute('data-count-en') || 'services selected')
                                       : (sel.getAttribute('data-count-ro') || 'servicii selectate'));
    }

    function sync(){
      Array.prototype.forEach.call(sel.options, function(o,k){
        items[k].classList.toggle('on', o.selected);
        items[k].setAttribute('aria-selected', o.selected ? 'true' : 'false');
        items[k].querySelector('.ms-label').textContent = o.textContent;
      });
      val.textContent = label();
      val.classList.toggle('placeholder', !sel.selectedOptions.length);
    }

    btn.addEventListener('click', function(e){
      e.stopPropagation();
      wrap.classList.toggle('open');
      btn.setAttribute('aria-expanded', wrap.classList.contains('open') ? 'true' : 'false');
    });
    btn.addEventListener('keydown', function(e){
      if(e.key === 'Escape'){ wrap.classList.remove('open'); btn.setAttribute('aria-expanded','false'); }
    });
    list.addEventListener('click', function(e){ e.stopPropagation(); });
    document.addEventListener('click', function(e){
      if(!wrap.contains(e.target)){ wrap.classList.remove('open'); btn.setAttribute('aria-expanded','false'); }
    });
    document.addEventListener('langchange', sync);

    sync();
  });
})();
