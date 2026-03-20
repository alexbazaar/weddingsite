/* ═══════════════════════════════════════════════════
   Benedito-Bazaar Nuptial  ·  script.js
   ═══════════════════════════════════════════════════ */

/* ── Navigation ─────────────────────────────────── */
const navLinks = document.querySelectorAll('nav a');
const pages    = document.querySelectorAll('.page');

navLinks.forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    const target = link.dataset.page;

    navLinks.forEach(l => l.classList.remove('active'));
    link.classList.add('active');

    pages.forEach(p => p.classList.remove('active'));
    document.getElementById('page-' + target).classList.add('active');

    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
});

/* ── Guest List ──────────────────────────────────── */
let guestList = JSON.parse(localStorage.getItem('bbWeddingGuests') || '[]');

function saveGuests() {
  localStorage.setItem('bbWeddingGuests', JSON.stringify(guestList));
}

function renderGuests() {
  const body = document.getElementById('guestlistBody');
  if (!guestList.length) {
    body.innerHTML = '<p class="guest-empty">No responses yet.</p>';
    return;
  }
  body.innerHTML = guestList.map(g => `
    <div class="g-entry">
      <div class="g-badge">${esc(g.name).charAt(0)}</div>
      <div class="g-info">
        <div class="g-name">${esc(g.name)}</div>
        <div class="g-attend ${g.attending}">
          ${g.attending === 'yes' ? '✦ Attending' : '✕ Not Attending'}
        </div>
        ${g.diet ? `<div class="g-diet">Dietary: ${esc(g.diet)}</div>` : ''}
      </div>
    </div>`).join('');
}

function esc(s) {
  return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
}

/* ── RSVP Submit ─────────────────────────────────── */
function submitRSVP() {
  const name = document.getElementById('guestName').value.trim();
  const att  = document.querySelector('input[name="attendance"]:checked');
  const diet = document.getElementById('dietary').value.trim();

  if (!name) { alert('Please enter your name.'); return; }
  if (!att)  { alert('Please indicate whether you will attend.'); return; }

  guestList.push({ name, attending: att.value, diet });
  saveGuests();
  renderGuests();

  document.getElementById('rsvpForm').style.display = 'none';
  document.getElementById('successMsg').style.display = 'block';
  document.getElementById('successText').textContent =
    att.value === 'yes'
      ? `We've received your RSVP, ${name}. We can't wait to celebrate with you!`
      : `We've received your RSVP, ${name}. You'll be missed, but thank you for letting us know.`;
}

/* ── RSVP Reset ──────────────────────────────────── */
function resetRSVP() {
  document.getElementById('guestName').value = '';
  document.querySelectorAll('input[name="attendance"]').forEach(r => r.checked = false);
  document.getElementById('dietary').value = '';
  document.getElementById('rsvpForm').style.display = 'block';
  document.getElementById('successMsg').style.display = 'none';
}

/* ── Init ────────────────────────────────────────── */
renderGuests();
