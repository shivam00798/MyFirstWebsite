let cart = [];

function addToCart(name, price) {
  cart.push({ name: name, price: Number(price) });
  showCart();
}

function showCart() {
  let total = 0;

  document.getElementById("cart").innerHTML =
    cart.map((item, index) => {
      total += item.price;

      return `
        <p>
          ${item.name} - ₹${item.price}
          <button onclick="removeItem(${index})">Remove</button>
        </p>
      `;
    }).join("");

  document.getElementById("cart").innerHTML +=
    `<h3>Total: ₹${total}</h3>`;
}

function removeItem(index) {
  cart.splice(index, 1);
  showCart();
}
