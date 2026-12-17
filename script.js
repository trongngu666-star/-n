const SNACKS = [
  {
    id: "banh-trang-tron",
    name: "Bánh tráng trộn",
    category: "savory",
    categoryLabel: "Món mặn",
    emoji: "🥗",
    image: "images/banh-trang-tron.jpg",
    price: 25000,
    desc: "Khô bò, trứng cút, xoài bào, rau răm và muối tôm chua cay."
  },
  {
    id: "lap-xuong-nuong-da",
    name: "Lạp xưởng nướng đá",
    category: "savory",
    categoryLabel: "Món mặn",
    emoji: "🌭",
    price: 18000,
    desc: "Nướng trên đá sỏi nóng giòn, chấm bột ớt cay tê chuẩn trend."
  },
  {
    id: "ca-vien-chien",
    name: "Cá viên chiên mắm tỏi",
    category: "savory",
    categoryLabel: "Món mặn",
    emoji: "🍢",
    price: 35000,
    desc: "Topping chiên giòn đảo sốt nước mắm tỏi ớt thơm lừng."
  },
  {
    id: "chan-ga-sa-tac",
    name: "Chân gà sả tắc",
    category: "savory",
    categoryLabel: "Món mặn",
    emoji: "🍗",
    price: 45000,
    desc: "Chân gà rút xương giòn sần sật, thấm vị chua cay mặn ngọt."
  },
  {
    id: "nem-chua-ran",
    name: "Nem chua rán",
    category: "savory",
    categoryLabel: "Món mặn",
    emoji: "🥢",
    price: 35000,
    desc: "Vỏ ngoài giòn rụm, bên trong mềm thơm, chấm tương ớt."
  },
  {
    id: "tokbokki-pho-mai",
    name: "Tokbokki phô mai",
    category: "savory",
    categoryLabel: "Món mặn",
    emoji: "🍲",
    price: 40000,
    desc: "Bánh gạo dẻo quyện sốt cay Hàn Quốc và phô mai kéo sợi."
  },
  {
    id: "kho-ga-la-chanh",
    name: "Khô gà lá chanh",
    category: "savory",
    categoryLabel: "Món mặn",
    emoji: "🌶️",
    price: 30000,
    desc: "Sợi gà tẩm vị đậm đà, thơm mùi lá chanh, nhâm nhi cực cuốn."
  },
  {
    id: "banh-trang-nuong",
    name: "Bánh tráng nướng",
    category: "savory",
    categoryLabel: "Món mặn",
    emoji: "🍕",
    price: 25000,
    desc: "Giòn rụm với trứng, xúc xích, hành phi và sốt mayonnaise."
  },
  {
    id: "banh-dong-xu",
    name: "Bánh đồng xu phô mai",
    category: "sweet",
    categoryLabel: "Món ngọt",
    emoji: "🪙",
    price: 30000,
    desc: "Vỏ bánh thơm bơ sữa, nhân phô mai mozzarella kéo sợi béo ngậy."
  },
  {
    id: "xoai-lac",
    name: "Xoài lắc muối ớt",
    category: "sweet",
    categoryLabel: "Món ngọt",
    emoji: "🥭",
    price: 25000,
    desc: "Xoài keo giòn chua nhẹ lắc đều cùng muối tôm và đường."
  },
  {
    id: "che-khuc-bach",
    name: "Chè khúc bạch",
    category: "sweet",
    categoryLabel: "Món ngọt",
    emoji: "🍨",
    price: 32000,
    desc: "Khúc bạch béo mịn ăn kèm nhãn, hạnh nhân rang và nước đường thanh."
  },
  {
    id: "banh-flan",
    name: "Bánh flan caramen",
    category: "sweet",
    categoryLabel: "Món ngọt",
    emoji: "🍮",
    price: 20000,
    desc: "Mềm tan vị trứng sữa, rưới thêm cà phê đá hoặc nước cốt dừa."
  },
  {
    id: "tra-sua-tran-chau",
    name: "Trà sữa trân châu đường đen",
    category: "drink",
    categoryLabel: "Đồ uống",
    emoji: "🧋",
    price: 35000,
    desc: "Trà sữa béo dịu kết hợp trân châu dai mềm nấu đường đen."
  },
  {
    id: "tra-chanh-gia-tay",
    name: "Trà chanh giã tay",
    category: "drink",
    categoryLabel: "Đồ uống",
    emoji: "🍋",
    price: 25000,
    desc: "Chanh Quảng Đông giã tay dậy hương tinh dầu, giải ngấy cực tốt."
  },
  {
    id: "tra-dao-cam-sa",
    name: "Trà đào cam sả",
    category: "drink",
    categoryLabel: "Đồ uống",
    emoji: "🍑",
    price: 32000,
    desc: "Thanh mát vị đào ngâm giòn, cam tươi và hương sả dịu nhẹ."
  },
  {
    id: "matcha-latte",
    name: "Matcha Latte đá",
    category: "drink",
    categoryLabel: "Đồ uống",
    emoji: "🍵",
    price: 38000,
    desc: "Bột trà xanh Nhật đậm vị hòa quyện cùng sữa tươi mát lạnh."
  }
];

const STORAGE_KEY = "snack_picker_cart_v1";

const state = {
  category: "all",
  search: "",
  cart: loadCart(),
  isSpinning: false
};

const snackGrid = document.getElementById("snackGrid");
const cartItemsEl = document.getElementById("cartItems");
const selectedCountEl = document.getElementById("selectedCount");
const totalPriceEl = document.getElementById("totalPrice");
const searchInput = document.getElementById("searchInput");
const filterButtons = document.querySelectorAll(".filter-btn");
const clearCartBtn = document.getElementById("clearCartBtn");
const copyOrderBtn = document.getElementById("copyOrderBtn");
const copyFeedbackEl = document.getElementById("copyFeedback");
const spinOneBtn = document.getElementById("spinOneBtn");
const spinComboBtn = document.getElementById("spinComboBtn");
const randomResultEl = document.getElementById("randomResult");

function loadCart() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function saveCart() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state.cart));
  } catch {
    // Bỏ qua nếu trình duyệt chặn localStorage
  }
}

function formatPrice(amount) {
  return `${amount.toLocaleString("vi-VN")}đ`;
}

function getFilteredSnacks() {
  const keyword = state.search.trim().toLowerCase();
  return SNACKS.filter((item) => {
    const matchCategory = state.category === "all" || item.category === state.category;
    const matchSearch =
      !keyword ||
      item.name.toLowerCase().includes(keyword) ||
      item.desc.toLowerCase().includes(keyword);
    return matchCategory && matchSearch;
  });
}

function addToCart(id, delta = 1) {
  const nextQty = (state.cart[id] || 0) + delta;
  if (nextQty <= 0) {
    delete state.cart[id];
  } else {
    state.cart[id] = nextQty;
  }
  saveCart();
  renderAll();
}

function renderSnackMedia(item) {
  if (item.image) {
    return `<img class="snack-img" src="${item.image}" alt="${item.name}" loading="lazy" data-fallback-emoji="${item.emoji}" />`;
  }
  return `<div class="snack-emoji-box" aria-hidden="true">${item.emoji}</div>`;
}

function renderCatalog() {
  const items = getFilteredSnacks();
  if (items.length === 0) {
    snackGrid.innerHTML = `<p class="empty-state">Không tìm thấy món phù hợp. Thử từ khóa khác nhé!</p>`;
    return;
  }

  snackGrid.innerHTML = items
    .map((item) => {
      const qty = state.cart[item.id] || 0;
      return `
        <article class="snack-card ${qty > 0 ? "selected" : ""}" data-id="${item.id}">
          <div>
            <div class="snack-media">
              ${renderSnackMedia(item)}
              <span class="snack-tag">${item.categoryLabel}</span>
            </div>
            <h3 class="snack-name">${item.name}</h3>
            <p class="snack-desc">${item.desc}</p>
          </div>
          <div class="snack-bottom">
            <span class="snack-price">${formatPrice(item.price)}</span>
            <button class="btn btn-primary btn-small" data-add="${item.id}" type="button">
              ${qty > 0 ? `Đã chọn (${qty}) +` : "+ Chọn món"}
            </button>
          </div>
        </article>
      `;
    })
    .join("");
}

function renderCart() {
  const entries = Object.entries(state.cart)
    .map(([id, qty]) => {
      const snack = SNACKS.find((item) => item.id === id);
      return snack ? { ...snack, qty } : null;
    })
    .filter(Boolean);

  const totalQty = entries.reduce((sum, item) => sum + item.qty, 0);
  const totalPrice = entries.reduce((sum, item) => sum + item.price * item.qty, 0);

  selectedCountEl.textContent = String(totalQty);
  totalPriceEl.textContent = formatPrice(totalPrice);
  copyOrderBtn.disabled = entries.length === 0;

  if (entries.length === 0) {
    cartItemsEl.innerHTML = `<p class="empty-state">Chưa có món nào. Hãy chọn món bên trái hoặc bấm nút quay ngẫu nhiên.</p>`;
    return;
  }

  cartItemsEl.innerHTML = entries
    .map(
      (item) => `
      <div class="cart-item">
        <div class="cart-item-lead">
          ${
            item.image
              ? `<img class="cart-thumb" src="${item.image}" alt="" data-fallback-emoji="${item.emoji}" />`
              : `<span class="cart-emoji" aria-hidden="true">${item.emoji}</span>`
          }
          <div class="cart-item-info">
            <strong>${item.name}</strong>
            <span>${formatPrice(item.price)} × ${item.qty}</span>
          </div>
        </div>
        <div class="qty-controls">
          <button class="qty-btn" data-qty-id="${item.id}" data-delta="-1" type="button" aria-label="Giảm ${item.name}">-</button>
          <span>${item.qty}</span>
          <button class="qty-btn" data-qty-id="${item.id}" data-delta="1" type="button" aria-label="Tăng ${item.name}">+</button>
        </div>
      </div>
    `
    )
    .join("");
}

function renderAll() {
  renderCatalog();
  renderCart();
}

function pickRandom(list) {
  return list[Math.floor(Math.random() * list.length)];
}

function spinSelection(isCombo) {
  if (state.isSpinning) return;
  const pool = getFilteredSnacks();
  if (pool.length === 0) return;

  state.isSpinning = true;
  spinOneBtn.disabled = true;
  spinComboBtn.disabled = true;

  let step = 0;
  const totalSteps = 10;

  const timer = setInterval(() => {
    document.querySelectorAll(".snack-card.spinning").forEach((el) => el.classList.remove("spinning"));
    const preview = pickRandom(pool);
    const card = document.querySelector(`.snack-card[data-id="${preview.id}"]`);
    if (card) card.classList.add("spinning");

    step += 1;
    if (step >= totalSteps) {
      clearInterval(timer);
      document.querySelectorAll(".snack-card.spinning").forEach((el) => el.classList.remove("spinning"));

      if (isCombo) {
        const foods = SNACKS.filter((s) => s.category !== "drink");
        const drinks = SNACKS.filter((s) => s.category === "drink");
        const chosenFood = pickRandom(foods);
        const chosenDrink = pickRandom(drinks);
        addToCart(chosenFood.id, 1);
        addToCart(chosenDrink.id, 1);
        showRandomResult(
          `<strong>Combo gợi ý:</strong> ${chosenFood.emoji} ${chosenFood.name} + ${chosenDrink.emoji} ${chosenDrink.name} (${formatPrice(chosenFood.price + chosenDrink.price)}) — đã thêm vào danh sách!`
        );
      } else {
        const chosen = pickRandom(pool);
        addToCart(chosen.id, 1);
        showRandomResult(
          `<strong>Chốt món:</strong> ${chosen.emoji} ${chosen.name} (${formatPrice(chosen.price)}) — đã thêm vào danh sách!`
        );
      }

      state.isSpinning = false;
      spinOneBtn.disabled = false;
      spinComboBtn.disabled = false;
    }
  }, 80);
}

function showRandomResult(html) {
  randomResultEl.innerHTML = html;
  randomResultEl.classList.remove("hidden");
}

function handleImageFallback(event, boxClass) {
  const img = event.target;
  if (!(img instanceof HTMLImageElement) || !img.dataset.fallbackEmoji) return;
  const fallback = document.createElement("div");
  fallback.className = boxClass;
  fallback.setAttribute("aria-hidden", "true");
  fallback.textContent = img.dataset.fallbackEmoji;
  img.replaceWith(fallback);
}

snackGrid.addEventListener("error", (event) => handleImageFallback(event, "snack-emoji-box"), true);
cartItemsEl.addEventListener("error", (event) => handleImageFallback(event, "cart-emoji"), true);

snackGrid.addEventListener("click", (event) => {
  const button = event.target.closest("[data-add]");
  if (!button) return;
  addToCart(button.dataset.add, 1);
});

cartItemsEl.addEventListener("click", (event) => {
  const button = event.target.closest("[data-qty-id]");
  if (!button) return;
  addToCart(button.dataset.qtyId, Number(button.dataset.delta));
});

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    state.category = btn.dataset.category;
    renderCatalog();
  });
});

searchInput.addEventListener("input", (event) => {
  state.search = event.target.value;
  renderCatalog();
});

clearCartBtn.addEventListener("click", () => {
  state.cart = {};
  saveCart();
  copyFeedbackEl.textContent = "";
  renderAll();
});

copyOrderBtn.addEventListener("click", async () => {
  const lines = Object.entries(state.cart)
    .map(([id, qty]) => {
      const snack = SNACKS.find((s) => s.id === id);
      return snack ? `- ${snack.name} x${qty} (${formatPrice(snack.price * qty)})` : null;
    })
    .filter(Boolean);

  if (lines.length === 0) return;

  const total = Object.entries(state.cart).reduce((sum, [id, qty]) => {
    const snack = SNACKS.find((s) => s.id === id);
    return snack ? sum + snack.price * qty : sum;
  }, 0);

  const summary = `Danh sách đồ ăn vặt:\n${lines.join("\n")}\nTổng tạm tính: ${formatPrice(total)}`;

  try {
    await navigator.clipboard.writeText(summary);
    copyFeedbackEl.textContent = "Đã sao chép danh sách vào clipboard!";
  } catch {
    copyFeedbackEl.textContent = "Không tự sao chép được, hãy kiểm tra quyền clipboard.";
  }
});

spinOneBtn.addEventListener("click", () => spinSelection(false));
spinComboBtn.addEventListener("click", () => spinSelection(true));

renderAll();
