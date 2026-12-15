/*
  Shows Toothpod prices in the visitor's currency: CAD for Canada, USD for everyone else.

  The page's HTML holds the USD prices, so it reads correctly even if this script fails.
  Every price is marked with data-price="pack.kind" (see VALUES below), every currency
  label with data-currency, and computed numbers with data-calc.

  Country, in order:
    1. ?country=CA or ?country=US in the URL (also ?currency=CAD or ?currency=USD).
       Use this for Canada-targeted ads and to preview either version.
    2. The time zone set on the visitor's device (Canadian zones get CAD).
    3. Otherwise US.
*/
(function () {
  var data = window.TP_PRICES;
  if (!data || !data.markets) return;

  var CA_ZONES = /^(America\/(Toronto|Montreal|Vancouver|Edmonton|Winnipeg|Regina|Halifax|St_Johns|Moncton|Glace_Bay|Goose_Bay|Whitehorse|Dawson|Dawson_Creek|Fort_Nelson|Creston|Yellowknife|Inuvik|Cambridge_Bay|Iqaluit|Rankin_Inlet|Resolute|Swift_Current|Atikokan|Nipigon|Thunder_Bay|Rainy_River|Pangnirtung|Blanc-Sablon|Coral_Harbour)|Canada\/.+)$/;

  function pickCountry() {
    var q = new URLSearchParams(window.location.search);
    var country = (q.get('country') || '').toUpperCase();
    var currency = (q.get('currency') || '').toUpperCase();
    if (country === 'CA' || currency === 'CAD') return 'CA';
    if (country === 'US' || currency === 'USD') return 'US';
    try {
      var tz = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
      if (CA_ZONES.test(tz)) return 'CA';
    } catch (e) {}
    return 'US';
  }

  var country = pickCountry();
  var m = data.markets[country];
  if (!m) return;

  // $48, $70.40, $1.60: whole amounts without cents, everything else with two decimals.
  function money(n) {
    var cents = Math.round(n * 100);
    return '$' + (cents % 100 === 0 ? String(cents / 100) : (cents / 100).toFixed(2));
  }

  var VALUES = {
    'monthly.once': m.monthly.once,
    'monthly.first': m.monthly.first,
    'monthly.refill': m.monthly.refill,
    'household.once': m.household.once,
    'household.first': m.household.first,
    'household.refill': m.household.refill,
    'household.compare': m.household.compare,
    'tryit.once': m.tryit.once,
    'box.once': m.monthly.once / 3,      // one of the 3 boxes in Monthly, regular price
    'box.first': m.monthly.first / 3,    // the same box with Subscribe & Save
    'day.first': m.monthly.first / 30    // 60 pieces at 2 a day
  };
  // How many months of Toothpod one filling ($150 to $400) pays for.
  var CALC = {
    'months-low': Math.floor(150 / m.monthly.first),
    'months-high': Math.floor(400 / m.monthly.first)
  };

  var i, el, nodes;
  nodes = document.querySelectorAll('[data-price]');
  for (i = 0; i < nodes.length; i++) {
    el = nodes[i];
    var v = VALUES[el.getAttribute('data-price')];
    if (typeof v === 'number' && isFinite(v)) el.textContent = money(v);
  }
  nodes = document.querySelectorAll('[data-currency]');
  for (i = 0; i < nodes.length; i++) nodes[i].textContent = m.currency;
  nodes = document.querySelectorAll('[data-calc]');
  for (i = 0; i < nodes.length; i++) {
    el = nodes[i];
    var c = CALC[el.getAttribute('data-calc')];
    if (typeof c === 'number' && isFinite(c)) el.textContent = String(c);
  }
  document.documentElement.setAttribute('data-market', country);
})();
