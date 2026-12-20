document.addEventListener("DOMContentLoaded", () => {
  const cart = [];
  const cartBadge = document.getElementById("cartBadge");
  const cartItemsList = document.getElementById("cartItemsList");
  const cartTotal = document.getElementById("cartTotal");
  const deliveryNote = document.getElementById("deliveryNote");
  const clearCartBtn = document.getElementById("clearCartBtn");
  const toastEl = document.getElementById("cartToast");
  const toastMessageEl = document.getElementById("cartToastMessage");
  const cartToast = toastEl ? bootstrap.Toast.getOrCreateInstance(toastEl) : null;

  function renderCart() {
    if (cartBadge) {
      cartBadge.textContent = String(cart.length);
    }

    if (!cartItemsList || !cartTotal) {
      return;
    }

    if (cart.length === 0) {
      cartItemsList.innerHTML = '<li class="list-group-item text-muted">Your cart is currently empty.</li>';
      cartTotal.textContent = "RM 0.00";
      if (deliveryNote) {
        deliveryNote.textContent = "Add RM 100.00 or more for free campus delivery.";
      }
      return;
    }

    let total = 0;
    cartItemsList.innerHTML = "";

    cart.forEach((item) => {
      total += item.price;
      const li = document.createElement("li");
      li.className = "list-group-item d-flex justify-content-between align-items-center";
      li.innerHTML = `<span>${item.name}</span><span>RM ${item.price.toFixed(2)}</span>`;
      cartItemsList.appendChild(li);
    });

    cartTotal.textContent = `RM ${total.toFixed(2)}`;
    if (deliveryNote) {
      deliveryNote.textContent =
        total >= 100
          ? "Free campus delivery unlocked!"
          : `Add RM ${(100 - total).toFixed(2)} more for free campus delivery.`;
    }
  }

  document.querySelectorAll(".add-to-cart-btn").forEach((button) => {
    button.addEventListener("click", () => {
      const name = button.getAttribute("data-name");
      const price = Number(button.getAttribute("data-price")) || 0;

      if (!name) {
        return;
      }

      cart.push({ name, price });
      renderCart();

      if (toastMessageEl && cartToast) {
        toastMessageEl.textContent = `Added "${name}" (RM ${price.toFixed(2)}) to cart.`;
        cartToast.show();
      }
    });
  });

  if (clearCartBtn) {
    clearCartBtn.addEventListener("click", () => {
      cart.length = 0;
      renderCart();
    });
  }
});