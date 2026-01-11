// Data Storage
let products = [
  {
    id: 1,
    name: "مفرمة يدوية للخضروات",
    description: "مفرمة عملية وسريعة لتقطيع الخضروات والفواكه بكل سهولة",
    category: "kitchen",
    categoryName: "أدوات مطبخ",
    price: 12.0,
    cost: 10.0,
    profit: 2.0,
    image: "/images/attachments-gen-images-public-manual-food-chopper.jpg",
    inStock: true,
  },
  {
    id: 2,
    name: "حامل جوال مغناطيسي للسيارة",
    description: "حامل جوال قوي وآمن مع تثبيت مغناطيسي قوي",
    category: "car",
    categoryName: "إكسسوارات سيارات",
    price: 8.0,
    cost: 6.0,
    profit: 2.0,
    image: "/images/attachments-gen-images-public-magnetic-car-phone-holder.jpg",
    inStock: true,
  },
  {
    id: 3,
    name: "فرشاة تنظيف الوجه الكهربائية",
    description: "فرشاة تنظيف عميق للبشرة مع رأس دوار ناعم",
    category: "personal",
    categoryName: "عناية شخصية",
    price: 15.0,
    cost: 13.0,
    profit: 2.0,
    image: "/images/attachments-gen-images-public-facial-cleansing-brush.jpg",
    inStock: true,
  },
  {
    id: 4,
    name: "علب تنظيم المطبخ",
    description: "مجموعة علب تخزين محكمة الإغلاق للحفاظ على الطعام طازجاً",
    category: "home",
    categoryName: "تنظيم البيت",
    price: 18.0,
    cost: 16.0,
    profit: 2.0,
    image: "/images/attachments-gen-images-public-kitchen-storage-containers.jpg",
    inStock: true,
  },
]

let userProducts = []
let cart = []

// Initialize
document.addEventListener("DOMContentLoaded", () => {
  loadFromLocalStorage()
  renderProducts()
  renderUserProducts()
  updateCartUI()
})

// Local Storage Functions
function saveToLocalStorage() {
  localStorage.setItem("eseyShop_products", JSON.stringify(products))
  localStorage.setItem("eseyShop_userProducts", JSON.stringify(userProducts))
  localStorage.setItem("eseyShop_cart", JSON.stringify(cart))
}

function loadFromLocalStorage() {
  const savedProducts = localStorage.getItem("eseyShop_products")
  const savedUserProducts = localStorage.getItem("eseyShop_userProducts")
  const savedCart = localStorage.getItem("eseyShop_cart")

  if (savedProducts) products = JSON.parse(savedProducts)
  if (savedUserProducts) userProducts = JSON.parse(savedUserProducts)
  if (savedCart) cart = JSON.parse(savedCart)
}

// Product Rendering
function renderProducts(filter = "all") {
  const grid = document.getElementById("productsGrid")
  const filtered = filter === "all" ? products : products.filter((p) => p.category === filter)

  if (filtered.length === 0) {
    grid.innerHTML =
      '<p style="grid-column: 1/-1; text-align: center; color: var(--text-light);">لا توجد منتجات في هذا القسم</p>'
    return
  }

  grid.innerHTML = filtered
    .map(
      (product) => `
        <div class="product-card" data-category="${product.category}">
            <div style="position: relative;">
                <img src="${product.image}" alt="${product.name}" class="product-image">
            </div>
            <div class="product-body">
                <div class="product-category">${product.categoryName}</div>
                <h3 class="product-name">${product.name}</h3>
                <p class="product-description">${product.description}</p>
                <div class="product-footer">
                    <div>
                        <span class="product-price">${product.price.toFixed(2)} د.أ</span>
                        <div class="product-profit">الربح: ${product.profit.toFixed(2)} د.أ</div>
                    </div>
                    <button class="add-to-cart-btn" onclick="addToCart(${product.id})">
                        <i class="fas fa-cart-plus"></i>
                    </button>
                </div>
            </div>
        </div>
    `,
    )
    .join("")
}

// User Products Rendering
function renderUserProducts() {
  const grid = document.getElementById("userProductsGrid")

  if (userProducts.length === 0) {
    grid.innerHTML =
      '<p style="grid-column: 1/-1; text-align: center; color: var(--text-light);">لا توجد منتجات معروضة من الأعضاء حالياً</p>'
    return
  }

  grid.innerHTML = userProducts
    .map(
      (product) => `
        <div class="product-card user-product-card">
            <div style="position: relative;">
                <img src="${product.image}" alt="${product.name}" class="product-image">
                <span class="user-badge">منتج عضو</span>
            </div>
            <div class="product-body">
                <div class="product-category">${product.categoryName}</div>
                <h3 class="product-name">${product.name}</h3>
                <p class="product-description">${product.description}</p>
                <div class="product-footer">
                    <span class="product-price">${product.price.toFixed(2)} د.أ</span>
                </div>
                <div class="seller-contact">
                    <div class="seller-name">${product.sellerName}</div>
                    <button class="contact-btn" onclick="contactSeller('${product.sellerContact}')">
                        <i class="fab fa-whatsapp"></i> تواصل مع البائع
                    </button>
                </div>
            </div>
        </div>
    `,
    )
    .join("")
}

// Filter Products
function filterProducts(category) {
  // Update active filter button
  document.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.classList.remove("active")
  })
  event.target.classList.add("active")

  renderProducts(category)
}

// Cart Functions
function addToCart(productId) {
  const product = products.find((p) => p.id === productId)
  const existingItem = cart.find((item) => item.id === productId)

  if (existingItem) {
    existingItem.quantity++
  } else {
    cart.push({ ...product, quantity: 1 })
  }

  updateCartUI()
  saveToLocalStorage()

  // Show notification
  showNotification("تمت الإضافة إلى السلة")
}

function updateCartUI() {
  const cartCount = document.querySelector(".cart-count")
  const cartItems = document.getElementById("cartItems")

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0)
  cartCount.textContent = totalItems

  if (cart.length === 0) {
    cartItems.innerHTML = `
            <div class="empty-cart">
                <i class="fas fa-shopping-cart"></i>
                <p>السلة فارغة</p>
            </div>
        `
    document.getElementById("subtotal").textContent = "0.00 د.أ"
    document.getElementById("deliveryFee").textContent = "0.00 د.أ"
    document.getElementById("total").textContent = "0.00 د.أ"
    return
  }

  cartItems.innerHTML = cart
    .map(
      (item, index) => `
        <div class="cart-item">
            <img src="${item.image}" alt="${item.name}" class="cart-item-image">
            <div class="cart-item-details">
                <div class="cart-item-name">${item.name}</div>
                <div class="cart-item-price">${item.price.toFixed(2)} د.أ</div>
                <div class="cart-item-quantity">
                    <button class="qty-btn" onclick="updateQuantity(${index}, -1)">-</button>
                    <span>${item.quantity}</span>
                    <button class="qty-btn" onclick="updateQuantity(${index}, 1)">+</button>
                </div>
            </div>
            <button class="remove-btn" onclick="removeFromCart(${index})">
                <i class="fas fa-trash"></i>
            </button>
        </div>
    `,
    )
    .join("")

  updateCartSummary()
}

function updateQuantity(index, change) {
  cart[index].quantity += change
  if (cart[index].quantity <= 0) {
    cart.splice(index, 1)
  }
  updateCartUI()
  saveToLocalStorage()
}

function removeFromCart(index) {
  cart.splice(index, 1)
  updateCartUI()
  saveToLocalStorage()
}

function updateCartSummary() {
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const deliveryFee = 3.0 // Default: inside Amman
  const total = subtotal + deliveryFee

  document.getElementById("subtotal").textContent = subtotal.toFixed(2) + " د.أ"
  document.getElementById("deliveryFee").textContent = deliveryFee.toFixed(2) + " د.أ"
  document.getElementById("total").textContent = total.toFixed(2) + " د.أ"
}

function toggleCart() {
  document.getElementById("cartSidebar").classList.toggle("open")
}

// Checkout Form
function showCheckoutForm() {
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)

  const modalBody = document.getElementById("modalBody")
  modalBody.innerHTML = `
        <h2 style="margin-bottom: 2rem;">إتمام الطلب</h2>
        <form onsubmit="submitOrder(event)">
            <div class="form-group">
                <label>الاسم الكامل *</label>
                <input type="text" required name="name" placeholder="أدخل اسمك الكامل">
            </div>
            <div class="form-group">
                <label>رقم الهاتف *</label>
                <input type="tel" required name="phone" placeholder="07xxxxxxxx">
            </div>
            <div class="form-group">
                <label>المنطقة *</label>
                <select required name="location" onchange="updateDeliveryFee(this.value)">
                    <option value="">اختر المنطقة</option>
                    <option value="inside">داخل عمان (3 د.أ)</option>
                    <option value="outside">خارج عمان (4 د.أ)</option>
                </select>
            </div>
            <div class="form-group">
                <label>العنوان بالتفصيل *</label>
                <textarea required name="address" placeholder="أدخل عنوانك بالتفصيل"></textarea>
            </div>
            <div class="form-group">
                <label>ملاحظات إضافية</label>
                <textarea name="notes" placeholder="أي ملاحظات على الطلب"></textarea>
            </div>
            <div class="summary-row">
                <span>المجموع الفرعي:</span>
                <span>${subtotal.toFixed(2)} د.أ</span>
            </div>
            <div class="summary-row">
                <span>التوصيل:</span>
                <span id="checkoutDeliveryFee">3.00 د.أ</span>
            </div>
            <div class="summary-row total">
                <span>الإجمالي:</span>
                <span id="checkoutTotal">${(subtotal + 3).toFixed(2)} د.أ</span>
            </div>
            <button type="submit" class="btn btn-primary btn-block" style="margin-top: 1rem;">
                تأكيد الطلب
            </button>
        </form>
    `
  openModal()
}

function updateDeliveryFee(location) {
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const deliveryFee = location === "inside" ? 3.0 : 4.0
  const total = subtotal + deliveryFee

  document.getElementById("checkoutDeliveryFee").textContent = deliveryFee.toFixed(2) + " د.أ"
  document.getElementById("checkoutTotal").textContent = total.toFixed(2) + " د.أ"
}

function submitOrder(e) {
  e.preventDefault()
  const formData = new FormData(e.target)
  const orderData = Object.fromEntries(formData)

  const orderItems = cart.map((item) => `${item.name} (${item.quantity}x)`).join("\n")
  const deliveryFee = orderData.location === "inside" ? 3.0 : 4.0
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const total = subtotal + deliveryFee

  const message = `
🛒 *طلب جديد من esey shop*

👤 *العميل:* ${orderData.name}
📱 *الهاتف:* ${orderData.phone}
📍 *المنطقة:* ${orderData.location === "inside" ? "داخل عمان" : "خارج عمان"}
🏠 *العنوان:* ${orderData.address}

📦 *المنتجات:*
${orderItems}

💰 *المجموع الفرعي:* ${subtotal.toFixed(2)} د.أ
🚚 *التوصيل:* ${deliveryFee.toFixed(2)} د.أ
💵 *الإجمالي:* ${total.toFixed(2)} د.أ

${orderData.notes ? `📝 *ملاحظات:* ${orderData.notes}` : ""}
    `.trim()

  const whatsappUrl = `https://wa.me/962799691748?text=${encodeURIComponent(message)}`
  window.open(whatsappUrl, "_blank")

  // Clear cart
  cart = []
  updateCartUI()
  saveToLocalStorage()
  closeModal()
  toggleCart()

  showNotification("تم إرسال طلبك! سنتواصل معك قريباً")
}

// Add User Product Form
function showAddUserProductForm() {
  const modalBody = document.getElementById("modalBody")
  modalBody.innerHTML = `
        <h2 style="margin-bottom: 2rem;">عرض منتج للبيع</h2>
        <form onsubmit="submitUserProduct(event)">
            <div class="form-group">
                <label>اسمك *</label>
                <input type="text" required name="sellerName" placeholder="أدخل اسمك">
            </div>
            <div class="form-group">
                <label>طريقة التواصل (واتساب/فيسبوك/انستغرام) *</label>
                <input type="text" required name="sellerContact" placeholder="مثال: واتساب 07xxxxxxxx">
            </div>
            <div class="form-group">
                <label>اسم المنتج *</label>
                <input type="text" required name="name" placeholder="أدخل اسم المنتج">
            </div>
            <div class="form-group">
                <label>القسم *</label>
                <select required name="category">
                    <option value="">اختر القسم</option>
                    <option value="kitchen">أدوات مطبخ</option>
                    <option value="car">إكسسوارات سيارات</option>
                    <option value="personal">عناية شخصية</option>
                    <option value="home">تنظيم البيت</option>
                    <option value="clothes">ملابس</option>
                    <option value="toys">ألعاب</option>
                </select>
            </div>
            <div class="form-group">
                <label>وصف المنتج *</label>
                <textarea required name="description" placeholder="صف منتجك بالتفصيل"></textarea>
            </div>
            <div class="form-group">
                <label>السعر (د.أ) *</label>
                <input type="number" required name="price" step="0.01" min="0" placeholder="0.00">
            </div>
            <div class="form-group">
                <label>رابط صورة المنتج *</label>
                <input type="url" required name="image" placeholder="https://example.com/image.jpg">
                <small style="color: var(--text-light);">يمكنك رفع الصورة على موقع مثل imgur.com ووضع الرابط هنا</small>
            </div>
            <button type="submit" class="btn btn-primary btn-block">
                نشر المنتج
            </button>
        </form>
    `
  openModal()
}

function submitUserProduct(e) {
  e.preventDefault()
  const formData = new FormData(e.target)
  const productData = Object.fromEntries(formData)

  const categoryNames = {
    kitchen: "أدوات مطبخ",
    car: "إكسسوارات سيارات",
    personal: "عناية شخصية",
    home: "تنظيم البيت",
    clothes: "ملابس",
    toys: "ألعاب",
  }

  const newProduct = {
    id: Date.now(),
    name: productData.name,
    description: productData.description,
    category: productData.category,
    categoryName: categoryNames[productData.category],
    price: Number.parseFloat(productData.price),
    image: productData.image,
    sellerName: productData.sellerName,
    sellerContact: productData.sellerContact,
  }

  userProducts.push(newProduct)
  saveToLocalStorage()
  renderUserProducts()
  closeModal()

  showNotification("تم نشر منتجك بنجاح!")
}

function contactSeller(contact) {
  if (contact.includes("07")) {
    const phone = contact.replace(/\D/g, "")
    window.open(`https://wa.me/962${phone.substring(1)}`, "_blank")
  } else {
    alert(`تواصل مع البائع: ${contact}`)
  }
}

// Modal Functions
function openModal() {
  document.getElementById("modal").classList.add("open")
}

function closeModal() {
  document.getElementById("modal").classList.remove("open")
}

// Toggle Menu (Mobile)
function toggleMenu() {
  const nav = document.querySelector(".nav")
  nav.style.display = nav.style.display === "flex" ? "none" : "flex"
}

// Notification
function showNotification(message) {
  const notification = document.createElement("div")
  notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: var(--gradient);
        color: white;
        padding: 1rem 2rem;
        border-radius: 10px;
        box-shadow: 0 5px 20px rgba(0,0,0,0.2);
        z-index: 400;
        animation: slideIn 0.3s ease-out;
    `
  notification.textContent = message
  document.body.appendChild(notification)

  setTimeout(() => {
    notification.style.animation = "slideOut 0.3s ease-out"
    setTimeout(() => notification.remove(), 300)
  }, 3000)
}

// Smooth Scroll
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault()
    const target = document.querySelector(this.getAttribute("href"))
    if (target) {
      target.scrollIntoView({ behavior: "smooth" })
    }
  })
})
