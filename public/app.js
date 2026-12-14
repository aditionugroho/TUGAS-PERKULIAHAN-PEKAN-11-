const API = "http://localhost:3000/api";
let token = localStorage.getItem("token");

function showSection(id) {
  document.querySelectorAll(".section").forEach((s) => s.classList.remove("active"));
  document.getElementById(id).classList.add("active");
}

function setAuth(state) {
  const navTasks = document.getElementById("navTasks");
  const logoutBtn = document.getElementById("logoutBtn");
  const userInfo = document.getElementById("userInfo");

  if (state) {
    navTasks.style.display = "inline-block";
    logoutBtn.style.display = "inline-block";
    const user = JSON.parse(localStorage.getItem("user"));
    userInfo.textContent = `Halo, ${user.username} (${user.role})`;
  } else {
    navTasks.style.display = "none";
    logoutBtn.style.display = "none";
    userInfo.textContent = "";
  }
}

async function register() {
  const username = document.getElementById("authUsername").value;
  const password = document.getElementById("authPassword").value;

  const res = await fetch(`${API}/auth/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password }),
  });
  const data = await res.json();
  const msg = document.getElementById("authMsg");
  msg.className = "msg " + (res.ok ? "success" : "");
  msg.textContent = data.message;
  if (res.ok) showSection("tasks");
}

async function login() {
  const username = document.getElementById("authUsername").value;
  const password = document.getElementById("authPassword").value;

  const res = await fetch(`${API}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password }),
  });
  const data = await res.json();
  const msg = document.getElementById("authMsg");
  msg.className = "msg " + (res.ok ? "success" : "");
  msg.textContent = data.message;

  if (res.ok) {
    token = data.token;
    localStorage.setItem("token", token);
    localStorage.setItem("user", JSON.stringify(data.user));
    setAuth(true);
    loadTasks();
  }
}

function logout() {
  token = null;
  localStorage.removeItem("token");
  localStorage.removeItem("user");
  setAuth(false);
  showSection("auth");
}

async function loadTasks() {
  if (!token) return;
  const res = await fetch(`${API}/tasks`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  if (!res.ok) return;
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

if (token) {
  setAuth(true);
  loadTasks();
} else {
  setAuth(false);
  showSection("auth");
}
