// js/navbar.js
export function Navbar() {
  return `
    <nav class="navbar">
      <div class="nav-left">
        <a href="/index.html" class="brand">Modular App</a>
      </div>
      <div class="nav-right">
        <a href="/signup.html">Signup</a>
        <a href="/login.html">Login</a>
        <a href="/todos.html">Todos</a>
        <button id="logoutBtn" class="logout-btn">Logout</button>
      </div>
    </nav>
  `;
}

export function initNavbarEvents() {
  const logoutBtn = document.getElementById("logoutBtn");
  if (logoutBtn) {
    logoutBtn.addEventListener("click", () => {
      localStorage.removeItem("loggedInUser");
      alert("Logged out successfully!");
      window.location.href = "/login.html";
    });
  }
}
