let fieldData = {};
let lastId = null;
let hideTimeout = null;
let pollTimer = null;

window.addEventListener('onWidgetLoad', function (obj) {
  fieldData = obj.detail.fieldData || {};

  const accent = fieldData.accentColor || '#6366f1';
  document.documentElement.style.setProperty('--accent', accent);

  checkForNewMessage();
  const intervalMs = (parseFloat(fieldData.pollInterval) || 5) * 1000;
  pollTimer = setInterval(checkForNewMessage, intervalMs);
});

async function checkForNewMessage() {
  const apiUrl = fieldData.apiUrl;
  if (!apiUrl) return;

  try {
    const res = await fetch(apiUrl, { cache: 'no-store' });
    const json = await res.json();
    const donation = json && json.data;
    if (!donation || !donation.id) return;
    if (donation.id === lastId) return;

    lastId = donation.id;
    showDonation(donation);
  } catch (err) {
    // Network hiccup - just try again on the next poll.
  }
}

function truncate(text, maxLen) {
  if (!text) return '';
  if (text.length <= maxLen) return text;
  return text.slice(0, maxLen).trim() + '\u2026';
}

function showDonation(donation) {
  const alertEl = document.getElementById('donation-alert');
  const nameEl = document.getElementById('donor-name');
  const amountEl = document.getElementById('donor-amount');
  const messageEl = document.getElementById('donor-message');

  nameEl.textContent = donation.donorName || 'Anonymous';

  const showAmount = fieldData.showAmount !== false && Number(donation.amount) > 0;
  if (showAmount) {
    amountEl.textContent = '\u20B9' + donation.amount;
    amountEl.style.display = '';
  } else {
    amountEl.style.display = 'none';
  }

  const maxLen = parseInt(fieldData.maxMessageLength, 10) || 220;
  messageEl.textContent = truncate(donation.message, maxLen);

  clearTimeout(hideTimeout);
  alertEl.classList.remove('show');
  void alertEl.offsetWidth; // force reflow so the animation restarts cleanly
  alertEl.classList.add('show');

  const durationMs = (parseFloat(fieldData.displayDuration) || 10) * 1000;
  hideTimeout = setTimeout(function () {
    alertEl.classList.remove('show');
  }, durationMs);
}
