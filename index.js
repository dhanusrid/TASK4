let menuData = {};
let cart = JSON.parse(localStorage.getItem("cart")) || [];


const menuDiv = document.getElementById("menu");
const totalSpan = document.getElementById("total");
const searchInput = document.getElementById("search");
const vegOnly = document.getElementById("vegOnly");
const refreshBtn = document.getElementById("refreshBtn");


async function loadMenu() {
  try {
    const response = await fetch("./menu.json");
    menuData = await response.json();
    displayMenu(getAllItems());
    updateTotal();
  } catch (e) {
    console.error("Menu load error:", e);
  }
}


function getAllItems() {
  return menuData.categories.flatMap(cat => cat.items);
}


function displayMenu(items) {
  menuDiv.innerHTML = "";
  items.forEach(item => {
    menuDiv.innerHTML += `
      <div class="card">
        <h3>${item.name}</h3>
        <p>₹${item.price}</p>
        <p>${item.veg ? "🌱 Veg" : "🍗 Non-Veg"}</p>
        <button onclick="addToCart(${item.id})">Add</button>
      </div>
    `;
  });
}


function addToCart(id) {
  const item = getAllItems().find(i => i.id === id);
  cart.push(item);
  localStorage.setItem("cart", JSON.stringify(cart));
  updateTotal();
}


function updateTotal() {
  const total = cart.reduce((sum, item) => sum + item.price, 0);
  totalSpan.textContent = total;
}


function filterMenu() {
  let items = getAllItems();

  if (vegOnly.checked) {
    items = items.filter(item => item.veg);
  }

  const text = searchInput.value.toLowerCase();
  items = items.filter(item =>
    item.name.toLowerCase().includes(text)
  );

  displayMenu(items);
}


searchInput.addEventListener("input", filterMenu);
vegOnly.addEventListener("change", filterMenu);


refreshBtn.addEventListener("click", function () {
  cart = [];
  localStorage.clear();
  searchInput.value = "";
  vegOnly.checked = false;
  totalSpan.textContent = "0";
  displayMenu(getAllItems());
});


loadMenu();
