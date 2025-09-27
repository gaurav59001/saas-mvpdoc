// js/auth.js
const emailInput = document.getElementById("email")
const passwordInput = document.getElementById("password")
const message = document.getElementById("message")

document.getElementById("signupBtn").addEventListener("click", async () => {
  const { data, error } = await supabase.auth.signUp({
    email: emailInput.value,
    password: passwordInput.value
  })

  if (error) {
    message.textContent = error.message
  } else {
    message.textContent = "Signup successful! Please verify your email."
  }
})

document.getElementById("loginBtn").addEventListener("click", async () => {
  const { data, error } = await supabase.auth.signInWithPassword({
    email: emailInput.value,
    password: passwordInput.value
  })

  if (error) {
    message.textContent = error.message
  } else {
    // Save session or redirect to dashboard
    window.location.href = "dashboard.html"
  }
})
