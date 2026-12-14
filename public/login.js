const API = "http://localhost:3000/api";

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
  if (res.ok) {
    setTimeout(() => {
      document.getElementById("authPassword").value = "";
    }, 500);
  }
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
    localStorage.setItem("token", data.token);
    localStorage.setItem("user", JSON.stringify(data.user));
    window.location.href = "dashboard.html";
  }
}
