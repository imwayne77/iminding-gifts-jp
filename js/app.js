/* 畫面與互動。文字與商品內容請改 js/data.js。 */
(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const SECTIONS = ['awards', 'rolls', 'gifts', 'stores'];

  let lang = null;
  let bag = 'brown';
  let openId = null;

  const t = (o) => (o && typeof o === 'object' && 'zh' in o ? o[lang || 'zh'] : o);
  // 括號內的短字不拆行
  const nb = (s) => s.replace(/[（(][^（）()]{1,16}[）)]/g, (m) => `<span class="nb">${m}</span>`);
  // 日文長詞只在 ＋ 和 ｜ 後面換行
  const br = (s) => s.replace(/[＋｜]/g, '$&<wbr>');
  const paren = (s) => s.replace(/\s*([（(].*[）)])$/, '<span class="paren">$1</span>');
  const nt = (n) => 'NT$' + n.toLocaleString('en-US');
  const lines = (s) => s.split('\n').map((x) => `<span class="ln">${x}</span>`).join('');
  const flowers = (colors) =>
    `<span class="flowers" aria-hidden="true">${colors.map((c) => `<svg style="fill:${c}"><use href="#flower"/></svg>`).join('')}</span>`;

  const ICONS = {
    awards: '<circle cx="12" cy="8" r="6"/><path d="M15.5 12.9 17 22l-5-3-5 3 1.5-9.1"/>',
    rolls: '<ellipse cx="6" cy="14.5" rx="3" ry="4.5"/><path d="M6 10 16.5 5.2c2-.9 4.5 1 4.5 4.3 0 2-1 3.7-2.3 4.3L7.5 18.8"/><circle cx="6" cy="14.5" r="1"/>',
    gifts: '<path d="M4 9h16v12H4z"/><path d="M8.5 9V7a3.5 3.5 0 0 1 7 0v2"/><path d="M4 14h16"/>',
    stores: '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
    close: '<path d="M18 6 6 18M6 6l12 12"/>',
    prev: '<path d="m15 18-6-6 6-6"/>',
    next: '<path d="m9 18 6-6-6-6"/>',
  };
  const icon = (n) => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">${ICONS[n]}</svg>`;

  const langSwitch = () => `
    <div class="langs" role="group" aria-label="${t(UI.langLabel)}">
      ${LANGS.map((l) => `<button type="button" data-lang="${l.code}" lang="${l.html}" aria-label="${l.label}" aria-pressed="${l.code === lang}">${l.short}</button>`).join('')}
    </div>`;

  /* ---------- 歡迎頁 ---------- */
  const welcomeHTML = () => `
    <div class="w-inner">
      <img class="w-logo" src="images/logo-white.webp" width="420" height="367" alt="獻 烘焙 Iminding Bakery">
      <div class="w-photo"><img src="images/cover.webp" width="1100" height="1109" alt=""></div>
      <h1>
        ${LANGS.map((l) => `<span lang="${l.html}">${UI.tagline[l.code]}</span>`).join('')}
      </h1>
      <div class="w-langs">
        ${LANGS.map((l) => `<button type="button" data-enter="${l.code}" lang="${l.html}">${l.label}</button>`).join('')}
      </div>
    </div>`;

  /* ---------- 得獎 ---------- */
  const awardsHTML = () => `
    <section id="awards" class="awards">
      <div class="wrap">
        <h2>${t(AWARDS.title)}</h2>
        <p class="intro">${nb(t(AWARDS.intro))}</p>
        <div class="medals">
          ${AWARDS.itqi.map((m) => `
            <div>
              <div class="medal"><img src="${m.medal}" width="400" height="779" alt="iTQi Superior Taste Award ${m.year}"><i></i><i></i><i></i><i></i></div>
              <p><b>${m.year}</b><strong>${m.score}<small>%</small></strong><span>${t(AWARDS.scoreLabel)}</span></p>
            </div>`).join('')}
        </div>
        <blockquote>
          <p>${t(AWARDS.quote)}</p>
          <footer>${t(AWARDS.quoteBy)}</footer>
        </blockquote>
      </div>
      <div class="proof" tabindex="0">
        ${AWARDS.proof.map((p) => `<img src="${p.src}" height="180" alt="${t(p.alt)}" loading="lazy">`).join('')}
      </div>
      <div class="wrap prizes">
        ${AWARDS.groups.map((g) => `
          <div>
            <h3>${t(g.name)}</h3>
            <ul>
              ${g.items.map((i) => `<li><strong>${t(i.prize)}</strong><p>${t(i.name)}<span>${br(t(i.info))}</span></p></li>`).join('')}
            </ul>
          </div>`).join('')}
      </div>
    </section>`;

  /* ---------- 包餡蛋捲 ---------- */
  const cardHTML = (p) => `
    <button type="button" class="card${p.id === 'mix' || p.id === 'salt' ? ' wide' : ''}" data-open="${p.id}">
      <span class="pic">
        <img src="images/${p.id}-1.webp" width="900" height="900" alt="" loading="lazy">
        ${p.award ? `<em>${t(p.award)}</em>` : ''}${p.pork ? `<em class="pork">${t(p.pork)}</em>` : ''}
      </span>
      <span class="txt">
        ${flowers(p.colors)}
        <b>${br(nb(t(p.name)))}</b>
        <span class="sub">${t(p.sub)}</span>
        <span class="price">${nt(p.price)}<small>${t(p.count)}</small></span>
        ${p.meat ? `<span class="meat-s">${t(p.meat.short)}</span>` : ''}
        <span class="more">${t(UI.details)}${icon('next')}</span>
      </span>
    </button>`;

  const rollsHTML = () => `
    <section id="rolls" class="rolls">
      <div class="wrap">
        <h2>${t(ROLLS.title)}</h2>
        <p class="intro">${nb(t(ROLLS.intro))}</p>
        <div class="grid">${PRODUCTS.map(cardHTML).join('')}</div>
        <p class="shelf">${t(ROLLS.shelf)}</p>
      </div>
    </section>`;

  /* ---------- 千層捲捲酥 ---------- */
  const milleHTML = () => `
    <section id="gifts" class="mille">
      <img class="full" src="images/roll-1.webp" width="1122" height="1402" alt="${t(MILLE.name)}" loading="lazy">
      <div class="wrap">
        <h2>${t(MILLE.name)}</h2>
        <p class="tag">${nt(MILLE.price)}<small>${t(MILLE.sub)}</small></p>
        <p class="lead">${t(MILLE.lead)}</p>
        <p>${t(MILLE.desc)}</p>
        <dl class="facts">
          <div><dt>${t(UI.contents)}</dt><dd>${nb(t(MILLE.contents))}</dd></div>
          <div><dt>${t(UI.size)}</dt><dd>${MILLE.size}</dd></div>
          <div><dt>${t(UI.storage)}</dt><dd>${t(MILLE.shelf)}</dd></div>
        </dl>
        <button type="button" class="btn" data-open="roll">${t(UI.details)}</button>
      </div>
    </section>`;

  /* ---------- 經典獻禮盒：換提袋 ---------- */
  const giftHTML = () => `
    <section class="gift" id="gift" data-bag="${bag}">
      <div class="wrap">
        <p class="kicker">${t(GIFT.name)}</p>
        <h2>${t(GIFT.title)}</h2>
        <p class="intro">${t(GIFT.intro)}</p>
      </div>
      <div class="stage">
        ${GIFT.bags.map((b) => `<img data-bag-img="${b.id}" src="${b.image}" width="1080" height="1080" alt="${t(GIFT.name)} ${t(b.name)}">`).join('')}
      </div>
      <div class="wrap">
        <div class="bags" role="group" aria-label="${t(GIFT.bagLabel)}">
          ${GIFT.bags.map((b) => `
            <button type="button" data-bag-btn="${b.id}" aria-pressed="${b.id === bag}">
              <i style="background:${b.swatch}"></i><b>${t(b.name)}${lang !== 'zh' ? `<small lang="zh-Hant-TW">${b.name.zh}</small>` : ''}</b>
            </button>`).join('')}
        </div>
        <p class="bagnote" aria-live="polite"></p>
        <div class="same">
          <p class="same-h">${t(GIFT.sameLabel)}</p>
          <h3>${t(GIFT.setsTitle)}</h3>
          <ul class="sets">
            ${GIFT.sets.map((s) => `
              <li${s.image ? ' class="has"' : ''}>
                ${s.image ? `<img src="${s.image}" width="291" height="200" alt="" loading="lazy">` : ''}
                <div><p class="code"><b>${s.code}</b><strong>${nt(s.price)}</strong></p><p>${paren(t(s.a))}</p><p>${paren(t(s.b))}</p>${s.meat ? `<p class="meat">${t(s.meat.full)}</p>` : ''}</div>
              </li>`).join('')}
          </ul>
          <dl class="facts">
            <div><dt>${t(UI.size)}</dt><dd>${GIFT.size}</dd></div>
            <div><dt>${t(UI.storage)}</dt><dd>${t(GIFT.shelf)}</dd></div>
          </dl>
          <a class="btn" data-bag-link target="_blank" rel="noopener"></a>
        </div>
      </div>
    </section>`;

  /* ---------- 達人來訪 ---------- */
  const guestHTML = () => `
    <section id="guest" class="guest">
      <div class="wrap">
        <img class="g-photo" src="${GUEST.photo}" width="765" height="867" alt="${t(GUEST.photoAlt)}" loading="lazy">
        <div>
          <p class="pr">${t(GUEST.pr)}</p>
          <h2>${t(GUEST.title)}</h2>
          <blockquote>
            <p>${t(GUEST.quote)}</p>
            <footer>${t(GUEST.quoteBy)}</footer>
          </blockquote>
          <figure>
            <img src="${GUEST.sign}" width="1100" height="697" alt="" loading="lazy">
            <figcaption>${nb(t(GUEST.signText))}</figcaption>
          </figure>
          <a class="btn" href="${GUEST.url}" target="_blank" rel="noopener">${t(GUEST.link)}</a>
        </div>
      </div>
    </section>`;

  /* ---------- 門市 ---------- */
  const storeHTML = (s) => `
    <li class="${s.main ? 'main' : ''}">
      ${s.image
        ? `<img src="${s.image}" width="800" height="600" alt="${t(s.name)}" loading="lazy">`
        : `<span class="noimg"><img src="images/logo-white.webp" width="420" height="367" alt=""></span>`}
      <div>
        <h3>${nb(t(s.name))}${s.tag ? ` <em>${t(s.tag)}</em>` : ''}</h3>
        <p>${t(s.address)}</p>
        <p class="when"><span>${t(UI.hours)}</span> ${s.hours}</p>
        <p class="acts">
          <a href="${s.map}" target="_blank" rel="noopener" aria-label="${t(UI.map)}: ${t(s.name)}">${icon('stores')}${t(UI.map)}</a>
          <a href="tel:${s.phone.replace(/-/g, '')}" aria-label="${t(UI.call)}: ${s.phone}">${s.phone}</a>
        </p>
      </div>
    </li>`;

  const storesHTML = () => `
    <section id="stores" class="stores">
      <div class="wrap">
        <h2>${t(STORES.title)}</h2>
        <ul>${STORES.list.map(storeHTML).join('')}</ul>
      </div>
    </section>`;

  const footHTML = () => `
    <footer class="foot">
      <div class="wrap">
        <img src="images/logo-white.webp" width="420" height="367" alt="獻 烘焙 Iminding Bakery">
        <p class="links">${LINKS.map((l) => `<a href="${l.url}" target="_blank" rel="noopener">${t(l.name)}</a>`).join('')}</p>
        <p class="note">${t(UI.note)}</p>
        ${UI.translated[lang] ? `<p class="note">${UI.translated[lang]}</p>` : ''}
      </div>
    </footer>`;

  const navHTML = () => `
    <nav class="tabs">
      ${[['awards', UI.navAwards], ['rolls', UI.navRolls], ['gifts', UI.navGifts], ['stores', UI.navStores]]
        .map(([id, n]) => `<a href="#${id}" data-tab="${id}">${icon(id)}<span>${t(n)}</span></a>`).join('')}
    </nav>`;

  /* ---------- 商品詳情 ---------- */
  const sheetHTML = (p) => {
    const row = (k, v) => (v ? `<div><dt>${t(k)}</dt><dd>${lines(t(v))}</dd></div>` : '');
    const imgs = Array.from({ length: p.images }, (_, i) => `images/${p.id}-${i + 1}.webp`);
    return `
      <div class="s-bar">${langSwitch()}<button type="button" class="round" data-close aria-label="${t(UI.close)}">${icon('close')}</button></div>
      <div class="s-body">
        <div class="gal">
          <div class="track" tabindex="0">${imgs.map((s, i) => `<img src="${s}" alt="${t(p.name)} ${i + 1}">`).join('')}</div>
          <button type="button" class="round prev" data-step="-1" aria-label="${t(UI.prev)}">${icon('prev')}</button>
          <button type="button" class="round next" data-step="1" aria-label="${t(UI.next)}">${icon('next')}</button>
          <span class="count" aria-hidden="true">1 / ${imgs.length}</span>
        </div>
        <div class="s-txt">
          ${p.colors ? flowers(p.colors) : ''}
          <h2 id="sheet-title">${t(p.name)}</h2>
          <p class="sub">${t(p.sub)}${lang !== 'zh' ? ` <span lang="zh-Hant-TW">${p.name.zh}</span>` : ''}</p>
          <p class="tag">${nt(p.price)}<small>${t(UI.perBox)}</small></p>
          ${p.meat ? `<p class="meat">${t(p.meat.full)}</p>` : ''}
          <p class="desc">${lines(t(p.desc))}</p>
          ${p.tip ? `<p class="tip">${t(p.tip)}</p>` : ''}
          <dl>
            ${row(UI.contents, p.contents)}
            ${p.size ? row(UI.size, p.size) : ''}
            ${row(UI.ingredients, p.ingredients)}
            ${row(UI.allergens, p.allergens)}
            ${row(UI.diet, p.diet)}
            ${row(UI.storage, p.storage)}
            ${row(UI.origin, UI.taiwan)}
          </dl>
          ${p.pure ? `<p class="pure">${t(p.pure)}</p>` : ''}
          <a class="btn" href="${encodeURI(p.url)}" target="_blank" rel="noopener">${t(UI.shopPage)}</a>
        </div>
      </div>`;
  };

  /* ---------- 繪製 ---------- */
  const app = $('#app');
  const sheet = $('#sheet');
  const welcome = $('#welcome');
  let spy;

  function setBag(id) {
    bag = id;
    const b = GIFT.bags.find((x) => x.id === id);
    $('#gift').dataset.bag = id;
    $$('[data-bag-btn]').forEach((x) => x.setAttribute('aria-pressed', x.dataset.bagBtn === id));
    $$('[data-bag-img]').forEach((x) => x.setAttribute('aria-hidden', x.dataset.bagImg !== id));
    $('.bagnote').textContent = t(b.note);
    const link = $('[data-bag-link]');
    link.href = encodeURI(b.url);
    link.textContent = t(GIFT.shop).replace('{bag}', t(b.name));
  }

  function render() {
    // 換語言時停在原本看的段落
    const line = innerHeight * 0.4;
    const cur = $$('section', app).find((s) => s.getBoundingClientRect().bottom > line);
    const key = cur && [...app.querySelectorAll('section')].indexOf(cur);
    const ratio = cur ? (line - cur.getBoundingClientRect().top) / cur.offsetHeight : 0;

    document.documentElement.lang = LANGS.find((l) => l.code === lang).html;
    document.title = t(UI.title);
    app.innerHTML = `
      <header class="top">
        <button type="button" class="brand" data-home aria-label="${t(UI.home)}">
          <img src="images/logo-green.webp" width="420" height="367" alt=""><span>${t(UI.brand)}</span>
        </button>
        ${langSwitch()}
      </header>
      <main>${awardsHTML()}${rollsHTML()}${milleHTML()}${giftHTML()}${guestHTML()}${storesHTML()}</main>
      ${footHTML()}${navHTML()}`;
    setBag(bag);

    if (cur) {
      const s = $$('section', app)[key];
      scrollTo({ top: Math.max(0, s.offsetTop + ratio * s.offsetHeight - line), behavior: 'instant' });
    }
    spy?.disconnect();
    spy = new IntersectionObserver((es) => {
      es.forEach((e) => {
        if (!e.isIntersecting) return;
        const id = e.target.id === 'gift' || e.target.id === 'guest' ? 'gifts' : e.target.id;
        $$('[data-tab]').forEach((a) => (a.dataset.tab === id ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current')));
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    $$('section', app).forEach((s) => spy.observe(s));
    if (openId) drawSheet(openId);
  }

  function drawSheet(id) {
    const p = id === 'roll' ? MILLE : PRODUCTS.find((x) => x.id === id);
    const at = $('.track', sheet)?.scrollLeft || 0;
    const y = $('.s-body', sheet)?.scrollTop || 0;
    sheet.innerHTML = sheetHTML(p);
    sheet.setAttribute('aria-labelledby', 'sheet-title');
    const tr = $('.track', sheet);
    const mark = () => {
      const i = Math.round(tr.scrollLeft / tr.clientWidth);
      $('.count', sheet).textContent = `${i + 1} / ${p.images}`;
      $('.prev', sheet).disabled = i === 0;
      $('.next', sheet).disabled = i === p.images - 1;
    };
    tr.addEventListener('scroll', mark, { passive: true });
    if (!sheet.open) { sheet.showModal(); document.body.classList.add('lock'); }
    if (openId === id) { tr.scrollLeft = at; $('.s-body', sheet).scrollTop = y; } else $('.s-body', sheet).scrollTop = 0;
    openId = id;
    mark();
  }

  function setLang(code) {
    lang = code;
    try { const u = new URL(location.href); u.searchParams.set('lang', code); history.replaceState(null, '', u); } catch { /* 內嵌預覽可能不允許 */ }
    render();
  }

  function enter(code) {
    welcome.hidden = true;
    app.hidden = false;
    setLang(code);
    scrollTo(0, 0);
  }

  document.addEventListener('click', (e) => {
    const b = e.target.closest('button, a');
    if (e.target === sheet) return sheet.close();
    if (!b) return;
    const d = b.dataset;
    if (d.enter) enter(d.enter);
    else if (d.lang) { if (d.lang !== lang) setLang(d.lang); }
    else if (d.open) drawSheet(d.open);
    else if (d.bagBtn) setBag(d.bagBtn);
    else if ('close' in d) sheet.close();
    else if ('home' in d) { app.hidden = true; welcome.hidden = false; scrollTo(0, 0); }
    else if (d.step) { const tr = $('.track', sheet); tr.scrollBy({ left: d.step * tr.clientWidth, behavior: 'smooth' }); }
  });
  sheet.addEventListener('close', () => { openId = null; document.body.classList.remove('lock'); sheet.innerHTML = ''; });

  /* 網址帶 ?lang=zh / ja / en 時直接進站，方便做不同語言的 QR Code */
  welcome.innerHTML = welcomeHTML();
  const q = new URLSearchParams(location.search).get('lang');
  if (LANGS.some((l) => l.code === q)) {
    const h = location.hash.slice(1);
    enter(q);
    if (SECTIONS.includes(h)) $('#' + h).scrollIntoView({ behavior: 'instant' });
  }
})();
