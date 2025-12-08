// js/todos.js
import { Navbar, initNavbarEvents } from "./navbar.js";
import { Footer } from "./footer.js";
import { displayTodos } from "./displayTodos.js";

// auth guard: only logged in users can access
const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));
if (!loggedInUser) {
  alert("You must be logged in to view todos.");
  window.location.href = "/login.html";
}

// render UI
document.getElementById("navbar").innerHTML = Navbar();
document.getElementById("footer").innerHTML = Footer();
initNavbarEvents();

// welcome text
const welcomeP = document.getElementById("welcome");
welcomeP.textContent = `Welcome, ${loggedInUser.name}! Here are your todos:`;

// fetch todos from API
const TODOS_URL = "https://jsonplaceholder.typicode.com/todos";

async function fetchTodos() {
  try {
    const res = await fetch(TODOS_URL);
    const data = await res.json();

    // Optionally: take first 20 todos only
    const first20 = data.slice(0, 20);

    displayTodos(first20);
  } catch (error) {
    console.error(error);
    alert("Failed to fetch todos. Check console for details.");
  }
}

fetchTodos();
