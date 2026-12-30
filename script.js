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
async function placeOrder() {
  if (cart.length === 0) {
    alert("Your cart is empty!");
    return;
  }

  const name = document.getElementById("customerName").value;
  const phone = document.getElementById("customerPhone").value;
  const address = document.getElementById("customerAddress").value;

  if (!name || !phone || !address) {
    alert("Please fill all details!");
    return;
  }

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  const { error } = await supabaseClient
    .from("orders")
    .insert([{
      customer_name: name,
      phone: phone,
      address: address,
      items: cart,
      total: total
    }]);

  if (error) {
    alert(error.message);
  } else {
    alert("Order placed successfully!");
    cart = [];
    showCart();
  }
}
