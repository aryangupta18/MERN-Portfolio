import React from "react";
import "../css/styles.css";
function Navbar() {
  return (
    <header class="site-header">
      <nav class="nav-pill glass" aria-label="Primary">
        <a class="brand" href="index.html" aria-label="Go to Home">Aryan Gupta</a>
        <button
          class="nav-toggle"
          type="button"
          aria-label="Toggle navigation menu"
          aria-controls="primary-nav"
          aria-expanded="false"
        >
          <span aria-hidden="true">Menu</span>
        </button>
        <div id="primary-nav" class="nav-links" data-collapsible>
          <a href="index.html" data-nav="home">Home</a>
          <a href="projects.html" data-nav="projects">Projects</a>
          <a href="education.html" data-nav="education">Education</a>
          <a href="contact.html" data-nav="contact">Contact</a>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
