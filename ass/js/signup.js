
import { Navbar, initNavbarEvents } from "./navbar.js";
import { Footer } from "./footer.js";


document.getElementById("navbar").innerHTML = Navbar();
document.getElementById("footer").innerHTML = Footer();
initNavbarEvents();

const form = document.getElementById("signup-form");

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();

  if (!name || !email || !password) {
    alert("Please fill all fields");
    return;
  }

  const user = { name, email, password };

  localStorage.setItem("user", JSON.stringify(user));

  alert("Signup successful! Please login now.");
  window.location.href = "/login.html";
});
