// ===== SHOPPING CART FUNCTIONALITY =====

// Select all cart items
const cartItems = document.querySelectorAll(".cart-item");

// Function to update total price
function updateTotal() {
  let total = 0;
  document.querySelectorAll(".cart-item").forEach(item => {
    const priceElement = item.querySelector(".price");
    const quantityElement = item.querySelector(".quantity");
    
    const price = parseFloat(priceElement.dataset.price); // base price from data attribute
    const quantity = parseInt(quantityElement.textContent);

    total += price * quantity;
  });

  document.querySelector("#total-price").textContent = total.toFixed(2) + " $";
}

// Loop through each item
cartItems.forEach(item => {
  const plusBtn = item.querySelector(".plus");
  const minusBtn = item.querySelector(".minus");
  const deleteBtn = item.querySelector(".delete");
  const likeBtn = item.querySelector(".like");
  const quantityElement = item.querySelector(".quantity");

  // Increase quantity
  plusBtn.addEventListener("click", () => {
    let quantity = parseInt(quantityElement.textContent);
    quantityElement.textContent = quantity + 1;
    updateTotal();
  });

  // Decrease quantity
  minusBtn.addEventListener("click", () => {
    let quantity = parseInt(quantityElement.textContent);
    if (quantity > 1) {
      quantityElement.textContent = quantity - 1;
      updateTotal();
    }
  });

  // Delete item
  deleteBtn.addEventListener("click", () => {
    item.remove();
    updateTotal();
  });

  // Like item (toggle heart color)
  likeBtn.addEventListener("click", () => {
    likeBtn.classList.toggle("liked"); 
    // in CSS: .liked { color: red; }
  });
});

// Initial total calculation
updateTotal();
