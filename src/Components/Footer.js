import React from "react";

function Footer() {
  return (
    <footer class="site-footer">
      <div class="container footer-inner glass">
        <p class="muted">
          © <span id="year"></span> Aryan Gupta
        </p>
        <div class="footer-links">
          <a href="projects.html">Projects</a>
          <a href="education.html">Education</a>
          <a href="contact.html">Contact</a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
