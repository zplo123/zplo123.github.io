// Adds one visit when someone opens the site (not on every refresh) and shows the total. Stays hidden if the counter is down.
const key = location.hostname === 'zplo123.github.io' ? 'visits' : 'preview';
let counted = false;
try { counted = sessionStorage.getItem('counted') === key; } catch {}
fetch(`https://abacus.jasoncameron.dev/${counted ? 'get' : 'hit'}/zplo123.github.io/${key}`, { referrerPolicy: 'no-referrer' })
  .then(r => r.ok ? r.json() : Promise.reject())
  .then(({ value }) => {
    try { sessionStorage.setItem('counted', key); } catch {}
    const el = document.getElementById('visits');
    el.textContent = `${value.toLocaleString()} ${value === 1 ? 'visit' : 'visits'}`;
    el.hidden = false;
  })
  .catch(() => {});
