// Declare necessary functions or import them
function checkAuth() {
  // Placeholder for authentication check logic
  console.log("Authentication checked")
}

function getCurrentUser() {
  // Placeholder for getting current user logic
  return { id: 1, name: "John Doe", phone: "1234567890" }
}

function showNotification(message) {
  // Placeholder for showing notification logic
  alert(message)
}

// Check authentication
checkAuth()

// Initialize
document.addEventListener("DOMContentLoaded", () => {
  const user = getCurrentUser()
  document.getElementById("userName").textContent = user.name
  loadMyProducts()
})

// Load My Products
function loadMyProducts() {
  const user = getCurrentUser()
  const userProducts = JSON.parse(localStorage.getItem("eseyShop_userProducts") || "[]")
  const myProducts = userProducts.filter((p) => p.userId === user.id)
  const grid = document.getElementById("myProductsGrid")

  if (myProducts.length === 0) {
    grid.innerHTML = `
            <div style="grid-column: 1/-1; text-align: center; padding: 3rem;">
                <i class="fas fa-box-open" style="font-size: 4rem; color: var(--text-light); margin-bottom: 1rem;"></i>
                <p style="color: var(--text-light); font-size: 1.2rem;">لا توجد منتجات. ابدأ بإضافة منتجك الأول!</p>
            </div>
        `
    return
  }

  grid.innerHTML = myProducts
    .map(
      (product, index) => `
        <div class="product-card">
            <div style="position: relative;">
                <img src="${product.image}" alt="${product.name}" class="product-image">
                <span class="user-badge">منتجك</span>
            </div>
            <div class="product-body">
                <div class="product-category">${product.categoryName}</div>
                <h3 class="product-name">${product.name}</h3>
                <p class="product-description">${product.description}</p>
                <div class="product-footer">
                    <span class="product-price">${product.price.toFixed(2)} د.أ</span>
                </div>
                <div class="product-actions" style="display: flex; gap: 0.5rem; margin-top: 1rem;">
                    <button class="btn btn-secondary" onclick="editMyProduct(${product.id})" style="flex: 1;">
                        <i class="fas fa-edit"></i> تعديل
                    </button>
                    <button class="btn btn-danger" onclick="deleteMyProduct(${product.id})" style="flex: 1;">
                        <i class="fas fa-trash"></i> حذف
                    </button>
                </div>
            </div>
        </div>
    `,
    )
    .join("")
}

// Add Product Form
function showAddMyProductForm() {
  const modalBody = document.getElementById("modalBody")
  modalBody.innerHTML = `
        <h2 style="margin-bottom: 2rem;">إضافة منتج جديد</h2>
        <form onsubmit="addMyProduct(event)" id="addProductForm">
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
                <label>صورة المنتج *</label>
                <input type="file" required name="image" accept="image/*" onchange="previewImage(this, 'imagePreview')">
                <div id="imagePreview" style="margin-top: 1rem;"></div>
            </div>
            <button type="submit" class="btn btn-primary btn-block">إضافة المنتج</button>
        </form>
    `
  openModal()
}

function previewImage(input, previewId) {
  const preview = document.getElementById(previewId)
  if (input.files && input.files[0]) {
    const reader = new FileReader()
    reader.onload = (e) => {
      preview.innerHTML = `<img src="${e.target.result}" style="max-width: 200px; max-height: 200px; border-radius: 8px; object-fit: cover;">`
    }
    reader.readAsDataURL(input.files[0])
  }
}

function addMyProduct(e) {
  e.preventDefault()
  const formData = new FormData(e.target)
  const user = getCurrentUser()
  const imageFile = formData.get("image")

  const reader = new FileReader()
  reader.onload = (event) => {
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
      userId: user.id,
      name: formData.get("name"),
      description: formData.get("description"),
      category: formData.get("category"),
      categoryName: categoryNames[formData.get("category")],
      price: Number.parseFloat(formData.get("price")),
      image: event.target.result, // Store base64 image data
      sellerName: user.name,
      sellerContact: user.phone,
      createdAt: new Date().toISOString(),
    }

    const userProducts = JSON.parse(localStorage.getItem("eseyShop_userProducts") || "[]")
    userProducts.push(newProduct)
    localStorage.setItem("eseyShop_userProducts", JSON.stringify(userProducts))

    loadMyProducts()
    closeModal()
    showNotification("تم إضافة المنتج بنجاح")
  }
  reader.readAsDataURL(imageFile)
}

// Edit Product
function editMyProduct(productId) {
  const userProducts = JSON.parse(localStorage.getItem("eseyShop_userProducts") || "[]")
  const product = userProducts.find((p) => p.id === productId)

  const modalBody = document.getElementById("modalBody")
  modalBody.innerHTML = `
        <h2 style="margin-bottom: 2rem;">تعديل المنتج</h2>
        <form onsubmit="updateMyProduct(event, ${productId})" id="editProductForm">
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
                <label>وصف المنتج *</label>
                <textarea required name="description">${product.description}</textarea>
            </div>
            <div class="form-group">
                <label>السعر (د.أ) *</label>
                <input type="number" required name="price" step="0.01" min="0" value="${product.price}">
            </div>
            <div class="form-group">
                <label>صورة المنتج</label>
                <input type="file" name="image" accept="image/*" onchange="previewImage(this, 'imagePreviewEdit')">
                <div id="imagePreviewEdit" style="margin-top: 1rem;">
                    <img src="${product.image}" style="max-width: 200px; max-height: 200px; border-radius: 8px; object-fit: cover;">
                    <p style="color: var(--text-light); font-size: 0.875rem; margin-top: 0.5rem;">اترك الحقل فارغاً للاحتفاظ بالصورة الحالية</p>
                </div>
            </div>
            <button type="submit" class="btn btn-primary btn-block">تحديث المنتج</button>
        </form>
    `
  openModal()
}

function updateMyProduct(e, productId) {
  e.preventDefault()
  const formData = new FormData(e.target)
  const imageFile = formData.get("image")

  const categoryNames = {
    kitchen: "أدوات مطبخ",
    car: "إكسسوارات سيارات",
    personal: "عناية شخصية",
    home: "تنظيم البيت",
    clothes: "ملابس",
    toys: "ألعاب",
  }

  const userProducts = JSON.parse(localStorage.getItem("eseyShop_userProducts") || "[]")
  const index = userProducts.findIndex((p) => p.id === productId)

  if (index !== -1) {
    if (imageFile && imageFile.size > 0) {
      const reader = new FileReader()
      reader.onload = (event) => {
        userProducts[index] = {
          ...userProducts[index],
          name: formData.get("name"),
          description: formData.get("description"),
          category: formData.get("category"),
          categoryName: categoryNames[formData.get("category")],
          price: Number.parseFloat(formData.get("price")),
          image: event.target.result, // Update with new base64 image
        }

        localStorage.setItem("eseyShop_userProducts", JSON.stringify(userProducts))
        loadMyProducts()
        closeModal()
        showNotification("تم تحديث المنتج بنجاح")
      }
      reader.readAsDataURL(imageFile)
    } else {
      userProducts[index] = {
        ...userProducts[index],
        name: formData.get("name"),
        description: formData.get("description"),
        category: formData.get("category"),
        categoryName: categoryNames[formData.get("category")],
        price: Number.parseFloat(formData.get("price")),
      }

      localStorage.setItem("eseyShop_userProducts", JSON.stringify(userProducts))
      loadMyProducts()
      closeModal()
      showNotification("تم تحديث المنتج بنجاح")
    }
  }
}

// Delete Product
function deleteMyProduct(productId) {
  if (!confirm("هل أنت متأكد من حذف هذا المنتج؟")) return

  const userProducts = JSON.parse(localStorage.getItem("eseyShop_userProducts") || "[]")
  const filtered = userProducts.filter((p) => p.id !== productId)
  localStorage.setItem("eseyShop_userProducts", JSON.stringify(filtered))

  loadMyProducts()
  showNotification("تم حذف المنتج بنجاح")
}

// Modal Functions
function openModal() {
  document.getElementById("modal").classList.add("open")
}

function closeModal() {
  document.getElementById("modal").classList.remove("open")
}
