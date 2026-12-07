// THE URBAN PLATE — edit the settings below before delivering this website.
const RESTAURANT = {
  name: "The Urban Plate",
  whatsappNumber: "919876543210", // Replace with the restaurant's WhatsApp number, country code first.
  currency: "INR"
};

const dishes = [
  {id:1,name:"Crispy Garden Bites",category:"starters",description:"Golden, crunchy bites with a bright house dip.",price:220,tag:"A GOOD START",image:"https://images.unsplash.com/photo-1541014741259-de529411b96a?auto=format&fit=crop&w=800&q=85"},
  {id:2,name:"Loaded Street Fries",category:"starters",description:"Crisp fries, herbs and our signature seasoning.",price:190,tag:"GUEST FAVOURITE",image:"https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=800&q=85"},
  {id:3,name:"The House Burger",category:"mains",description:"A juicy, stacked classic with all the good things.",price:320,tag:"THE CLASSIC",image:"https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=85"},
  {id:4,name:"Creamy Pesto Pasta",category:"mains",description:"Silky pasta, basil pesto and a little parmesan.",price:350,tag:"KITCHEN PICK",image:"https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=800&q=85"},
  {id:5,name:"Garden Fresh Bowl",category:"mains",description:"A colourful bowl of fresh, feel-good ingredients.",price:290,tag:"FRESH & BRIGHT",image:"https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=800&q=85"},
  {id:6,name:"Chocolate Indulgence",category:"desserts",description:"Rich chocolate dessert for your sweet finish.",price:210,tag:"SAVE ROOM",image:"https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=800&q=85"},
  {id:7,name:"Classic Cheesecake",category:"desserts",description:"Smooth, creamy and made for slow bites.",price:230,tag:"SWEET FAVOURITE",image:"https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=800&q=85"},
  {id:8,name:"Citrus Cooler",category:"drinks",description:"A refreshing citrus sip with a little sparkle.",price:140,tag:"COOL DOWN",image:"https://images.unsplash.com/photo-1513558161293-cdaf765edfd4?auto=format&fit=crop&w=800&q=85"},
  {id:9,name:"Iced Coffee",category:"drinks",description:"Smooth, chilled coffee for any time of day.",price:160,tag:"COFFEE BREAK",image:"https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=800&q=85"}
];

const menuGrid = document.querySelector("#menuGrid");
const cartOverlay = document.querySelector("#cartOverlay");
const cartItems = document.querySelector("#cartItems");
const cartCount = document.querySelector("#cartCount");
const cartTotal = document.querySelector("#cartTotal");
const checkoutBtn = document.querySelector("#checkoutBtn");
let cart = [];

const money = value => new Intl.NumberFormat("en-IN", {
  style: "currency", currency: RESTAURANT.currency, maximumFractionDigits: 0
}).format(value);

function renderMenu(filter = "all") {
  const visibleDishes = filter === "all" ? dishes : dishes.filter(dish => dish.category === filter);
  menuGrid.innerHTML = visibleDishes.map(dish => `
    <article class="dish-card">
      <div class="dish-image">
        <img src="${dish.image}" alt="${dish.name}" loading="lazy">
        <span class="dish-tag">${dish.tag}</span>
      </div>
      <div class="dish-info">
        <div><h3>${dish.name}</h3><p>${dish.description}</p></div>
        <span class="dish-price">${money(dish.price)}</span>
      </div>
      <button class="dish-add" data-add="${dish.id}">ADD TO ORDER +</button>
    </article>
  `).join("");
}

function showToast(message) {
  const toast = document.querySelector("#toast");
  toast.textContent = message;
  toast.classList.add("show");
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => toast.classList.remove("show"), 2200);
}

function addToCart(id) {
  const item = cart.find(entry => entry.id === id);
  if (item) item.quantity += 1;
  else cart.push({id, quantity:1});
  updateCart();
  showToast("Added to your order!");
}

function updateCart() {
  const count = cart.reduce((sum, item) => sum + item.quantity, 0);
  const total = cart.reduce((sum, item) => {
    const dish = dishes.find(d => d.id === item.id);
    return sum + dish.price * item.quantity;
  }, 0);
  cartCount.textContent = count;
  cartTotal.textContent = money(total);
  checkoutBtn.disabled = count === 0;

  if (!cart.length) {
    cartItems.innerHTML = '<p class="empty-cart">Your basket is waiting for something delicious.</p>';
    return;
  }

  cartItems.innerHTML = cart.map(item => {
    const dish = dishes.find(d => d.id === item.id);
    return `<div class="cart-line">
      <div><h3>${dish.name}</h3><small>${money(dish.price)} each</small>
        <div class="quantity">
          <button data-quantity="${dish.id}" data-change="-1" aria-label="Decrease ${dish.name}">−</button>
          <span>${item.quantity}</span>
          <button data-quantity="${dish.id}" data-change="1" aria-label="Increase ${dish.name}">+</button>
        </div>
      </div>
      <strong>${money(dish.price * item.quantity)}</strong>
    </div>`;
  }).join("");
}

function changeQuantity(id, change) {
  const item = cart.find(entry => entry.id === id);
  if (!item) return;
  item.quantity += change;
  if (item.quantity <= 0) cart = cart.filter(entry => entry.id !== id);
  updateCart();
}

function openCart() {
  cartOverlay.classList.add("open");
  cartOverlay.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  document.querySelector("#cartClose").focus();
}
function closeCart() {
  cartOverlay.classList.remove("open");
  cartOverlay.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
  document.querySelector("#cartOpen").focus();
}

document.querySelector("#menuGrid").addEventListener("click", event => {
  const button = event.target.closest("[data-add]");
  if (button) addToCart(Number(button.dataset.add));
});

document.querySelector(".filter-list").addEventListener("click", event => {
  const button = event.target.closest("[data-filter]");
  if (!button) return;
  document.querySelectorAll(".filter-btn").forEach(btn => btn.classList.toggle("active", btn === button));
  renderMenu(button.dataset.filter);
});

cartItems.addEventListener("click", event => {
  const button = event.target.closest("[data-quantity]");
  if (button) changeQuantity(Number(button.dataset.quantity), Number(button.dataset.change));
});

document.querySelector("#cartOpen").addEventListener("click", openCart);
document.querySelector("#cartClose").addEventListener("click", closeCart);
document.querySelector("#cartBackdrop").addEventListener("click", closeCart);

checkoutBtn.addEventListener("click", () => {
  if (!cart.length) return;
  const lines = cart.map(item => {
    const dish = dishes.find(d => d.id === item.id);
    return `${item.quantity} x ${dish.name} — ${money(dish.price * item.quantity)}`;
  });
  const total = cart.reduce((sum, item) => sum + dishes.find(d => d.id === item.id).price * item.quantity, 0);
  const message = `Hello ${RESTAURANT.name}! I'd like to place an order:\n\n${lines.join("\n")}\n\nSubtotal: ${money(total)}\n\nPlease confirm availability and delivery/pickup details.`;
  const number = RESTAURANT.whatsappNumber.replace(/\D/g, "");
  if (!number || number === "919876543210") {
    showToast("Demo mode: set the restaurant WhatsApp number in script.js.");
    return;
  }
  window.open(`https://wa.me/${number}?text=${encodeURIComponent(message)}`, "_blank", "noopener");
});

const menuToggle = document.querySelector("#menuToggle");
const mainNav = document.querySelector("#mainNav");
menuToggle.addEventListener("click", () => {
  const expanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!expanded));
  menuToggle.setAttribute("aria-label", expanded ? "Open navigation" : "Close navigation");
  mainNav.classList.toggle("open", !expanded);
});
mainNav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  mainNav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Open navigation");
}));

document.addEventListener("keydown", event => {
  if (event.key === "Escape" && cartOverlay.classList.contains("open")) closeCart();
});
document.querySelector("#year").textContent = new Date().getFullYear();
renderMenu();
updateCart();
