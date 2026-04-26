import React from "react";

function Welcome() {
  return (
    <main id="main" class="container">
      <section class="hero glass">
        <p class="eyebrow">Welcome</p>
        <h1>Hi, I’m Aryan.</h1>
        <p class="lead">
          I build clean, modern web experiences with HTML, CSS, and JavaScript.
        </p>

        <div class="hero-actions">
          <a class="btn primary" href="projects.html">
            View Projects
          </a>
          <a class="btn ghost" href="contact.html">
            Contact Me
          </a>
        </div>

        <div class="hero-stats">
          <div class="stat">
            <p class="stat-k">Glass UI</p>
            <p class="stat-v">Consistent design</p>
          </div>
          <div class="stat">
            <p class="stat-k">Multi-page</p>
            <p class="stat-v">Fast + simple</p>
          </div>
          <div class="stat">
            <p class="stat-k">Vanilla JS</p>
            <p class="stat-v">No frameworks</p>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Welcome;
