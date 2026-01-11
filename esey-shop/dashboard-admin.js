// Admin credentials
const ADMIN_EMAIL = "moatsmabdeen118@gmail.com"
const ADMIN_PASSWORD = "asdjhvsgydfjwkQJKSjdhcjHDASGBYD@!#!@3"

// Check if logged in
let isLoggedIn = sessionStorage.getItem("adminLoggedIn") === "true"

// Initialize
document.addEventListener("DOMContentLoaded", () => {
  if (isLoggedIn) {
    showAdmin()
  }
})

// Login Admin
function loginAdmin(e) {
  e.preventDefault()
  const formData = new FormData(e.target)
  const email = formData.get("email")
  const password = formData.get("password")

  if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
    isLoggedIn = true
    sessionStorage.setItem("adminLoggedIn", "true")
    showAdmin()
  } else {
    alert("البريد الإلكتروني أو كلمة المرور غير صحيحة")
  }
}

// Logout Admin
function logoutAdmin() {
  if (confirm("هل أنت متأكد من تسجيل الخروج؟")) {
    isLoggedIn = false
    sessionStorage.removeItem("adminLoggedIn")
    document.getElementById("loginContainer").style.display = "flex"
    document.getElementById("adminContainer").style.display = "none"
  }
}

// Show Admin
function showAdmin() {
  document.getElementById("loginContainer").style.display = "none"
  document.getElementById("adminContainer").style.display = "flex"
  loadDashboard()
  loadProducts()
  loadUserProducts()
  loadUsers()
}

// Show Section
function showSection(section) {
  document.querySelectorAll(".admin-section").forEach((s) => (s.style.display = "none"))
  document.getElementById(section).style.display = "block"

  document.querySelectorAll(".sidebar-link").forEach((link) => link.classList.remove("active"))
  event.target.closest(".sidebar-link").classList.add("active")

  if (section === "dashboard") loadDashboard()
  if (section === "products") loadProducts()
  if (section === "user-products") loadUserProducts()
  if (section === "users") loadUsers()
}

// Load Dashboard
function loadDashboard() {
  const products = JSON.parse(localStorage.getItem("eseyShop_products") || "[]")
  const userProducts = JSON.parse(localStorage.getItem("eseyShop_userProducts") || "[]")
  const users = JSON.parse(localStorage.getItem("eseyShop_users") || "[]")

  document.getElementById("totalProducts").textContent = products.length
  document.getElementById("totalUserProducts").textContent = userProducts.length
  document.getElementById("totalUsers").textContent = users.length
  document.getElementById("totalOrders").textContent = "0"
}

// Load Products
function loadProducts() {
  const products = JSON.parse(localStorage.getItem("eseyShop_products") || "[]")
  const table = document.getElementById("productsTable")

  if (products.length === 0) {
    table.innerHTML = '<p style="text-align: center; color: var(--text-light); padding: 2rem;">لا توجد منتجات</p>'
    return
  }

  table.innerHTML = `
        <table class="table">
            <thead>
                <tr>
                    <th>الصورة</th>
                    <th>الاسم</th>
                    <th>القسم</th>
                    <th>التكلفة</th>
                    <th>السعر</th>
                    <th>الربح</th>
                    <th>الإجراءات</th>
                </tr>
            </thead>
            <tbody>
                ${products
                  .map(
                    (product, index) => `
                    <tr>
                        <td><img src="${product.image}" alt="${product.name}" class="table-image"></td>
                        <td>${product.name}</td>
                        <td>${product.categoryName}</td>
                        <td>${product.cost.toFixed(2)} د.أ</td>
                        <td>${product.price.toFixed(2)} د.أ</td>
                        <td style="color: var(--secondary); font-weight: bold;">${product.profit.toFixed(2)} د.أ</td>
                        <td>
                            <button class="action-btn edit" onclick="editProduct(${index})">
                                <i class="fas fa-edit"></i>
                            </button>
                            <button class="action-btn delete" onclick="deleteProduct(${index})">
                                <i class="fas fa-trash"></i>
                            </button>
                        </td>
                    </tr>
                `,
                  )
                  .join("")}
            </tbody>
        </table>
    `
}

// Load User Products
function loadUserProducts() {
  const userProducts = JSON.parse(localStorage.getItem("eseyShop_userProducts") || "[]")
  const table = document.getElementById("userProductsTable")

  if (userProducts.length === 0) {
    table.innerHTML = '<p style="text-align: center; color: var(--text-light); padding: 2rem;">لا توجد منتجات</p>'
    return
  }

  table.innerHTML = `
        <table class="table">
            <thead>
                <tr>
                    <th>الصورة</th>
                    <th>الاسم</th>
                    <th>القسم</th>
                    <th>السعر</th>
                    <th>البائع</th>
                    <th>التواصل</th>
                    <th>الإجراءات</th>
                </tr>
            </thead>
            <tbody>
                ${userProducts
                  .map(
                    (product, index) => `
                    <tr>
                        <td><img src="${product.image}" alt="${product.name}" class="table-image"></td>
                        <td>${product.name}</td>
                        <td>${product.categoryName}</td>
                        <td>${product.price.toFixed(2)} د.أ</td>
                        <td>${product.sellerName}</td>
                        <td>${product.sellerContact}</td>
                        <td>
                            <button class="action-btn delete" onclick="deleteUserProductAdmin(${index})">
                                <i class="fas fa-trash"></i>
                            </button>
                        </td>
                    </tr>
                `,
                  )
                  .join("")}
            </tbody>
        </table>
    `
}

// Load Users
function loadUsers() {
  const users = JSON.parse(localStorage.getItem("eseyShop_users") || "[]")
  const table = document.getElementById("usersTable")

  if (users.length === 0) {
    table.innerHTML =
      '<p style="text-align: center; color: var(--text-light); padding: 2rem;">لا يوجد مستخدمين مسجلين</p>'
    return
  }

  table.innerHTML = `
        <table class="table">
            <thead>
                <tr>
                    <th>الاسم</th>
                    <th>البريد الإلكتروني</th>
                    <th>الهاتف</th>
                    <th>تاريخ التسجيل</th>
                    <th>المنتجات</th>
                    <th>الإجراءات</th>
                </tr>
            </thead>
            <tbody>
                ${users
                  .map((user, index) => {
                    const userProducts = JSON.parse(localStorage.getItem("eseyShop_userProducts") || "[]")
                    const userProductCount = userProducts.filter((p) => p.userId === user.id).length
                    const date = new Date(user.createdAt).toLocaleDateString("ar")
                    return `
                        <tr>
                            <td>${user.name}</td>
                            <td>${user.email}</td>
                            <td>${user.phone}</td>
                            <td>${date}</td>
                            <td>${userProductCount} منتج</td>
                            <td>
                                <button class="action-btn delete" onclick="deleteUser(${index})">
                                    <i class="fas fa-trash"></i>
                                </button>
                            </td>
                        </tr>
                    `
                  })
                  .join("")}
            </tbody>
        </table>
    `
}

// Add Product Form
function showAddProductForm() {
  const modalBody = document.getElementById("adminModalBody")
  modalBody.innerHTML = `
        <h2 style="margin-bottom: 2rem;">إضافة منتج جديد</h2>
        <form onsubmit="addProduct(event)">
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
                <label>الوصف *</label>
                <textarea required name="description" placeholder="صف المنتج"></textarea>
            </div>
            <div class="form-group">
                <label>التكلفة (د.أ) *</label>
                <input type="number" required name="cost" step="0.01" min="0" placeholder="0.00">
            </div>
            <div class="form-group">
                <label>الربح (د.أ)</label>
                <input type="number" name="profit" step="0.01" min="0" value="2.00">
                <small style="color: var(--text-light);">السعر النهائي = التكلفة + الربح</small>
            </div>
            <div class="form-group">
                <label>رابط الصورة *</label>
                <input type="url" required name="image" placeholder="https://example.com/image.jpg">
            </div>
            <button type="submit" class="btn btn-primary btn-block">إضافة المنتج</button>
        </form>
    `
  openAdminModal()
}

// Add Product
function addProduct(e) {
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

  const cost = Number.parseFloat(productData.cost)
  const profit = Number.parseFloat(productData.profit || 2)
  const price = cost + profit

  const products = JSON.parse(localStorage.getItem("eseyShop_products") || "[]")
  products.push({
    id: Date.now(),
    name: productData.name,
    description: productData.description,
    category: productData.category,
    categoryName: categoryNames[productData.category],
    cost: cost,
    profit: profit,
    price: price,
    image: productData.image,
    inStock: true,
  })

  localStorage.setItem("eseyShop_products", JSON.stringify(products))
  loadProducts()
  loadDashboard()
  closeAdminModal()
  alert("تمت إضافة المنتج بنجاح")
}

// Edit Product
function editProduct(index) {
  const products = JSON.parse(localStorage.getItem("eseyShop_products") || "[]")
  const product = products[index]

  const modalBody = document.getElementById("adminModalBody")
  modalBody.innerHTML = `
        <h2 style="margin-bottom: 2rem;">تعديل المنتج</h2>
        <form onsubmit="updateProduct(event, ${index})">
            <div class="form-group">
                <label>اسم المنتج *</label>
                <input type="text" required name="name" value="${product.name}">
            </div>
            <div class="form-group">
                <label>القسم *</label>
                <select required name="category">
                    <option value="kitchen" ${product.category === "kitchen" ? "selected" : ""}>أدوات مطبخ</option>
                    <option value="car" ${product.category === "car" ? "selected" : ""}>إكسسوارات سيارات</option>
                    <option value="personal" ${product.category === "personal" ? "selected" : ""}>عناية شخصية</option>
                    <option value="home" ${product.category === "home" ? "selected" : ""}>تنظيم البيت</option>
                    <option value="clothes" ${product.category === "clothes" ? "selected" : ""}>ملابس</option>
                    <option value="toys" ${product.category === "toys" ? "selected" : ""}>ألعاب</option>
                </select>
            </div>
            <div class="form-group">
                <label>الوصف *</label>
                <textarea required name="description">${product.description}</textarea>
            </div>
            <div class="form-group">
                <label>التكلفة (د.أ) *</label>
                <input type="number" required name="cost" step="0.01" min="0" value="${product.cost}">
            </div>
            <div class="form-group">
                <label>الربح (د.أ)</label>
                <input type="number" name="profit" step="0.01" min="0" value="${product.profit}">
            </div>
            <div class="form-group">
                <label>رابط الصورة *</label>
                <input type="url" required name="image" value="${product.image}">
            </div>
            <button type="submit" class="btn btn-primary btn-block">تحديث المنتج</button>
        </form>
    `
  openAdminModal()
}

// Update Product
function updateProduct(e, index) {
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

  const cost = Number.parseFloat(productData.cost)
  const profit = Number.parseFloat(productData.profit || 2)
  const price = cost + profit

  const products = JSON.parse(localStorage.getItem("eseyShop_products") || "[]")
  products[index] = {
    ...products[index],
    name: productData.name,
    description: productData.description,
    category: productData.category,
    categoryName: categoryNames[productData.category],
    cost: cost,
    profit: profit,
    price: price,
    image: productData.image,
  }

  localStorage.setItem("eseyShop_products", JSON.stringify(products))
  loadProducts()
  closeAdminModal()
  alert("تم تحديث المنتج بنجاح")
}

// Delete Product
function deleteProduct(index) {
  if (!confirm("هل أنت متأكد من حذف هذا المنتج؟")) return

  const products = JSON.parse(localStorage.getItem("eseyShop_products") || "[]")
  products.splice(index, 1)
  localStorage.setItem("eseyShop_products", JSON.stringify(products))
  loadProducts()
  loadDashboard()
  alert("تم حذف المنتج بنجاح")
}

// Delete User Product (Admin can delete any user product)
function deleteUserProductAdmin(index) {
  if (!confirm("هل أنت متأكد من حذف هذا المنتج؟")) return

  const userProducts = JSON.parse(localStorage.getItem("eseyShop_userProducts") || "[]")
  userProducts.splice(index, 1)
  localStorage.setItem("eseyShop_userProducts", JSON.stringify(userProducts))
  loadUserProducts()
  loadDashboard()
  alert("تم حذف المنتج بنجاح")
}

// Delete User
function deleteUser(index) {
  if (!confirm("هل أنت متأكد من حذف هذا المستخدم؟ سيتم حذف جميع منتجاته أيضاً")) return

  const users = JSON.parse(localStorage.getItem("eseyShop_users") || "[]")
  const userId = users[index].id

  // Delete user
  users.splice(index, 1)
  localStorage.setItem("eseyShop_users", JSON.stringify(users))

  // Delete user's products
  const userProducts = JSON.parse(localStorage.getItem("eseyShop_userProducts") || "[]")
  const filteredProducts = userProducts.filter((p) => p.userId !== userId)
  localStorage.setItem("eseyShop_userProducts", JSON.stringify(filteredProducts))

  loadUsers()
  loadDashboard()
  alert("تم حذف المستخدم ومنتجاته بنجاح")
}

// Modal Functions
function openAdminModal() {
  document.getElementById("adminModal").classList.add("open")
}

function closeAdminModal() {
  document.getElementById("adminModal").classList.remove("open")
}
