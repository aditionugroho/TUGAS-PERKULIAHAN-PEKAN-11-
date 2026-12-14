const API = "http://localhost:3000/api";
const token = localStorage.getItem("token");

if (!token) {
  window.location.href = "login.html";
}

function setUserInfo() {
  const user = JSON.parse(localStorage.getItem("user") || "{}");
  document.getElementById("userInfo").textContent = `Halo, ${user.username} (${user.role})`;
}

function logout() {
  localStorage.removeItem("token");
  localStorage.removeItem("user");
  window.location.href = "login.html";
}

async function loadTasks() {
  const res = await fetch(`${API}/tasks`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  if (!res.ok) {
    if (res.status === 401 || res.status === 403) {
      logout();
      return;
    }
    return;
  }
  const tasks = await res.json();
  const tbody = document.querySelector("#taskTable tbody");
  tbody.innerHTML = "";
  tasks.forEach((t) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${t.title}</td>
      <td>${t.description}</td>
      <td>${t.status}</td>
      <td>
        <button onclick="updateTask('${t.id}')">Ubah Status</button>
        <button class="btn-danger" onclick="deleteTask('${t.id}')">Hapus</button>
      </td>
    `;
    tbody.appendChild(tr);
  });
}

async function createTask() {
  const title = document.getElementById("taskTitle").value;
  const description = document.getElementById("taskDesc").value;

  const res = await fetch(`${API}/tasks`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ title, description }),
  });
  const data = await res.json();
  const msg = document.getElementById("taskMsg");
  msg.className = "msg " + (res.ok ? "success" : "");
  msg.textContent = data.message;
  if (res.ok) {
    document.getElementById("taskTitle").value = "";
    document.getElementById("taskDesc").value = "";
    loadTasks();
  }
}

async function updateTask(id) {
  const status = prompt("Masukkan status baru (pending/in progress/selesai):");
  if (!status) return;

  const res = await fetch(`${API}/tasks/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ status }),
  });
  const data = await res.json();
  alert(data.message);
  if (res.ok) loadTasks();
}

async function deleteTask(id) {
  if (!confirm("Yakin ingin menghapus tugas ini?")) return;
  const res = await fetch(`${API}/tasks/${id}`, {
    method: "DELETE",
    headers: { Authorization: `Bearer ${token}` },
  });
  const data = await res.json();
  alert(data.message);
  if (res.ok) loadTasks();
}

document.getElementById("logoutBtn").addEventListener("click", logout);

setUserInfo();
loadTasks();
