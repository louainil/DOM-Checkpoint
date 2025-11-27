// Shopping cart behavior: quantity, delete, like, and total update
document.addEventListener('DOMContentLoaded', () => {
  const totalElem = document.querySelector('.total');

  // Parse a price string like "100 $" into a number 100
  function parsePrice(text) {
    return parseFloat(text.replace('$', '').replace(/,/g, '').trim()) || 0;
  }

  // Recalculate and render the total price shown on the page
  function updateTotal() {
    let sum = 0;
    const products = document.querySelectorAll('.list-products .card-body');
    products.forEach((product) => {
      const priceEl = product.querySelector('.unit-price');
      const qtyEl = product.querySelector('.quantity');
      if (!priceEl || !qtyEl) return;
      const price = parsePrice(priceEl.textContent);
      const qty = parseInt(qtyEl.textContent, 10) || 0;
      sum += price * qty;
    });
    // Keep the same formatting shown in the HTML
    if (totalElem) totalElem.textContent = ` ${sum} $`;
  }

  // Set up event handlers for each product card
  function initProductControls() {
    const productCards = document.querySelectorAll('.list-products .card-body');
    productCards.forEach((product) => {
      const plusBtn = product.querySelector('.fa-plus-circle');
      const minusBtn = product.querySelector('.fa-minus-circle');
      const trashBtn = product.querySelector('.fa-trash-alt');
      const heartBtn = product.querySelector('.fa-heart');
      const qtyEl = product.querySelector('.quantity');

      // Increase quantity
      if (plusBtn && qtyEl) {
        plusBtn.style.cursor = 'pointer';
        plusBtn.addEventListener('click', () => {
          const current = parseInt(qtyEl.textContent, 10) || 0;
          qtyEl.textContent = current + 1;
          updateTotal();
        });
      }

      // Decrease quantity (not below 0)
      if (minusBtn && qtyEl) {
        minusBtn.style.cursor = 'pointer';
        minusBtn.addEventListener('click', () => {
          const current = parseInt(qtyEl.textContent, 10) || 0;
          if (current > 0) {
            qtyEl.textContent = current - 1;
            updateTotal();
          }
        });
      }

      // Delete product from DOM
      if (trashBtn) {
        trashBtn.style.cursor = 'pointer';
        trashBtn.addEventListener('click', () => {
          // Remove the whole product wrapper
          const container = product.closest('.card-body');
          if (container) container.remove();
          updateTotal();
        });
      }

      // Toggle like state (visual color change)
      if (heartBtn) {
        heartBtn.style.cursor = 'pointer';
        heartBtn.addEventListener('click', () => {
          heartBtn.classList.toggle('liked');
          if (heartBtn.classList.contains('liked')) {
            heartBtn.style.color = 'red';
          } else {
            heartBtn.style.color = '';
          }
        });
      }
    });
  }

  // Initialize controls and calculate initial total
  initProductControls();
  updateTotal();
});

// End of script
