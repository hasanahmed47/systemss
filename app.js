var productsData = [];
var cart = [];

var productsDiv = document.getElementById("products");
var cartDiv = document.getElementById("cart");
var cartItemsDiv = document.getElementById("cart-items");
var cartCount = document.getElementById("cart-count");
var totalSpan = document.getElementById("total");

/* Fetch products */
fetch("https://fakestoreapi.com/products")
  .then(function (res) {
    return res.json();
  })
  .then(function (data) {
    productsData = data;
    showProducts();
  });

function showProducts() {
  var html = "";

  for (var i = 0; i < productsData.length; i++) {
    html += `
      <div class="card">
        <img src="${productsData[i].image}">
        <h4>${productsData[i].title}</h4>
        <p>$${productsData[i].price}</p>
        <button onclick="addToCart(${productsData[i].id})">
          Add to Cart
        </button>
      </div>
    `;
  }

  productsDiv.innerHTML = html;
}

/* Add to cart */
function addToCart(id) {
  var found = false;

  for (var i = 0; i < cart.length; i++) {
    if (cart[i].id === id) {
      cart[i].qty += 1;
      found = true;
      break;
    }
  }

  if (!found) {
    for (var j = 0; j < productsData.length; j++) {
      if (productsData[j].id === id) {
        cart.push({
          id: productsData[j].id,
          title: productsData[j].title,
          price: productsData[j].price,
          qty: 1
        });
      }
    }
  }

  updateCart();
}

/* Update cart UI */
function updateCart() {
  var html = "";
  var total = 0;

  for (var i = 0; i < cart.length; i++) {
    total += cart[i].price * cart[i].qty;

    html += `
      <div class="cart-item">
        <h5>${cart[i].title}</h5>
        <p>$${cart[i].price} × ${cart[i].qty}</p>
        <button onclick="decreaseQty(${i})">-</button>
        <button onclick="increaseQty(${i})">+</button>
        <button onclick="removeFromCart(${i})">Remove</button>
      </div>
    `;
  }

  cartItemsDiv.innerHTML = html;
  cartCount.innerText = cart.length;
  totalSpan.innerText = total.toFixed(2);
}

/* Quantity controls */
function increaseQty(index) {
  cart[index].qty += 1;
  updateCart();
}

function decreaseQty(index) {
  if (cart[index].qty > 1) {
    cart[index].qty -= 1;
  } else {
    cart.splice(index, 1);
  }
  updateCart();
}

function removeFromCart(index) {
  cart.splice(index, 1);
  updateCart();
}

/* Toggle cart */
function toggleCart() {
  if (cartDiv.style.display === "block") {
    cartDiv.style.display = "none";
  } else {
    cartDiv.style.display = "block";
  }
}
