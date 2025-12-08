// js/home.js
import { Navbar, initNavbarEvents } from "./navbar.js";
import { Footer } from "./footer.js";

const navbarDiv = document.getElementById("navbar");
const footerDiv = document.getElementById("footer");

navbarDiv.innerHTML = Navbar();
footerDiv.innerHTML = Footer();

initNavbarEvents();
