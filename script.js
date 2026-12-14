const menuItems = [
  {id:1,name:"Classic Cappuccino",category:"Coffee",price:140,description:"Rich espresso with silky steamed milk.",image:"https://images.unsplash.com/photo-1570968915860-54d5c301fa9f?auto=format&fit=crop&w=700&q=80"},
  {id:2,name:"Iced Latte",category:"Coffee",price:160,description:"Chilled espresso, creamy milk and ice.",image:"https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=700&q=80"},
  {id:3,name:"Chocolate Brownie",category:"Dessert",price:120,description:"A soft, rich chocolate treat.",image:"https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=700&q=80"},
  {id:4,name:"Veggie Sandwich",category:"Food",price:180,description:"Fresh vegetables with a creamy house spread.",image:"https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=700&q=80"},
  {id:5,name:"Blueberry Cheesecake",category:"Dessert",price:190,description:"Creamy cheesecake with blueberry topping.",image:"https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=700&q=80"},
  {id:6,name:"French Fries",category:"Food",price:110,description:"Golden, crispy and perfectly seasoned.",image:"https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=700&q=80"}
];

let selectedCategory = "All";
let cart = [];

const menuGrid = document.getElementById("menuGrid");
const searchInput = document.getElementById("searchInput");

function renderMenu() {
  const query = searchInput.value.trim().toLowerCase();
  const filtered = menuItems.filter(item =>
    (selectedCategory === "All" || item.category === selectedCategory) &&
    item.name.toLowerCase().includes(query)
  );

  menuGrid.innerHTML = filtered.length ? filtered.map(item => `
    <article class="menu-card">
      <img src="${item.image}" alt="${item.name}" loading="lazy">
      <div class="menu-card-body">
        <div class="menu-card-top"><h3>${item.name}</h3><span class="price">₹${item.price}</span></div>
        <p>${item.description}</p>
        <button class="add-btn" onclick="addToCart(${item.id})">+ Add to cart</button>
      </div>
    </article>
  `).join("") : '<p class="empty-cart">No menu items found. Try another search.</p>';
}

function addToCart(id) {
  const existing = cart.find(item => item.id === id);
  if (existing) existing.quantity++;
  else cart.push({...menuItems.find(item => item.id === id), quantity:1});
  renderCart();
}

function changeQuantity(id, amount) {
  const item = cart.find(product => product.id === id);
  if (!item) return;
  item.quantity += amount;
  if (item.quantity <= 0) cart = cart.filter(product => product.id !== id);
  renderCart();
}

function removeFromCart(id) {
  cart = cart.filter(item => item.id !== id);
  renderCart();
}

function renderCart() {
  const cartItems = document.getElementById("cartItems");
  const count = cart.reduce((sum,item) => sum + item.quantity, 0);
  const subtotal = cart.reduce((sum,item) => sum + item.price * item.quantity, 0);
  document.getElementById("cartCount").textContent = count;
  document.getElementById("subtotal").textContent = `₹${subtotal}`;
  document.getElementById("total").textContent = `₹${subtotal + (cart.length ? 10 : 0)}`;

  cartItems.innerHTML = cart.length ? cart.map(item => `
    <div class="cart-row">
      <div><h3>${item.name}</h3><small>₹${item.price} each</small></div>
      <div class="cart-controls">
        <button class="qty-btn" onclick="changeQuantity(${item.id},-1)" aria-label="Decrease quantity">−</button>
        <strong>${item.quantity}</strong>
        <button class="qty-btn" onclick="changeQuantity(${item.id},1)" aria-label="Increase quantity">+</button>
        <button class="remove-btn" onclick="removeFromCart(${item.id})">Remove</button>
      </div>
    </div>
  `).join("") : '<p class="empty-cart">Your cart is empty. Add something tasty from our menu!</p>';
}

document.getElementById("filters").addEventListener("click", event => {
  const button = event.target.closest(".filter-btn");
  if (!button) return;
  selectedCategory = button.dataset.category;
  document.querySelectorAll(".filter-btn").forEach(btn => btn.classList.toggle("selected", btn === button));
  renderMenu();
});

searchInput.addEventListener("input", renderMenu);

document.getElementById("checkoutBtn").addEventListener("click", () => {
  if (!cart.length) {
    alert("Your cart is empty. Please add an item first.");
    return;
  }
  alert("Thank you! Your demo order has been placed. This website is not connected to a payment or delivery service.");
  cart = [];
  renderCart();
});

document.getElementById("feedbackForm").addEventListener("submit", event => {
  event.preventDefault();
  const name = document.getElementById("customerName").value.trim();
  document.getElementById("formMessage").textContent = `Thank you, ${name}! Your feedback has been recorded for this demo.`;
  event.target.reset();
});

document.getElementById("menuToggle").addEventListener("click", () => {
  document.getElementById("navLinks").classList.toggle("open");
});

document.querySelectorAll(".nav-link").forEach(link => {
  link.addEventListener("click", () => {
    document.getElementById("navLinks").classList.remove("open");
    document.querySelectorAll(".nav-link").forEach(item => item.classList.remove("active"));
    link.classList.add("active");
  });
});

renderMenu();
renderCart();
