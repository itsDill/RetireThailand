(() => {
  const stylesheet = document.createElement("link");
  stylesheet.rel = "stylesheet";
  stylesheet.href = "/site-chrome.css";
  document.head.appendChild(stylesheet);

  const headerMarkup = `
    <header class="site-header" role="banner">
      <a class="site-logo" href="/" aria-label="Retiring in Thailand — Home">
        Retiring in <span>Thailand</span>
      </a>
      <button
        class="site-menu-button mobile-menu-btn"
        type="button"
        aria-label="Open navigation menu"
        aria-expanded="false"
        aria-controls="nav"
      >
        <span aria-hidden="true">☰</span>
      </button>
      <nav class="site-navigation" id="nav" aria-label="Main navigation">
        <ul>
          <li><a href="/">Home</a></li>
          <li><a href="/why-thailand.html">Why Thailand</a></li>
          <li><a href="/locations.html">Locations</a></li>
          <li><a href="/hub.html">Guides &amp; Tools</a></li>
          <li><a href="/blog.html">Articles</a></li>
          <li><a href="/contact.html">Contact</a></li>
        </ul>
      </nav>
    </header>`;

  const footerMarkup = `
    <footer class="site-footer" role="contentinfo">
      <div class="site-footer__grid">
        <div class="site-footer__brand">
          <a class="site-footer__logo" href="/">Retiring in <span>Thailand</span></a>
          <p>Independent articles and guides for researching retirement and relocation in Thailand.</p>
        </div>
        <nav class="site-footer__group" aria-label="Explore">
          <h2>Explore</h2>
          <ul>
            <li><a href="/locations.html">All locations</a></li>
            <li><a href="/hub.html">Guides &amp; tools</a></li>
            <li><a href="/why-thailand.html">Why Thailand</a></li>
            <li><a href="/blog.html">Articles</a></li>
          </ul>
        </nav>
        <nav class="site-footer__group" aria-label="Resources">
          <h2>Resources</h2>
          <ul>
            <li><a href="/guides/healthcare-thailand.html">Healthcare</a></li>
            <li><a href="/guides/banking-thailand.html">Banking</a></li>
            <li><a href="/tools/cost-calculator.html">Cost calculator</a></li>
            <li><a href="/tools/hospital-directory.html">Hospital directory</a></li>
          </ul>
        </nav>
        <nav class="site-footer__group" aria-label="About and policies">
          <h2>About &amp; policies</h2>
          <ul>
            <li><a href="/about.html">About</a></li>
            <li><a href="/contact.html">Contact</a></li>
            <li><a href="/privacy.html">Privacy</a></li>
            <li><a href="/terms.html">Terms</a></li>
            <li><a href="/disclaimer.html">Disclaimer</a></li>
            <li><a href="/compliance/">Compliance</a></li>
          </ul>
        </nav>
      </div>
      <div class="site-footer__bottom">
        <p>© <span data-site-year></span> Retiring in Thailand</p>
        <p>General information only. Verify current requirements and details with official sources and qualified professionals.</p>
      </div>
    </footer>`;

  function renderSiteChrome() {
    if (document.querySelector(".site-header")) return;

    const oldHeader = document.querySelector("header");
    const main = document.querySelector("main");
    if (oldHeader) {
      oldHeader.outerHTML = headerMarkup;
    } else if (main) {
      main.insertAdjacentHTML("beforebegin", headerMarkup);
    } else {
      document.body.insertAdjacentHTML("afterbegin", headerMarkup);
    }

    const oldFooter = document.querySelector("footer");
    if (oldFooter) {
      oldFooter.outerHTML = footerMarkup;
    } else {
      document.body.insertAdjacentHTML("beforeend", footerMarkup);
    }

    document.querySelector("[data-site-year]").textContent = String(
      new Date().getFullYear(),
    );

    const navigation = document.querySelector(".site-navigation");
    const menuButton = document.querySelector(".site-menu-button");
    const closeMenu = () => {
      navigation.classList.remove("active");
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Open navigation menu");
      menuButton.querySelector("span").textContent = "☰";
    };

    menuButton.addEventListener("click", () => {
      const isOpen = navigation.classList.toggle("active");
      menuButton.setAttribute("aria-expanded", String(isOpen));
      menuButton.setAttribute(
        "aria-label",
        isOpen ? "Close navigation menu" : "Open navigation menu",
      );
      menuButton.querySelector("span").textContent = isOpen ? "✕" : "☰";
    });

    navigation.addEventListener("click", (event) => {
      if (event.target.closest("a")) closeMenu();
    });

    document.addEventListener("click", (event) => {
      if (
        navigation.classList.contains("active") &&
        !navigation.contains(event.target) &&
        !menuButton.contains(event.target)
      ) {
        closeMenu();
      }
    });

    const currentPath =
      window.location.pathname.replace(/index\.html$/, "").replace(/\/$/, "") ||
      "/";
    document.querySelectorAll(".site-navigation a").forEach((link) => {
      const linkPath =
        new URL(link.href).pathname
          .replace(/index\.html$/, "")
          .replace(/\/$/, "") || "/";
      if (linkPath === currentPath) {
        link.classList.add("is-current");
        link.setAttribute("aria-current", "page");
      }
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", renderSiteChrome, {
      once: true,
    });
  } else {
    renderSiteChrome();
  }
})();
