// js/dashboard.js
async function loadProfile() {
  const user = supabase.auth.user()
  if (!user) {
    window.location.href = "index.html"
    return
  }

  document.getElementById("userEmail").textContent = user.email

  // Fetch credits from Profiles table
  const { data, error } = await supabase
    .from("Profiles")
    .select("credits")
    .eq("id", user.id)
    .single()

  if (!error) {
    document.getElementById("credits").textContent = data.credits
  }
}

loadProfile()

document.getElementById("generateBtn").addEventListener("click", async () => {
  // Placeholder for ElevenLabs API call / Zapier
  const messageEl = document.getElementById("generateMessage")
  messageEl.textContent = "Content generated! (placeholder)"
  
  // Deduct 1 credit
  const { data, error } = await supabase
    .from("Profiles")
    .update({ credits: supabase.literal("credits - 1") })
    .eq("id", supabase.auth.user().id)

  if (!error) {
    document.getElementById("credits").textContent = data[0].credits
  }
})
