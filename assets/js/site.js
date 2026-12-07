// Theme toggle, mobile menu, print button, copy prompt, contact form. Storage may be blocked
// (private windows), so every access is wrapped and the page works without it.
(function () {
  var root = document.documentElement;

  function systemDark() {
    return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  }
  var themeBtn = document.getElementById("theme-toggle");
  if (themeBtn) {
    themeBtn.addEventListener("click", function () {
      var current = root.getAttribute("data-theme") || (systemDark() ? "dark" : "light");
      var next = current === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      try { localStorage.setItem("theme", next); } catch (e) {}
    });
  }

  var menuBtn = document.getElementById("menu-toggle");
  var nav = document.getElementById("site-nav");
  if (menuBtn && nav) {
    menuBtn.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", String(open));
    });
  }

  document.querySelectorAll("[data-print]").forEach(function (b) {
    b.addEventListener("click", function () { window.print(); });
  });

  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var canObserve = "IntersectionObserver" in window;

  // Scroll reveals: only elements starting below the fold, so first paint is never hidden.
  // Siblings in one group get a short stagger, capped so long lists don't lag.
  if (!reduceMotion && canObserve) {
    var revealSel = "section > h2, .card, .stat, .timeline > li, .items > li, details.diagram, .repos, .resume .job, .form, .era";
    var fold = window.innerHeight;
    var revealObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("in"); revealObs.unobserve(e.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px" });
    document.querySelectorAll(revealSel).forEach(function (el) {
      if (el.parentElement.closest(".reveal")) return;
      if (el.getBoundingClientRect().top < fold) return;
      var i = Array.prototype.indexOf.call(el.parentElement.children, el);
      el.style.setProperty("--delay", Math.min(i, 4) * 60 + "ms");
      el.classList.add("reveal");
      revealObs.observe(el);
    });
  }

  // Counting stats: "$1B", "900K", "1,663", "99%" count up from zero once visible.
  // The final text is kept in aria-label so screen readers never hear the count.
  function countUp(el) {
    var m = el.textContent.match(/^([^\d]*)([\d,]+(?:\.\d+)?)(.*)$/);
    if (!m) return;
    var prefix = m[1], target = parseFloat(m[2].replace(/,/g, "")), suffix = m[3];
    var commas = m[2].indexOf(",") !== -1, decimals = (m[2].split(".")[1] || "").length;
    var final = el.textContent;
    el.setAttribute("aria-label", final);
    var start = null, dur = 900;
    function fmt(v) {
      var s = v.toFixed(decimals);
      return commas ? Number(s).toLocaleString("en-US", { minimumFractionDigits: decimals }) : s;
    }
    function step(ts) {
      if (start === null) start = ts;
      var p = Math.min((ts - start) / dur, 1), eased = 1 - Math.pow(1 - p, 3);
      el.textContent = p < 1 ? prefix + fmt(target * eased) + suffix : final;
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  if (!reduceMotion && canObserve) {
    var statObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { countUp(e.target); statObs.unobserve(e.target); }
      });
    }, { threshold: 0.6 });
    document.querySelectorAll(".stat b").forEach(function (b) { statObs.observe(b); });
  }

  // Timeline rails: fill each rail down to a line 60% of the way down the viewport,
  // and light every dot above that line. Over the last 40% of a viewport of scroll the
  // line slides to the viewport bottom; otherwise rails ending in the lower part of the
  // screen at max scroll could never fill.
  var timelines = Array.prototype.slice.call(document.querySelectorAll(".timeline"));
  if (timelines.length) {
    var ticking = false;
    var update = function () {
      ticking = false;
      var vh = window.innerHeight;
      var left = document.documentElement.scrollHeight - window.scrollY - vh;
      var t = Math.max(0, Math.min(1, 1 - left / (vh * 0.4)));
      var line = vh * (0.6 + 0.4 * t);
      timelines.forEach(function (tl) {
        var r = tl.getBoundingClientRect();
        var fill = Math.max(0, Math.min(1, (line - r.top) / r.height));
        tl.style.setProperty("--fill", (fill * 100).toFixed(2) + "%");
        Array.prototype.forEach.call(tl.children, function (li) {
          li.classList.toggle("lit", li.getBoundingClientRect().top + 30 <= line);
        });
      });
    };
    var onScroll = function () { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    update();
  }

  // "Copy prompt" for assistants with no prefill link. Clipboard needs a secure
  // context, so file:// and old browsers get the text in a prompt box instead.
  document.querySelectorAll("[data-copy]").forEach(function (b) {
    var panel = b.closest(".ask-panel");
    var status = panel && panel.querySelector(".copy-status");
    b.addEventListener("click", function () {
      var text = b.getAttribute("data-copy");
      var done = function () { if (status) status.textContent = "Copied. Paste it into any AI assistant."; };
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(text).then(done, function () { window.prompt("Copy this prompt:", text); });
      } else {
        window.prompt("Copy this prompt:", text);
      }
    });
  });

  var form = document.getElementById("contact-form");
  if (form) {
    var status = document.getElementById("form-status");
    var submit = form.querySelector("button[type=submit]");
    form.addEventListener("submit", function (ev) {
      ev.preventDefault();
      var data = Object.fromEntries(new FormData(form));
      if (data.botcheck) return;
      if (!data.access_key || data.access_key.indexOf("YOUR_") === 0) {
        status.className = "form-status err";
        status.textContent = "The form isn't connected yet. Please reach out on GitHub instead.";
        return;
      }
      if ("h-captcha-response" in data && !data["h-captcha-response"]) {
        status.className = "form-status err";
        status.textContent = "Please complete the captcha first.";
        return;
      }
      data.from_name = "pegahcarter.github.io";
      // Fixed prefix gives the inbox one stable string to filter on; Web3Forms senders vary.
      data.subject = "Portfolio contact: " + data.subject;
      submit.disabled = true;
      status.className = "form-status";
      status.textContent = "Sending…";
      fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(data)
      })
        .then(function (r) { return r.json(); })
        .then(function (res) {
          if (res.success) {
            form.reset();
            status.className = "form-status ok";
            status.textContent = "Thanks, your message was sent. I'll get back to you soon.";
          } else {
            throw new Error(res.message || "Submission failed");
          }
        })
        .catch(function () {
          status.className = "form-status err";
          status.textContent = "Something went wrong sending that. Please try again in a minute.";
        })
        .finally(function () {
          submit.disabled = false;
          // Each hCaptcha token is single-use; a fresh challenge is needed for the next send.
          if (window.hcaptcha) { try { window.hcaptcha.reset(); } catch (e) {} }
        });
    });
  }
})();
