// js/admin.js
async function loadUsers() {
  const { data, error } = await supabase.from("Profiles").select("*")
  const table = document.getElementById("userTable")
  table.innerHTML = ""
  data.forEach(user => {
    const tr = document.createElement("tr")
    tr.innerHTML = `
      <td class="border px-2 py-1">${user.email}</td>
      <td class="border px-2 py-1" id="credits-${user.id}">${user.credits}</td>
      <td class="border px-2 py-1">
        <button onclick="addCredits('${user.id}')" class="bg-green-500 text-white px-2 py-1 rounded">+10</button>
        <button onclick="removeCredits('${user.id}')" class="bg-red-500 text-white px-2 py-1 rounded">-10</button>
      </td>
    `
    table.appendChild(tr)
  })
}

async function addCredits(id) {
  await supabase.from("Profiles").update({ credits: supabase.literal("credits + 10") }).eq("id", id)
  loadUsers()
}

async function removeCredits(id) {
  await supabase.from("Profiles").update({ credits: supabase.literal("credits - 10") }).eq("id", id)
  loadUsers()
}

loadUsers()
