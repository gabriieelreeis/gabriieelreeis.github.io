import { CATALOG, ROOM_LIMITS } from './catalog.js';

const $ = (selector) => document.querySelector(selector);
const all = (selector) => document.querySelectorAll(selector);
const money = (value) => `R$ ${value.toLocaleString('pt-BR')}`;
const long = (value) => `${value.toFixed(2).replace('.', ',')} m`;
const cm = ([w, d]) => `${Math.round(w * 100)} × ${Math.round(d * 100)} cm`;
const set = (node, text) => {
  if (node.textContent !== text) node.textContent = text;
};

/* Writes the state to the page. It never decides anything. */
export class UI {
  constructor(app) {
    this.app = app;
    this.wide = matchMedia('(min-width: 1000px)');
    this.catalog = $('#catalog');
    this.listing = $('#listing');
    this.list = $('.list');
    this.bindTools();
    this.bindDialogs();
    const home = () => {
      if (this.wide.matches) {
        if (this.listing.open) this.listing.close();
        $('#aside').append(this.list);
      } else $('#listing .sheet').append(this.list);
    };
    this.wide.addEventListener('change', home);
    home();
  }

  bindTools() {
    const { app } = this;
    for (const button of all('[data-option]')) button.onclick = () => { app.skip(); app.compare(button.dataset.option); };
    for (const button of all('[data-view]')) button.onclick = () => { app.skip(); app.see(button.dataset.view); };
    for (const input of all('[data-size]')) {
      input.oninput = () => { app.skip(); app.size(input.dataset.size, Number(input.value)); };
      input.onchange = () => app.measured();
    }
    $('#slide').oninput = (event) => app.slide(Number(event.target.value));
    $('#turn').onclick = () => app.turn();
    $('#copy').onclick = () => app.copy();
    $('#remove').onclick = () => app.remove();
    $('#undo').onclick = () => app.undo();
    $('#move').onclick = () => this.arrows($('.piece').dataset.arrows !== 'true');
    for (const button of all('[data-way]')) button.onclick = () => app.nudge(button.dataset.way.split(',').map(Number), 0.05);
    for (const button of all('[data-close]')) button.onclick = () => app.choose(null);
    $('.swatches').onclick = (event) => {
      const button = event.target.closest('[data-finish]');
      if (button) app.dress(button.dataset.finish);
    };
  }

  bindDialogs() {
    const { app } = this;
    $('#add').onclick = () => { app.skip(); this.catalog.showModal(); };
    $('#total').onclick = () => {
      app.skip();
      if (!this.wide.matches) this.listing.showModal();
    };
    for (const dialog of [this.catalog, this.listing]) {
      dialog.addEventListener('click', (event) => {
        if (event.target === dialog || event.target.closest('[data-shut]')) dialog.close();
      });
    }
    $('#catalog ul').innerHTML = Object.entries(CATALOG)
      .map(([type, { name, size, price, material }]) => `<li><button type="button" data-add="${type}"><img src="assets/thumb-${type}.webp" width="168" height="134" alt="" loading="lazy"><b>${name}</b><span>${cm(size)}, ${material.toLowerCase()}</span><em>${money(price)}</em></button></li>`)
      .join('');
    $('#catalog ul').onclick = (event) => {
      const button = event.target.closest('[data-add]');
      if (!button) return;
      this.catalog.close();
      app.add(button.dataset.add);
    };
    this.list.onclick = (event) => {
      const button = event.target.closest('[data-piece]');
      if (!button) return;
      if (this.listing.open) this.listing.close();
      app.skip();
      app.choose(Number(button.dataset.piece));
    };
  }

  arrows(open) {
    $('.piece').dataset.arrows = open;
    $('#move').setAttribute('aria-pressed', open);
  }

  show(view) {
    for (const button of all('[data-option]')) {
      button.setAttribute('aria-pressed', button.dataset.option === view.current);
      set(button.querySelector('span'), money(view.totals[button.dataset.option]));
    }
    for (const button of all('[data-view]')) button.setAttribute('aria-pressed', button.dataset.view === view.view);
    for (const input of all('[data-size]')) this.slider(input, view.state[input.dataset.size], ROOM_LIMITS.min, ROOM_LIMITS.max);
    this.showVerdict(view);
    document.body.dataset.panel = view.item ? 'piece' : view.chosen ? 'slide' : 'sizes';
    this.showPiece(view);
    if (view.range) this.showSlide(view);
    this.showList(view);
  }

  showVerdict({ verdict, removed }) {
    const level = removed && verdict.level !== 'wrong' ? 'gone' : verdict.level;
    $('.verdict').dataset.level = level;
    $('.verdict use').setAttribute('href', `#${level === 'gone' ? 'fits' : level}`);
    set($('#verdict'), level === 'gone' ? removed.text : verdict.text);
    $('#undo').hidden = !removed;
  }

  showPiece({ item, name }) {
    const box = $('.swatches');
    for (const button of all('.piece button')) button.disabled = !item;
    if (!item) {
      set($('#name'), 'Nenhum móvel escolhido');
      set($('#measure'), document.documentElement.dataset.flat ? 'Escolha na lista' : 'Clique num móvel da cena');
      this.arrows(false);
      box.dataset.type = '';
      box.innerHTML = '';
      return;
    }
    const { size, finishes } = CATALOG[item.type];
    set($('#name'), name);
    set($('#measure'), cm(size));
    if (box.dataset.type !== item.type) {
      box.dataset.type = item.type;
      box.innerHTML = finishes
        .map(({ id, name: label, swatch, color }) => `<button type="button" data-finish="${id}" aria-label="${label}" title="${label}"><i style="${swatch ? `background-image:url(${swatch})` : `background-color:${color}`}"></i></button>`)
        .join('');
    }
    for (const button of box.children) button.setAttribute('aria-pressed', button.dataset.finish === item.finish);
  }

  showSlide({ chosen, range }) {
    const input = $('#slide');
    set($('#slide-name'), chosen === 'door' ? 'Porta de 80 cm' : 'Janela de 140 cm');
    input.min = range.min;
    input.max = range.max;
    this.slider(input, range.value, range.min, range.max);
    set($('#slide-value'), `${long(range.value)} do canto`);
  }

  showList({ items, chosen, problems, totals, current }) {
    const rows = items.map((item) => {
      const entry = CATALOG[item.type];
      const place = items.filter((other) => other.type === item.type).indexOf(item);
      const finish = entry.finishes.find((option) => option.id === item.finish).name;
      return { id: item.id, name: entry.name + (place ? ` ${place + 1}` : ''), detail: `${cm(entry.size)}, ${finish.toLowerCase()}`, price: money(entry.price), wrong: problems.has(item.id), on: item.id === chosen };
    });
    const key = JSON.stringify(rows);
    if (this.rows !== key) {
      this.rows = key;
      const held = document.activeElement?.dataset?.piece;
      const warning = '<svg aria-hidden="true"><use href="#wrong"/></svg><small>com aviso</small>';
      this.list.innerHTML = rows.length
        ? rows.map((row) => `<li><button type="button" data-piece="${row.id}"${row.on ? ' aria-current="true"' : ''}><b>${row.name}${row.wrong ? warning : ''}</b><span>${row.detail}</span><em>${row.price}</em></button></li>`).join('')
        : '<li class="empty">Nenhum móvel ainda. Toque em Adicionar móvel.</li>';
      if (held) this.list.querySelector(`[data-piece="${held}"]`)?.focus();
    }
    set($('#sum'), money(totals[current]));
    const other = current === 'a' ? 'b' : 'a';
    const gap = totals[other] - totals[current];
    const compared = gap ? `${money(Math.abs(gap))} a ${gap > 0 ? 'mais' : 'menos'}` : 'mesmo valor';
    for (const node of all('.versus')) set(node, `Opção ${other.toUpperCase()}: ${compared}. Preços de exemplo.`);
  }

  slider(input, value, min, max) {
    if (Number(input.value) !== value) input.value = value;
    input.style.setProperty('--at', (value - min) / (max - min));
    input.setAttribute('aria-valuetext', long(value));
    if (input.dataset.size) set(input.closest('label').querySelector('output'), long(value));
  }
}
