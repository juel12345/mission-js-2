let cartCount = 0;

const container = document.getElementById("product-container");
const modal = document.getElementById("modal");
const content = document.getElementById("modal-content");
const pendingContainer = document.getElementById("pending-container");

loadAll();
loadPending();


function loadAll(){
  fetch("https://fakestoreapi.com/products")
    .then(r => r.json())
    .then(displayProducts);
}


function loadCategory(category){
  fetch(`https://fakestoreapi.com/products/category/${category}`)
    .then(r => r.json())
    .then(displayProducts);
}

function displayProducts(products){
  container.innerHTML = products.map(p => `
    <div class="bg-white p-4 rounded shadow">
      <img src="${p.image}" class="h-40 w-32 mx-auto object-contain">
      <span class="text-xs bg-blue-100 px-2 rounded">${p.category}</span>
      <h3 class="font-bold mt-1">${p.title.slice(0,30)}</h3>
      <p class="font-semibold">$${p.price}</p>

      <div class="flex justify-between mt-2">
        <button onclick="loadDetails(${p.id})"
          class="border px-4 py-2 rounded hover:bg-slate-500 hover:text-white transition">
          <i class="fa-solid fa-eye"></i> Details
        </button>

        <button onclick="addToCart()"
          class="px-4 py-2 rounded hover:bg-blue-600 hover:text-white transition">
          <i class="fa-solid fa-cart-arrow-down"></i> Add
        </button>
      </div>
    </div>
  `).join("");
}


function loadDetails(id){
  fetch(`https://fakestoreapi.com/products/${id}`)
    .then(r => r.json())
    .then(p => {
      content.innerHTML = `
        <img src="${p.image}" class="h-40 mx-auto object-contain">
        <h2 class="font-bold mt-2">${p.title}</h2>
        <p>$${p.price}</p>
        <p class="text-sm mt-2">${p.description}</p>
        <button onclick="closeModal()"
          class="bg-red-500 text-white px-4 py-1 rounded mt-3">
          Close
        </button>
      `;
      modal.classList.remove("hidden");
      modal.classList.add("flex");
    });
}

function closeModal(){
  modal.classList.add("hidden");
}

function addToCart(){
  cartCount++;
  document.getElementById("cart-count").innerText = cartCount;
}


function loadPending(){
  fetch("https://fakestoreapi.com/products")
    .then(r => r.json())
    .then(data => {
      const pending = data.slice(0,3); 
      pendingContainer.innerHTML = pending.map(p => `
        <div class="bg-white p-4 rounded shadow">
          <img src="${p.image}" class="h-32 mx-auto object-contain">
          <h3 class="font-bold mt-2">${p.title.slice(0,25)}</h3>
          <p class="font-semibold">$${p.price}</p>

          <div class="flex justify-between mt-2">
            <button onclick="loadDetails(${p.id})"
              class="border px-4 py-2 rounded hover:bg-slate-500 hover:text-white transition">
              <i class="fa-solid fa-eye"></i> Details
            </button>

            <button onclick="addToCart()"
              class="px-4 py-2 rounded hover:bg-blue-600 hover:text-white transition">
              <i class="fa-solid fa-cart-arrow-down"></i> Add
            </button>
          </div>
        </div>
      `).join("");
    });
}
