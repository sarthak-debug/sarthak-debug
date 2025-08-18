// cart.js

// Initialize the cart from localStorage or as an empty array
let cart = JSON.parse(localStorage.getItem('cart')) || [];
let total = parseFloat(localStorage.getItem('total')) || 0;

// Function to add product to the cart
function addToCart(id, name, price) {
  cart.push({ id, name, price });
  total += price;
  updateCart();
  //alert(`₹{name} has been added to your cart.`);
}

// Function to remove product from the cart by index
function removeFromCart(index) {
  const removedItem = cart.splice(index, 1)[0];
  total -= removedItem.price;
  updateCart();
}

// Function to update the cart display and total price
function updateCart() {
  // Save cart and total to localStorage
  localStorage.setItem('cart', JSON.stringify(cart));
  localStorage.setItem('total', total.toFixed(2));

  // Update the cart display on index.html
  const cartItemsElement = document.getElementById('cartItems');
  if (cartItemsElement) {
    cartItemsElement.innerHTML = '';

    cart.forEach((item, index) => {
      const li = document.createElement('li');
      li.textContent = `${item.name} - ₹${item.price.toFixed(2)}`;

      const removeButton = document.createElement('button');
      removeButton.textContent = 'Remove';
      removeButton.onclick = () => removeFromCart(index);

      li.appendChild(removeButton);
      cartItemsElement.appendChild(li);
    });

    document.getElementById('cartTotal').textContent = total.toFixed(2);
  }

  // Update the order summary on checkout.html
  const summaryItemsElement = document.getElementById('summaryItems');
  if (summaryItemsElement) {
    summaryItemsElement.innerHTML = '';

    cart.forEach(item => {
      const li = document.createElement('li');
      li.textContent = `${item.name} - $${item.price.toFixed(2)}`;
      summaryItemsElement.appendChild(li);
    });

    document.getElementById('summaryTotal').textContent = total.toFixed(2);
  }
}

// Function to proceed to checkout
function proceedToCheckout() {
  if (cart.length === 0) {
    alert('Your cart is empty. Please add items before proceeding to checkout.');
    return;
  }
  window.location.href = 'checkout.html';
}

// Function to display order summary on checkout page
function displayOrderSummary() {
  const summaryItemsElement = document.getElementById('summaryItems');
  const summaryTotalElement = document.getElementById('summaryTotal');

  if (summaryItemsElement) {
    summaryItemsElement.innerHTML = '';

    cart.forEach(item => {
      const li = document.createElement('li');
      li.textContent = `${item.name} - ₹${item.price.toFixed(2)}`;
	
      summaryItemsElement.appendChild(li);
    });

    summaryTotalElement.textContent = total.toFixed(2);
  }
}

// Function to handle billing form submission
function handleFormSubmit(event) {
  event.preventDefault();

  // Retrieve form data
  const name = document.getElementById('name').value.trim();
  const address = document.getElementById('address').value.trim();
  const email = document.getElementById('email').value.trim();
  const phone = document.getElementById('phone').value.trim();

  // Simple validation (additional validation can be added)
  if (!name || !address || !email || !phone) {
    alert('Please fill in all billing information fields.');
    return;
  }

  // Display order confirmation
  alert(`Thank you, ${name}! Your order has been placed successfully.\n\nBilling Details:\nAddress: ${address}\nEmail: ${email}\nPhone: ${phone}\n\nTotal Amount: ₹${total.toFixed(2)}`);

  // Clear the cart
  cart = [];
  total = 0;
  updateCart();

  // Redirect to the product page
  window.location.href = 'upi.html';
}

// Attach event listener to the billing form if on checkout.html
if (document.getElementById('billingForm')) {
  document.getElementById('billingForm').addEventListener('submit', handleFormSubmit);
}

// Initial cart display
updateCart();
