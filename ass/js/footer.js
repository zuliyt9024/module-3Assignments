// js/footer.js
export function Footer() {
  const year = new Date().getFullYear();
  return `
    <footer class="footer">
      <p>© ${year} Modular JS App | Built with ES Modules</p>
    </footer>
  `;
}
