(() => {
  const key = 'pure-cookie-choice';
  const bannerMarkup = `
    <aside class="cookie-banner" aria-label="Cookie preferences" aria-live="polite" hidden>
      <div class="cookie-banner-copy">
        <strong>Cookie preferences</strong>
        <p>Optional analytics and marketing cookies are currently inactive. Your choice is saved in this browser and does not enable tracking.</p>
        <a href="legal-policies.html#cookies">Read the Cookie Policy</a>
      </div>
      <div class="cookie-banner-actions">
        <button type="button" class="cookie-reject" data-cookie-choice="rejected">Reject optional</button>
        <button type="button" class="cookie-accept" data-cookie-choice="accepted">Accept optional</button>
      </div>
    </aside>`;

  document.body.insertAdjacentHTML('beforeend', bannerMarkup);
  const banner = document.querySelector('.cookie-banner');

  const readChoice = () => {
    try { return window.localStorage.getItem(key); } catch { return null; }
  };
  const writeChoice = (choice) => {
    try { window.localStorage.setItem(key, choice); } catch { /* The banner remains available for this visit. */ }
    banner.hidden = true;
  };

  banner.hidden = Boolean(readChoice());
  document.addEventListener('click', (event) => {
    const choice = event.target.closest('[data-cookie-choice]');
    if (choice) {
      writeChoice(choice.dataset.cookieChoice);
      return;
    }
    if (event.target.closest('[data-cookie-settings]')) {
      banner.hidden = false;
      banner.querySelector('[data-cookie-choice="rejected"]').focus();
    }
  });
})();
