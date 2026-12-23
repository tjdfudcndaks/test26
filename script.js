/* ============================================================
   1. 데이터 — 다음 단계에서 데이터베이스 표로 옮길 부분
   ============================================================ */

// 상품 분류
const CATEGORIES = ["주방용품", "욕실", "세탁", "잡동사니"];

// 상품
const PRODUCTS = [
  { id: 1, name: "손잡이 원목 도마", category: "주방용품", price: 18900, stock: 25, image: "img/product-1.svg",
    size: "가로 25 x 세로 36cm", material: "원목", description: "둥근 손잡이가 있어 벽에 걸어 말리기 좋은 도마예요. 재료를 썰어 그대로 냄비로 옮길 수 있는 크기입니다." },
  { id: 2, name: "실리콘 조리도구 4종과 통", category: "주방용품", price: 24800, stock: 18, image: "img/product-2.svg",
    size: "길이 28cm", material: "실리콘, 나무", description: "뒤집개, 숟가락, 주걱, 국자를 통 하나에 꽂아 두고 쓰세요. 끝이 부드러워 코팅 팬에도 쓰기 편합니다." },
  { id: 3, name: "도톰한 순면 수건 5장", category: "욕실", price: 22000, stock: 40, image: "img/product-3.svg",
    size: "가로 40 x 세로 80cm", material: "면 100%", description: "다섯 가지 색이라 가족마다 하나씩 정해 쓰기 좋아요. 도톰해서 머리까지 한 장으로 닦을 수 있습니다." },
  { id: 4, name: "물 빠지는 비누 받침", category: "욕실", price: 6500, stock: 50, image: "img/product-4.svg",
    size: "가로 13 x 세로 9cm", material: "플라스틱", description: "바닥 틈으로 물이 빠져 비누가 무르지 않아요. 아래 물받이는 분리해서 씻으면 됩니다. 비누는 들어 있지 않아요." },
  { id: 5, name: "손잡이 빨래 바구니", category: "세탁", price: 15900, stock: 20, image: "img/product-5.svg",
    size: "가로 45 x 높이 32cm", material: "플라스틱", description: "옆면이 뚫려 있어 젖은 빨래를 담아도 바람이 통해요. 양손으로 잡기 쉬운 넓은 테두리입니다." },
  { id: 6, name: "꽉 잡는 빨래집게 24개", category: "세탁", price: 5900, stock: 60, image: "img/product-6.svg",
    size: "길이 8cm", material: "플라스틱, 나무, 스테인리스", description: "하늘색, 녹색, 나무색이 8개씩 들어 있어요. 두꺼운 수건도 집을 수 있게 입구가 넓습니다." },
  { id: 7, name: "뚜껑 잠기는 정리함", category: "잡동사니", price: 12000, stock: 30, image: "img/product-7.svg",
    size: "가로 38 x 높이 24cm", material: "플라스틱", description: "양쪽 잠금이 있어 겹쳐 쌓아도 뚜껑이 밀리지 않아요. 앞면 이름표에 무엇이 들었는지 적어 두세요." },
  { id: 8, name: "소리 없는 탁상시계", category: "잡동사니", price: 16500, stock: 15, image: "img/product-8.svg",
    size: "지름 16cm", material: "나무, 유리", description: "초침이 부드럽게 흘러 째깍거리는 소리가 없어요. 침대 옆이나 공부하는 책상에 두기 좋습니다." }
];

// 회원 등급: 누적 구매 금액이 minSpent 이상이면 그 등급이 됩니다
const GRADES = [
  { id: 1, name: "씨앗", rate: 1, minSpent: 0,      image: "img/grade-1.svg" },
  { id: 2, name: "새싹", rate: 3, minSpent: 50000,  image: "img/grade-2.svg" },
  { id: 3, name: "덩굴", rate: 5, minSpent: 150000, image: "img/grade-3.svg" },
  { id: 4, name: "대박", rate: 7, minSpent: 300000, image: "img/grade-4.svg" }
];

// 첫 화면 슬라이드
const SLIDES = [
  { image: "img/slide-1.svg", category: "주방용품", title: "오늘 저녁은 도마부터 바꿔 볼까요", alt: "도마와 냄비, 조리도구가 놓인 주방" },
  { image: "img/slide-2.svg", category: "욕실",     title: "씻고 나면 보송한 수건 한 장", alt: "세면대 옆에 수건과 비누 받침이 있는 욕실" },
  { image: "img/slide-3.svg", category: "세탁",     title: "볕 좋은 날엔 빨래부터 널어요", alt: "마당 빨랫줄에 널린 빨래와 빨래 바구니" },
  { image: "img/slide-4.svg", category: "잡동사니", title: "자리 없던 물건에 자리를 만들어요", alt: "정리함과 시계가 놓인 나무 선반" }
];

const JOIN_POINT = 3000;      // 가입 포인트
const SLIDE_SECONDS = 6;      // 슬라이드가 바뀌는 간격(초)


/* ============================================================
   2. 저장소 — 지금은 브라우저(localStorage)에 저장합니다.
      데이터베이스를 연결할 때는 이 부분을 바꾸면 됩니다.
      users     : id, email, name, salt, passwordHash, point, totalSpent, createdAt
      orders    : id, userId, items, productTotal, usedPoint, paidTotal, earnedPoint,
                  gradeName, receiver, phone, address, status, createdAt
      pointLogs : id, userId, amount, balance, memo, createdAt
      carts     : { 회원 id 또는 "guest": [{ productId, qty }] }
      stocks    : { 상품 id: 남은 수량 }
      session   : 로그인한 회원 id

      주의: 브라우저 저장소는 사용자가 직접 고칠 수 있습니다.
      실제로 운영할 때는 로그인, 재고, 포인트 계산을 서버에서 해야 합니다.
   ============================================================ */
const memory = {}; // 브라우저 저장소를 쓸 수 없을 때 대신 씁니다

const db = {
  read(table, empty) {
    try {
      const text = localStorage.getItem("daebak_" + table);
      return text === null ? (memory[table] ?? empty) : JSON.parse(text);
    } catch (e) {
      return memory[table] ?? empty;
    }
  },
  write(table, value) {
    memory[table] = value;
    try { localStorage.setItem("daebak_" + table, JSON.stringify(value)); } catch (e) { /* memory 에만 남김 */ }
  },
  insert(table, row) {
    const rows = this.read(table, []);
    const saved = { id: rows.reduce((max, r) => Math.max(max, r.id), 0) + 1, ...row, createdAt: new Date().toISOString() };
    this.write(table, [...rows, saved]);
    return saved;
  },
  update(table, id, changes) {
    this.write(table, this.read(table, []).map(r => (r.id === id ? { ...r, ...changes } : r)));
  },
  ofUser(table, userId) {
    return this.read(table, []).filter(r => r.userId === userId).reverse();
  }
};


/* ============================================================
   3. 공통 도구
   ============================================================ */
const $ = selector => document.querySelector(selector);
const number = n => n.toLocaleString("ko-KR");
const won = n => number(n) + "원";
const point = n => number(n) + "P";
const date = iso => new Date(iso).toLocaleString("ko-KR", { dateStyle: "long", timeStyle: "short" });

// 사용자가 입력한 글자가 HTML 로 실행되지 않게 바꿉니다
const esc = text => String(text).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

const url = (path, params = {}) => {
  const query = new URLSearchParams(Object.entries(params).filter(([, v]) => v)).toString();
  return "#" + path + (query ? "?" + query : "");
};

let toastTimer;
function toast(message) {
  $("#toast").textContent = message;
  $("#toast").classList.add("on");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => $("#toast").classList.remove("on"), 2600);
}

// 입력 칸 아래에 오류를 보여 줍니다. errors = { 입력칸id: "문구" }
function showErrors(form, errors) {
  form.querySelectorAll(".field input").forEach(input => {
    const box = document.getElementById(input.id + "-error");
    if (!box) return;
    box.textContent = errors[input.id] || "";
    input.setAttribute("aria-invalid", errors[input.id] ? "true" : "false");
    input.setAttribute("aria-describedby", box.id);
  });
  const first = Object.keys(errors)[0];
  if (first) document.getElementById(first).focus();
  return !first;
}


/* ============================================================
   4. 회원 · 등급 · 포인트
   ============================================================ */
const currentUser = () => {
  const id = db.read("session", null);
  return db.read("users", []).find(u => u.id === id) || null;
};
const gradeOf = spent => [...GRADES].reverse().find(g => spent >= g.minSpent);
const earnPoint = (paid, grade) => Math.floor(paid * grade.rate / 100);

// 비밀번호를 그대로 저장하지 않고 되돌릴 수 없는 값으로 바꿉니다
async function hashPassword(password, salt) {
  if (window.crypto && crypto.subtle) {
    const bytes = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(salt + password));
    return Array.from(new Uint8Array(bytes), b => b.toString(16).padStart(2, "0")).join("");
  }
  // https 가 아닌 주소에서 미리 볼 때만 쓰는 간단한 방식
  let h = 5381;
  for (const c of salt + password) h = ((h * 33) ^ c.codePointAt(0)) >>> 0;
  return "simple-" + h.toString(16);
}

function changePoint(userId, amount, memo) {
  const user = db.read("users", []).find(u => u.id === userId);
  const balance = user.point + amount;
  db.update("users", userId, { point: balance });
  db.insert("pointLogs", { userId, amount, balance, memo });
}

function startSession(userId) {
  // 로그인 전에 담아 둔 상품을 회원 장바구니에 합칩니다
  const guest = getCart();
  db.write("session", userId);
  guest.forEach(item => addToCart(item.productId, item.qty));
  const carts = db.read("carts", {});
  delete carts.guest;
  db.write("carts", carts);
}

$("#joinForm").addEventListener("submit", async event => {
  event.preventDefault();
  const form = event.target;
  const name = form.elements.name.value.trim();
  const email = form.elements.email.value.trim().toLowerCase();
  const password = form.elements.password.value;
  const taken = () => db.read("users", []).some(u => u.email === email);

  const errors = {};
  if (!name) errors.joinName = "이름을 입력해 주세요.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.joinEmail = "name@example.com 형식으로 입력해 주세요.";
  else if (taken()) errors.joinEmail = "이미 가입한 이메일이에요. 로그인해 주세요.";
  if (password.length < 8) errors.joinPassword = "비밀번호를 8자 이상 입력해 주세요.";
  if (password !== form.elements.password2.value) errors.joinPassword2 = "비밀번호가 서로 달라요.";
  else if (!password) errors.joinPassword2 = "비밀번호를 한 번 더 입력해 주세요.";
  if (!form.elements.age.checked) errors.joinAge = "만 14세 이상만 가입할 수 있어요.";
  if (!showErrors(form, errors)) return;

  const salt = Date.now().toString(36) + Math.random().toString(36).slice(2);
  const passwordHash = await hashPassword(password, salt);
  if (taken()) return; // 버튼을 두 번 눌러도 한 번만 가입
  const user = db.insert("users", { email, name, salt, passwordHash, point: 0, totalSpent: 0 });
  changePoint(user.id, JOIN_POINT, "회원가입 축하 포인트");
  startSession(user.id);
  form.reset();
  toast(`가입했어요. ${point(JOIN_POINT)}를 드렸습니다.`);
  goNext("/mypage");
});

$("#loginForm").addEventListener("submit", async event => {
  event.preventDefault();
  const form = event.target;
  const email = form.elements.email.value.trim().toLowerCase();
  const user = db.read("users", []).find(u => u.email === email);
  const ok = user && user.passwordHash === await hashPassword(form.elements.password.value, user.salt);
  $("#login-error").textContent = ok ? "" : "이메일이나 비밀번호가 맞지 않아요. 다시 확인해 주세요.";
  if (!ok) return;
  startSession(user.id);
  form.reset();
  toast(`${user.name}님, 로그인했어요.`);
  goNext("/");
});

$("#logoutBtn").addEventListener("click", () => {
  db.write("session", null);
  $("#checkoutForm").reset(); // 다음 사람에게 받는 분 정보가 보이지 않게
  toast("로그아웃했어요.");
  location.hash === "#/" ? route() : (location.hash = "#/");
});

// 로그인 화면으로 오기 전에 보던 화면으로 돌아갑니다
function goNext(fallback) {
  const next = readHash().params.get("next");
  location.hash = "#" + (next && next.startsWith("/") ? next : fallback);
}


/* ============================================================
   5. 상품 목록 · 검색 · 분류 필터 · 상세
   ============================================================ */
const findProduct = id => PRODUCTS.find(p => p.id === Number(id));
const stockOf = id => db.read("stocks", {})[id] ?? findProduct(id).stock;

function productCard(p, level = "h2") {
  const sold = stockOf(p.id) < 1;
  // 화면 제목 순서에 맞게 h2 / h3 을 고르되 모양은 같습니다
  return `
    <article class="card">
      <a class="stage" href="#/product/${p.id}" tabindex="-1" aria-hidden="true">
        <img src="${p.image}" alt="" width="400" height="400">
        ${sold ? '<span class="sold">품절</span>' : ""}
      </a>
      <div class="tag">
        <h3 aria-level="${level === "h2" ? 2 : 3}"><a href="#/product/${p.id}">${esc(p.name)}</a></h3>
        <div class="tag-row">
          <span class="price">${won(p.price)}</span>
          <button type="button" class="btn btn-line" data-add="${p.id}" aria-label="${esc(p.name)} 담기" ${sold ? "disabled" : ""}>${sold ? "품절" : "담기"}</button>
        </div>
      </div>
    </article>`;
}

function renderHome() {
  $("#homeShelves").innerHTML = CATEGORIES.map(category => `
    <div>
      <div class="shelf-head">
        <h2>${category}</h2>
        <a href="${url("/products", { category })}" aria-label="${category} 모두 보기">모두 보기</a>
      </div>
      <div class="shelf">${PRODUCTS.filter(p => p.category === category).slice(0, 2).map(p => productCard(p, "h3")).join("")}</div>
    </div>`).join("");
  $("#gradeLead").textContent = `가입하면 ${point(JOIN_POINT)}를 드리고, 결제할 때마다 등급에 따라 포인트가 쌓여요. 등급은 누적 구매 금액으로 정해집니다.`;
  $("#homeGrades").innerHTML = gradeItems();
}

function gradeItems(currentId) {
  return GRADES.map(g => `
    <li ${g.id === currentId ? 'aria-current="true"' : ""}>
      <img src="${g.image}" alt="" width="150" height="150">
      <strong>${g.name}</strong>
      <span class="rate">${g.rate}%</span>
      <small>${g.minSpent ? won(g.minSpent) + " 이상" : "가입하면 바로"}</small>
    </li>`).join("");
}

function renderProducts({ params }) {
  const q = (params.get("q") || "").trim();
  const category = CATEGORIES.includes(params.get("category")) ? params.get("category") : "";
  const words = q.toLowerCase().split(/\s+/).filter(Boolean);
  const list = PRODUCTS.filter(p => {
    const text = `${p.name} ${p.category} ${p.description}`.toLowerCase();
    return (!category || p.category === category) && words.every(w => text.includes(w));
  });

  $("#searchInput").value = q;
  $("#listTitle").textContent = q ? `'${q}' 검색 결과` : category || "전체 상품";
  $("#filters").innerHTML = ["", ...CATEGORIES].map(c =>
    `<a href="${esc(url("/products", { category: c, q }))}" ${c === category ? 'aria-current="true"' : ""}>${c || "전체"}</a>`).join("");
  $("#listCount").textContent = list.length
    ? `상품 ${list.length}개`
    : "맞는 상품이 없어요. 다른 낱말로 찾거나 분류를 '전체'로 바꿔 보세요.";
  $("#productList").innerHTML = list.map(p => productCard(p)).join("");
}

function renderProduct({ id }) {
  const p = findProduct(id);
  if (!p) return false;
  const stock = stockOf(p.id);
  const user = currentUser();
  const grade = gradeOf(user ? user.totalSpent : 0);
  $("#productDetail").innerHTML = `
    <div class="detail">
      <div class="stage"><img src="${p.image}" alt="${esc(p.name)}" width="400" height="400"></div>
      <div>
        <a class="cat" href="${url("/products", { category: p.category })}">${p.category}</a>
        <h1>${esc(p.name)}</h1>
        <p class="price">${won(p.price)}</p>
        <p class="desc">${esc(p.description)}</p>
        <dl class="spec">
          <div><dt>크기</dt><dd>${esc(p.size)}</dd></div>
          <div><dt>소재</dt><dd>${esc(p.material)}</dd></div>
          <div><dt>남은 수량</dt><dd>${stock ? stock + "개" : "품절"}</dd></div>
          <div><dt>적립</dt><dd><span id="detailEarn"></span> (${user ? "내" : "가입하면"} ${grade.name} 등급 ${grade.rate}%)</dd></div>
        </dl>
        ${stock ? `
        <div class="detail-qty">${stepper(1, stock, p, "detail")}<strong id="detailTotal"></strong></div>
        <div class="actions">
          <button type="button" class="btn btn-line" id="detailAdd">장바구니 담기</button>
          <button type="button" class="btn btn-main" id="detailBuy">바로 주문</button>
        </div>` : '<button type="button" class="btn btn-wide" disabled>품절된 상품이에요</button>'}
      </div>
    </div>`;

  let qty = 1;
  const refresh = () => {
    $("#detailEarn").textContent = point(earnPoint(p.price * qty, grade));
    if (stock) $("#detailTotal").textContent = won(p.price * qty);
  };
  refresh();
  if (stock) {
    bindStepper($("#productDetail .stepper"), stock, value => { qty = value; refresh(); });
    $("#detailAdd").onclick = () => addWithToast(p.id, qty);
    $("#detailBuy").onclick = () => { location.hash = url("/checkout", { buy: `${p.id}:${qty}` }); };
  }
  document.title = `${p.name} | 대박이야`;
}

// 수량 조절 칸
function stepper(qty, max, p, key) {
  return `<span class="stepper" data-id="${p.id}">
    <button type="button" data-step="-1" data-focus="${key}-minus" aria-label="${esc(p.name)} 수량 줄이기" ${qty <= 1 ? "disabled" : ""}>−</button>
    <input inputmode="numeric" maxlength="3" value="${qty}" data-focus="${key}-input" aria-label="${esc(p.name)} 수량">
    <button type="button" data-step="1" data-focus="${key}-plus" aria-label="${esc(p.name)} 수량 늘리기" ${qty >= max ? "disabled" : ""}>+</button>
  </span>`;
}
function bindStepper(box, max, onChange) {
  const input = box.querySelector("input");
  let qty = Number(input.value);
  const set = value => {
    const wanted = Math.floor(Number(value)) || 1;
    qty = Math.min(Math.max(wanted, 1), max);
    if (wanted > max) toast(`지금은 ${max}개까지 담을 수 있어요.`);
    input.value = qty;
    box.querySelector('[data-step="-1"]').disabled = qty <= 1;
    box.querySelector('[data-step="1"]').disabled = qty >= max;
    onChange(qty);
  };
  box.querySelectorAll("button").forEach(b => (b.onclick = () => set(qty + Number(b.dataset.step))));
  input.onchange = () => set(input.value);
}

$("#searchForm").addEventListener("submit", event => {
  event.preventDefault();
  location.hash = url("/products", { q: $("#searchInput").value.trim() });
});


/* ============================================================
   6. 장바구니
   ============================================================ */
const cartKey = () => db.read("session", null) ?? "guest";
const getCart = () => (db.read("carts", {})[cartKey()] || []).filter(i => findProduct(i.productId));

function setCart(items) {
  db.write("carts", { ...db.read("carts", {}), [cartKey()]: items });
  renderHeader();
}

// 담은 뒤 수량을 돌려줍니다. 재고보다 많이 담을 수는 없습니다
function addToCart(productId, qty) {
  const cart = getCart();
  const item = cart.find(i => i.productId === productId);
  const before = item ? item.qty : 0;
  const after = Math.min(before + qty, stockOf(productId));
  if (after <= before) return 0;
  if (item) item.qty = after; else cart.push({ productId, qty: after });
  setCart(cart);
  return after - before;
}

function addWithToast(productId, qty) {
  const added = addToCart(productId, qty);
  if (!added) toast("남은 수량을 이미 모두 담았어요.");
  else if (added < qty) toast(`남은 수량만큼 ${added}개만 담았어요.`);
  else toast("장바구니에 담았어요.");
}

document.addEventListener("click", event => {
  const button = event.target.closest("[data-add]");
  if (button) addWithToast(Number(button.dataset.add), 1);
});

// 상품 정보와 합쳐서 돌려줍니다. 재고가 줄었으면 수량도 맞춥니다
const cartRows = items => items.map(i => {
  const product = findProduct(i.productId);
  const stock = stockOf(product.id);
  return { product, stock, qty: Math.min(i.qty, stock) };
});
const sumRows = rows => rows.reduce((sum, r) => sum + r.product.price * r.qty, 0);

function renderCart() {
  const rows = cartRows(getCart());
  const box = $("#cartBody");
  if (!rows.length) {
    box.innerHTML = `<div class="empty"><p>아직 담은 상품이 없어요.</p><a class="btn btn-main" href="#/products">전체 상품 보기</a></div>`;
    return;
  }
  const total = sumRows(rows);
  const count = rows.reduce((n, r) => n + r.qty, 0);
  const user = currentUser();
  const grade = gradeOf(user ? user.totalSpent : 0);
  const focused = document.activeElement && document.activeElement.dataset.focus;

  box.innerHTML = `
    <div class="split">
      <ul class="cart-list">${rows.map(({ product: p, stock, qty }) => `
        <li class="cart-item">
          <a class="thumb" href="#/product/${p.id}" tabindex="-1" aria-hidden="true"><img src="${p.image}" alt="" width="96" height="96"></a>
          <div>
            <h2><a href="#/product/${p.id}">${esc(p.name)}</a></h2>
            <span class="unit">${won(p.price)}</span>
          </div>
          <span class="sum">${stock ? won(p.price * qty) : "품절"}</span>
          <div class="controls">
            ${stock ? stepper(qty, stock, p, p.id) : "<span>지금은 주문할 수 없어요</span>"}
            <button type="button" class="text-btn" data-remove="${p.id}" aria-label="${esc(p.name)} 삭제">삭제</button>
          </div>
        </li>`).join("")}
      </ul>
      <aside class="summary">
        <h2>합계</h2>
        <dl>
          <div><dt>상품 수</dt><dd>${count}개</dd></div>
          <div><dt>적립 포인트 (${grade.name} ${grade.rate}%)</dt><dd>${point(earnPoint(total, grade))}</dd></div>
          <div class="total"><dt>상품 합계</dt><dd>${won(total)}</dd></div>
        </dl>
        <button type="button" class="btn btn-main btn-wide" id="goCheckout" ${count ? "" : "disabled"}>주문하기</button>
      </aside>
    </div>`;

  box.querySelectorAll(".stepper").forEach(el => {
    const id = Number(el.dataset.id);
    bindStepper(el, stockOf(id), qty => {
      setCart(getCart().map(i => (i.productId === id ? { ...i, qty } : i)));
      renderCart();
    });
  });
  box.querySelectorAll("[data-remove]").forEach(b => (b.onclick = () => {
    setCart(getCart().filter(i => i.productId !== Number(b.dataset.remove)));
    renderCart();
    toast("장바구니에서 삭제했어요.");
    $("#main").focus({ preventScroll: true });
  }));
  $("#goCheckout").onclick = () => { location.hash = "#/checkout"; };

  // 수량을 바꾼 뒤에도 키보드 위치를 그대로 둡니다
  if (focused) {
    const el = box.querySelector(`[data-focus="${focused}"]`);
    if (el) (el.disabled ? el.closest(".stepper").querySelector("input") : el).focus({ preventScroll: true });
  }
}


/* ============================================================
   7. 체험 결제
   ============================================================ */
// '바로 주문'이면 그 상품만, 아니면 장바구니 전체를 주문합니다
function checkoutItems(params) {
  const buy = /^(\d+):(\d+)$/.exec(params.get("buy") || "");
  if (!buy) return getCart();
  return findProduct(buy[1]) && Number(buy[2]) > 0 ? [{ productId: Number(buy[1]), qty: Number(buy[2]) }] : [];
}

function renderCheckout({ params }) {
  const user = currentUser();
  if (!user) {
    toast("주문하려면 로그인해 주세요.");
    location.replace(url("/login", { next: location.hash.slice(1) }));
    return;
  }
  const rows = cartRows(checkoutItems(params)).filter(r => r.qty > 0);
  if (!rows.length) { location.replace("#/cart"); return; }

  const form = $("#checkoutForm");
  showErrors(form, {});
  $("#checkout-error").textContent = "";
  if (!form.elements.receiver.value) form.elements.receiver.value = user.name;
  form.elements.usePoint.value = 0;
  $("#pointBalance").textContent = `(가진 포인트 ${point(user.point)})`;
  $("#checkoutItems").innerHTML = rows.map(r =>
    `<li><span>${esc(r.product.name)} ${r.qty}개</span><b>${won(r.product.price * r.qty)}</b></li>`).join("");
  renderPayment();
}

// 결제 금액을 계산합니다. 화면 표시와 주문 저장이 같은 계산을 씁니다
function calcPayment() {
  const user = currentUser();
  const rows = cartRows(checkoutItems(readHash().params)).filter(r => r.qty > 0);
  const productTotal = sumRows(rows);
  const typed = Number($("#usePoint").value.replace(/\D/g, "")) || 0;
  const usedPoint = Math.min(typed, user.point, productTotal);
  const paidTotal = productTotal - usedPoint;
  const grade = gradeOf(user.totalSpent);
  return { user, rows, productTotal, usedPoint, paidTotal, grade, earnedPoint: earnPoint(paidTotal, grade) };
}

function renderPayment() {
  const pay = calcPayment();
  $("#checkoutSummary").innerHTML = `
    <div><dt>상품 합계</dt><dd>${won(pay.productTotal)}</dd></div>
    <div><dt>포인트 사용</dt><dd>${pay.usedPoint ? "-" : ""}${point(pay.usedPoint)}</dd></div>
    <div><dt>적립 예정 (${pay.grade.name} ${pay.grade.rate}%)</dt><dd>${point(pay.earnedPoint)}</dd></div>
    <div class="total"><dt>결제 금액</dt><dd>${won(pay.paidTotal)}</dd></div>`;
}

$("#usePoint").addEventListener("input", renderPayment);
$("#usePoint").addEventListener("change", () => { $("#usePoint").value = calcPayment().usedPoint; });
$("#useAllPoint").addEventListener("click", () => {
  $("#usePoint").value = currentUser().point;
  $("#usePoint").value = calcPayment().usedPoint;
  renderPayment();
});

$("#checkoutForm").addEventListener("submit", event => {
  event.preventDefault();
  const form = event.target;
  const value = name => form.elements[name].value.trim();
  if (!currentUser()) { route(); return; } // 다른 탭에서 로그아웃한 경우

  const errors = {};
  if (!value("receiver")) errors.receiver = "받는 분 이름을 입력해 주세요.";
  if (!/^0\d{8,10}$/.test(value("phone").replace(/[-\s]/g, ""))) errors.phone = "0으로 시작하는 전화번호를 입력해 주세요.";
  if (!value("address")) errors.address = "주소를 입력해 주세요.";
  if (!showErrors(form, errors)) return;

  // 화면을 보는 사이 재고가 바뀌었으면 주문하지 않고 알려 줍니다
  const { params } = readHash();
  const short = checkoutItems(params).find(i => stockOf(i.productId) > 0 && i.qty > stockOf(i.productId));
  const pay = calcPayment();
  if (short || !pay.rows.length) {
    if (!params.get("buy")) setCart(getCart().map(i => ({ ...i, qty: Math.min(i.qty, stockOf(i.productId)) })).filter(i => i.qty > 0));
    renderCheckout(readHash());
    $("#checkout-error").textContent = short
      ? `${findProduct(short.productId).name} 재고가 ${stockOf(short.productId)}개 남았어요. 수량을 다시 확인해 주세요.` : "";
    if (short && params.get("buy")) history.replaceState(null, "", url("/checkout", { buy: `${short.productId}:${stockOf(short.productId)}` }));
    return;
  }

  // 1) 주문 저장
  const order = db.insert("orders", {
    userId: pay.user.id,
    items: pay.rows.map(r => ({ productId: r.product.id, name: r.product.name, price: r.product.price, qty: r.qty })),
    productTotal: pay.productTotal, usedPoint: pay.usedPoint, paidTotal: pay.paidTotal, earnedPoint: pay.earnedPoint,
    gradeName: pay.grade.name, receiver: value("receiver"), phone: value("phone"), address: value("address"),
    status: "체험 결제 완료"
  });
  // 2) 재고 줄이기
  const stocks = db.read("stocks", {});
  pay.rows.forEach(r => { stocks[r.product.id] = r.stock - r.qty; });
  db.write("stocks", stocks);
  // 3) 누적 구매 금액과 포인트
  db.update("users", pay.user.id, { totalSpent: pay.user.totalSpent + pay.paidTotal });
  if (pay.usedPoint) changePoint(pay.user.id, -pay.usedPoint, `주문 ${order.id}번에 사용`);
  if (pay.earnedPoint) changePoint(pay.user.id, pay.earnedPoint, `주문 ${order.id}번 적립 (${pay.grade.name} ${pay.grade.rate}%)`);
  // 4) 장바구니에서 주문한 상품 빼기
  if (!params.get("buy")) setCart([]);

  location.replace(url("/mypage", { done: order.id })); // 뒤로 가기로 같은 주문을 또 하지 않게
});


/* ============================================================
   8. 마이페이지
   ============================================================ */
function renderMypage({ params }) {
  const user = currentUser();
  if (!user) { location.replace(url("/login", { next: "/mypage" })); return; }
  const grade = gradeOf(user.totalSpent);
  const next = GRADES[GRADES.indexOf(grade) + 1];
  const orders = db.ofUser("orders", user.id);
  const logs = db.ofUser("pointLogs", user.id);
  const done = orders.find(o => o.id === Number(params.get("done")));

  $("#mypageBody").innerHTML = `
    ${done ? `<div class="done" role="status"><h2>주문 ${done.id}번을 남겼어요</h2>
      <p>${point(done.earnedPoint)}가 쌓였습니다.${done.gradeName !== grade.name && done === orders[0] ? ` 이제 ${grade.name} 등급이라 다음 주문부터 ${grade.rate}% 쌓여요.` : ""}</p></div>` : ""}

    <div class="me">
      <div class="me-grade">
        <img src="${grade.image}" alt="" width="112" height="112">
        <div>
          <h2>${esc(user.name)}님은 ${grade.name} 등급</h2>
          <p class="me-email">${esc(user.email)}</p>
          ${next ? `
          <progress max="${next.minSpent - grade.minSpent}" value="${user.totalSpent - grade.minSpent}" aria-label="${next.name} 등급까지 진행"></progress>
          <p>${won(next.minSpent - user.totalSpent)} 더 구매하면 ${next.name} 등급</p>` : "<p>가장 높은 등급이에요.</p>"}
        </div>
      </div>
      <div class="me-point">
        <span>쓸 수 있는 포인트</span>
        <strong>${point(user.point)}</strong>
        <span>결제 금액의 ${grade.rate}% 적립</span>
      </div>
    </div>

    <div class="my-section">
      <h2>주문 내역</h2>
      ${orders.length ? orders.map(o => `
        <article class="order">
          <div class="order-head"><strong>주문 ${o.id}번, ${o.status}</strong><span>${date(o.createdAt)}</span></div>
          <ul class="order-items">${o.items.map(i => `<li><span>${esc(i.name)} ${i.qty}개</span><b>${won(i.price * i.qty)}</b></li>`).join("")}</ul>
          <div class="order-foot">
            <span>${esc(o.receiver)}, ${esc(o.address)}</span>
            <span>포인트 ${point(o.usedPoint)} 사용, ${point(o.earnedPoint)} 적립</span>
            <strong>결제 금액 ${won(o.paidTotal)}</strong>
          </div>
        </article>`).join("") : '<p>아직 주문이 없어요. <a href="#/products">전체 상품 보기</a></p>'}
    </div>

    <div class="my-section">
      <h2>포인트 내역</h2>
      <ul class="log">${logs.map(l => `
        <li><span>${esc(l.memo)}<small>${date(l.createdAt)}</small></span>
        <b class="${l.amount > 0 ? "plus" : ""}">${l.amount > 0 ? "+" : ""}${point(l.amount)}</b></li>`).join("")}
      </ul>
    </div>

    <div class="my-section">
      <h2>등급별 적립</h2>
      <ol class="grade-list">${gradeItems(grade.id)}</ol>
    </div>`;
}


/* ============================================================
   9. 첫 화면 슬라이드
   ============================================================ */
let slideIndex = 0;
let slideTimer = null;
let slidePaused = false;

$("#slides").innerHTML = SLIDES.map((s, i) => `
  <div class="slide">
    <img src="${s.image}" alt="${s.alt}" width="1600" height="800" ${i ? "" : 'fetchpriority="high"'}>
    <div class="slide-text wrap">
      <h2>${s.title}</h2>
      <a class="btn btn-main" href="${url("/products", { category: s.category })}">${s.category} 보기</a>
    </div>
  </div>`).join("");
$("#dots").innerHTML = SLIDES.map((s, i) => `<button type="button" data-slide="${i}" aria-label="${i + 1}번째 사진, ${s.category}"></button>`).join("");

function showSlide(index) {
  slideIndex = (index + SLIDES.length) % SLIDES.length;
  document.querySelectorAll(".slide").forEach((el, i) => el.classList.toggle("on", i === slideIndex));
  document.querySelectorAll("#dots button").forEach((el, i) =>
    i === slideIndex ? el.setAttribute("aria-current", "true") : el.removeAttribute("aria-current"));
}
function runSlides() {
  clearInterval(slideTimer);
  const visible = !$('[data-view="home"]').hidden && !document.hidden;
  if (visible && !slidePaused) slideTimer = setInterval(() => showSlide(slideIndex + 1), SLIDE_SECONDS * 1000);
}
$("#dots").addEventListener("click", event => {
  const button = event.target.closest("[data-slide]");
  if (button) { showSlide(Number(button.dataset.slide)); runSlides(); }
});
$("#slideToggle").addEventListener("click", () => {
  slidePaused = !slidePaused;
  $("#slideToggle").textContent = slidePaused ? "재생" : "멈춤";
  runSlides();
});
document.addEventListener("visibilitychange", runSlides);


/* ============================================================
   10. 화면 이동 — 주소의 # 뒤를 보고 section 하나만 보여 줍니다
   ============================================================ */
const VIEWS = {
  home:     { title: "", render: renderHome },
  products: { title: "상품", render: renderProducts },
  product:  { title: "상품", render: renderProduct },
  cart:     { title: "장바구니", render: renderCart },
  checkout: { title: "체험 결제", render: renderCheckout },
  login:    { title: "로그인", render: renderAccountForm },
  join:     { title: "회원가입", render: renderAccountForm },
  mypage:   { title: "마이페이지", render: renderMypage },
  notfound: { title: "찾는 화면이 없어요", render: () => {} }
};

function readHash() {
  const [path, query = ""] = location.hash.replace(/^#/, "").split(/\?(.*)/s);
  const [, view = "", id = ""] = path.split("/");
  return { view: view || "home", id, params: new URLSearchParams(query) };
}

function renderAccountForm({ params }) {
  if (currentUser()) { location.replace("#/mypage"); return; }
  const next = params.get("next");
  $("#toJoin").href = url("/join", { next });
  $("#toLogin").href = url("/login", { next });
  $("#login-error").textContent = "";
  $("#joinNotice").textContent = `가입하면 바로 쓸 수 있는 ${point(JOIN_POINT)}를 드려요.`;
}

function renderHeader() {
  const user = currentUser();
  document.querySelectorAll("[data-show]").forEach(el => { el.hidden = (el.dataset.show === "member") !== Boolean(user); });
  $("#cartCount").textContent = cartRows(getCart()).reduce((n, r) => n + r.qty, 0);

  const { view, id, params } = readHash();
  const product = view === "product" && findProduct(id);
  const here = product ? product.category : view === "products" ? params.get("category") || "" : null;
  $("#navList").innerHTML = ["", ...CATEGORIES].map(c =>
    `<li><a href="${url("/products", { category: c })}" ${c === here ? 'aria-current="page"' : ""}>${c || "전체"}</a></li>`).join("");
}

let firstRoute = true;
function route() {
  const hash = readHash();
  let view = Object.hasOwn(VIEWS, hash.view) ? hash.view : "notfound";
  document.title = VIEWS[view].title ? `${VIEWS[view].title} | 대박이야` : "대박이야";
  if (hash.view !== "products") $("#searchInput").value = "";
  if (VIEWS[view].render(hash) === false) view = "notfound";
  document.querySelectorAll("[data-view]").forEach(el => { el.hidden = el.dataset.view !== view; });
  renderHeader();
  runSlides();
  if (!firstRoute) {
    window.scrollTo(0, 0);
    $("#main").focus({ preventScroll: true });
  }
  firstRoute = false;
}

$("#skipLink").addEventListener("click", event => { event.preventDefault(); $("#main").focus(); });
window.addEventListener("hashchange", route);
window.addEventListener("storage", renderHeader); // 다른 탭에서 바뀐 내용 반영

showSlide(0);
route();
