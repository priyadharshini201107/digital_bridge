/* ============================================
   DIGITAL BRIDGE - Shared Nav & Footer
   ============================================ */

function getNavHTML(activePage) {
  const pages = [
    { href: 'index.html',     label: 'Home' },
    { href: 'about.html',     label: 'About' },
    { href: 'resources.html', label: 'Resources' },
    { href: 'dashboard.html', label: 'Dashboard' },
  ];
  const links = pages.map(p =>
    `<a href="${p.href}" class="${activePage === p.href ? 'active' : ''}">${p.label}</a>`
  ).join('');
  const mobileLinks = pages.map(p =>
    `<a href="${p.href}" class="${activePage === p.href ? 'active' : ''}">${p.label}</a>`
  ).join('');
  return `
  <nav class="navbar">
    <div class="container nav-inner">
      <a href="index.html" class="nav-logo">
        <div class="logo-icon"><i class="fas fa-graduation-cap"></i></div>
        Digital Bridge
      </a>
      <div class="nav-links">${links}</div>
      <div class="nav-actions">
        <a href="login.html" class="btn btn-outline btn-sm">Login</a>
        <a href="login.html" class="btn btn-primary btn-sm">Sign Up</a>
        <button class="hamburger" id="hamburger" aria-label="Toggle menu">
          <span></span><span></span><span></span>
        </button>
      </div>
    </div>
    <div class="mobile-menu container" id="mobileMenu">
      ${mobileLinks}
      <a href="login.html" style="color:var(--blue-mid);font-weight:700;">Login / Sign Up</a>
    </div>
  </nav>`;
}

function getFooterHTML() {
  return `
  <footer>
    <div class="container">
      <div class="footer-grid">
        <div class="footer-brand">
          <div class="nav-logo" style="margin-bottom:0.8rem">
            <div class="logo-icon"><i class="fas fa-graduation-cap"></i></div>
            Digital Bridge
          </div>
          <p>Empowering government school students with free learning resources, career guidance, scholarships, and mentorship.</p>
        </div>
        <div class="footer-col">
          <h4>Platform</h4>
          <a href="index.html">Home</a>
          <a href="resources.html">Resources</a>
          <a href="dashboard.html">Dashboard</a>
          <a href="about.html">About</a>
        </div>
        <div class="footer-col">
          <h4>Support</h4>
          <a href="#">Help Center</a>
          <a href="#">Contact Us</a>
          <a href="#">Scholarships</a>
          <a href="#">Mentorship</a>
        </div>
        <div class="footer-col">
          <h4>Community</h4>
          <a href="#">Student Forum</a>
          <a href="#">Success Stories</a>
          <a href="#">Partner Schools</a>
          <a href="#">Volunteer</a>
        </div>
      </div>
      <div class="footer-bottom">
        <span>© 2024 Digital Bridge. Made with ❤️ for every student.</span>
        <div class="footer-socials">
          <a href="#" aria-label="Facebook"><i class="fab fa-facebook-f"></i></a>
          <a href="#" aria-label="Twitter"><i class="fab fa-twitter"></i></a>
          <a href="#" aria-label="Instagram"><i class="fab fa-instagram"></i></a>
          <a href="#" aria-label="YouTube"><i class="fab fa-youtube"></i></a>
        </div>
      </div>
    </div>
  </footer>`;
}
