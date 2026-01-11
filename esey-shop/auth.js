// Authentication System

// Login User
function loginUser(e) {
  e.preventDefault()
  const formData = new FormData(e.target)
  const email = formData.get("email")
  const password = formData.get("password")

  const users = JSON.parse(localStorage.getItem("eseyShop_users") || "[]")
  const user = users.find((u) => u.email === email && u.password === password)

  if (user) {
    sessionStorage.setItem("currentUser", JSON.stringify(user))
    sessionStorage.setItem("userLoggedIn", "true")
    showNotification("تم تسجيل الدخول بنجاح")
    setTimeout(() => (window.location.href = "my-products.html"), 1000)
  } else {
    alert("البريد الإلكتروني أو كلمة المرور غير صحيحة")
  }
}

// Signup User
function signupUser(e) {
  e.preventDefault()
  const formData = new FormData(e.target)
  const password = formData.get("password")
  const confirmPassword = formData.get("confirmPassword")

  if (password !== confirmPassword) {
    alert("كلمة المرور غير متطابقة")
    return
  }

  const users = JSON.parse(localStorage.getItem("eseyShop_users") || "[]")
  const email = formData.get("email")

  if (users.some((u) => u.email === email)) {
    alert("البريد الإلكتروني مسجل مسبقاً")
    return
  }

  const newUser = {
    id: Date.now(),
    name: formData.get("name"),
    email: email,
    phone: formData.get("phone"),
    password: password,
    createdAt: new Date().toISOString(),
  }

  users.push(newUser)
  localStorage.setItem("eseyShop_users", JSON.stringify(users))

  sessionStorage.setItem("currentUser", JSON.stringify(newUser))
  sessionStorage.setItem("userLoggedIn", "true")

  showNotification("تم إنشاء الحساب بنجاح")
  setTimeout(() => (window.location.href = "my-products.html"), 1000)
}

// Check if logged in
function checkAuth() {
  const isLoggedIn = sessionStorage.getItem("userLoggedIn") === "true"
  if (!isLoggedIn) {
    window.location.href = "login.html"
  }
}

// Get current user
function getCurrentUser() {
  return JSON.parse(sessionStorage.getItem("currentUser"))
}

// Logout
function logoutUser() {
  sessionStorage.removeItem("currentUser")
  sessionStorage.removeItem("userLoggedIn")
  window.location.href = "index.html"
}

// Notification
function showNotification(message) {
  const notification = document.createElement("div")
  notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: linear-gradient(135deg, #ff6b35 0%, #f7931e 100%);
        color: white;
        padding: 1rem 2rem;
        border-radius: 10px;
        box-shadow: 0 5px 20px rgba(0,0,0,0.2);
        z-index: 10000;
        animation: slideIn 0.3s ease-out;
    `
  notification.textContent = message
  document.body.appendChild(notification)

  setTimeout(() => {
    notification.style.animation = "slideOut 0.3s ease-out"
    setTimeout(() => notification.remove(), 300)
  }, 3000)
}
