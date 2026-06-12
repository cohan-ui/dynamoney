// Dynamoney broker portal — pipeline, submit deal, commissions.
(function () {
  var deals = [
    { ref: 'DM-88412', client: 'Harbour & Sons Pty Ltd', product: 'Asset finance', amountNum: 240000, amount: '$240,000', rate: '9.45%', updated: '2 hrs ago', status: 'approved' },
    { ref: 'DM-88419', client: 'Reidy Civil Group', product: 'Business loan', amountNum: 85500, amount: '$85,500', rate: '11.20%', updated: 'Today', status: 'assessing' },
    { ref: 'DM-88423', client: 'Nguyen Logistics', product: 'Asset finance', amountNum: 1200000, amount: '$1,200,000', rate: '8.90%', updated: 'Yesterday', status: 'submitted' },
    { ref: 'DM-88431', client: 'Saltwater Cafe Co', product: 'Line of credit', amountNum: 60000, amount: '$60,000', rate: '12.10%', updated: 'Yesterday', status: 'declined' },
    { ref: 'DM-88405', client: 'Bellbird Joinery', product: 'Business loan', amountNum: 150000, amount: '$150,000', rate: '10.35%', updated: '3 days ago', status: 'settled' }
  ];

  var statusToBadge = { draft: 'neutral', submitted: 'info', assessing: 'warning', approved: 'success', settled: 'success', declined: 'error' };
  var badgeGlyphs = { success: '✓', warning: '●', error: '×', info: 'i', neutral: '–' };
  var filters = ['all', 'submitted', 'assessing', 'approved', 'settled', 'declined'];

  var state = { tab: 'pipeline', filter: 'all', selected: null };

  function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }

  function badgeHtml(status) {
    var kind = statusToBadge[status] || 'neutral';
    return '<span class="dm-badge dm-badge--' + kind + '">' +
      '<span class="dm-badge__glyph" aria-hidden="true">' + (badgeGlyphs[kind] || '–') + '</span>' +
      cap(status) + '</span>';
  }

  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  }

  // ── Tabs ────────────────────────────────────────────────────
  var tabButtons = document.querySelectorAll('.bp-tab');
  var screens = {
    pipeline: document.getElementById('screen-pipeline'),
    submit: document.getElementById('screen-submit'),
    commissions: document.getElementById('screen-commissions')
  };

  function setTab(tab) {
    state.tab = tab;
    tabButtons.forEach(function (btn) {
      btn.classList.toggle('bp-tab--active', btn.dataset.tab === tab);
    });
    Object.keys(screens).forEach(function (key) {
      screens[key].hidden = key !== tab;
    });
  }

  tabButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      state.filter = 'all';
      state.selected = null;
      setTab(btn.dataset.tab);
      if (btn.dataset.tab === 'pipeline') renderPipeline();
    });
  });

  // ── Pipeline ────────────────────────────────────────────────
  var filtersEl = document.getElementById('pipeline-filters');
  var rowsEl = document.getElementById('pipeline-rows');
  var layoutEl = document.getElementById('pipeline-layout');
  var detailEl = document.getElementById('deal-detail');

  function renderStats() {
    var active = deals.filter(function (d) { return d.status === 'submitted' || d.status === 'assessing'; });
    var total = active.reduce(function (sum, d) { return sum + d.amountNum; }, 0);
    document.getElementById('stat-deals').textContent = String(deals.length);
    document.getElementById('stat-volume').textContent = total >= 1000000
      ? '$' + (total / 1000000).toFixed(2) + 'M'
      : '$' + Math.round(total / 1000).toLocaleString('en-AU') + 'K';
  }

  function renderFilters() {
    filtersEl.innerHTML = '';
    filters.forEach(function (f) {
      var btn = document.createElement('button');
      btn.className = 'dm-tag dm-tag--interactive' + (state.filter === f ? ' dm-tag--selected' : '');
      btn.textContent = f === 'all' ? 'All' : cap(f);
      btn.addEventListener('click', function () {
        state.filter = f;
        renderPipeline();
      });
      filtersEl.appendChild(btn);
    });
  }

  function renderRows() {
    var visible = state.filter === 'all' ? deals : deals.filter(function (d) { return d.status === state.filter; });
    rowsEl.innerHTML = visible.map(function (d) {
      return '<tr class="dm-table--clickable" data-ref="' + esc(d.ref) + '">' +
        '<td>' + esc(d.ref) + '</td>' +
        '<td>' + esc(d.client) + '</td>' +
        '<td>' + esc(d.product) + '</td>' +
        '<td class="dm-table--num">' + esc(d.amount) + '</td>' +
        '<td class="dm-table--num">' + esc(d.rate) + '</td>' +
        '<td>' + esc(d.updated) + '</td>' +
        '<td>' + badgeHtml(d.status) + '</td>' +
        '</tr>';
    }).join('');
    rowsEl.querySelectorAll('tr').forEach(function (tr) {
      tr.addEventListener('click', function () {
        state.selected = tr.dataset.ref;
        renderDetail();
      });
    });
  }

  function renderDetail() {
    var deal = deals.find(function (d) { return d.ref === state.selected; });
    if (!deal) {
      detailEl.hidden = true;
      layoutEl.classList.remove('bp-layout--detail');
      return;
    }
    document.getElementById('detail-client').textContent = deal.client;
    document.getElementById('detail-badge').innerHTML = badgeHtml(deal.status);
    document.getElementById('detail-ref').textContent = deal.ref;
    document.getElementById('detail-product').textContent = deal.product;
    document.getElementById('detail-amount').textContent = deal.amount;
    document.getElementById('detail-rate').textContent = deal.rate;
    document.getElementById('detail-updated').textContent = deal.updated;
    detailEl.hidden = false;
    layoutEl.classList.add('bp-layout--detail');
  }

  function renderPipeline() {
    renderStats();
    renderFilters();
    renderRows();
    renderDetail();
  }

  document.getElementById('detail-close').addEventListener('click', function () {
    state.selected = null;
    renderDetail();
  });

  // ── Submit deal ─────────────────────────────────────────────
  document.getElementById('submit-form').addEventListener('submit', function (e) {
    e.preventDefault();
    var clientEl = document.getElementById('deal-client');
    var amountEl = document.getElementById('deal-amount');
    var productEl = document.getElementById('deal-product');
    var ref = 'DM-' + (88440 + deals.length);
    deals.unshift({
      ref: ref,
      client: clientEl.value || 'New client Pty Ltd',
      product: productEl.value,
      amountNum: 0,
      amount: amountEl.value || '$100,000',
      rate: '—',
      updated: 'Just now',
      status: 'submitted'
    });
    clientEl.value = '';
    amountEl.value = '';
    state.filter = 'all';
    state.selected = ref;
    setTab('pipeline');
    renderPipeline();
  });

  renderPipeline();
})();
