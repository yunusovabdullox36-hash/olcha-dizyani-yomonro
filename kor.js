const wrapper = document.querySelector(".kor-cardlar");
const cartList = JSON.parse(localStorage.getItem("cart")) || []; 
function renderCartItems() {
  if (!wrapper) return;
  wrapper.innerHTML = "";
    if (!cartList.length) {
      wrapper.innerHTML = `<p class="text-center">Savatcha bo'sh 😕</p>`;
    }
    cartList.forEach(item => {
      const cart = document.createElement("div");
      cart.className = "card p-3 border rounded-md flex flex-col gap-2";
        cart.innerHTML = `
          <div class="flex items-center justify-between">
            <div class="flex items-center gap-2">
              <img src="${item.thumbnail}" alt="${item.title}" class="w-16 h-16 object-cover rounded-md" />
              <div>
                <h3 class="font-semibold">${item.title}</h3>
                <p class="text-sm text-gray-500">${item.price} so'm</p>
              </div>
            </div>
            <button class="remove-fav bg-red-500 text-white rounded p-1">
        O‘chirish
      </button>
          </div>
        `;
      wrapper.appendChild(cart);
    });
    document.querySelectorAll(".remove-fav").forEach(button => {
      button.addEventListener("click", function() {
        const id = this.closest(".card").dataset.id;
        removeFromCart(id);
      });
    });
  }
function removeFromCart(id) {
  const updated = cartList.filter(c => c.id !== id);
  localStorage.setItem("cart", JSON.stringify(updated));
  location.reload();
}
renderCartItems();