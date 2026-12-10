// Checkout links. Paste a payment link (Stripe Payment Link, Gumroad, Lemon Squeezy, etc.) for each product.
// While a value is empty, the button stays "Request this workbook" and opens an email to inquiries@.
window.WAVE_CHECKOUT = {
  "budget-tracker": "",
  "self-audit-workbook": "",
  "debt-tracker": ""
};
(function () {
  document.querySelectorAll('.buy').forEach(function (a) {
    var url = (window.WAVE_CHECKOUT || {})[a.dataset.product];
    if (url) { a.href = url; a.textContent = 'Buy now'; a.target = '_blank'; a.rel = 'noopener'; }
  });
})();
