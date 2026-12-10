/* ==========================================================================
   BASALT ATHLETIC — behaviour
   ========================================================================== */

(function () {
  "use strict";

  /* ---------- header state ---------- */

  var header = document.getElementById("siteHeader");
  var onScroll = function () {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 32);
  };

  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* ---------- mobile nav ---------- */

  var toggle = document.getElementById("navToggle");
  var nav = document.getElementById("primaryNav");
  var lastFocus = null;

  var setNav = function (open) {
    if (!nav || !toggle) return;
    nav.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    document.body.classList.toggle("nav-open", open);
    if (header) header.classList.toggle("is-menu-open", open);
    if (open) {
      lastFocus = document.activeElement;
      var first = nav.querySelector("a");
      if (first) first.focus();
    } else if (lastFocus) {
      lastFocus.focus();
    }
  };

  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      setNav(toggle.getAttribute("aria-expanded") !== "true");
    });

    nav.addEventListener("click", function (event) {
      if (event.target.closest("a")) setNav(false);
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && nav.classList.contains("is-open")) {
        setNav(false);
      }
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > 900 && nav.classList.contains("is-open")) {
        setNav(false);
      }
    });
  }

  /* ---------- reveal on scroll ---------- */

  var reveals = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window && reveals.length) {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
    );

    reveals.forEach(function (el) {
      observer.observe(el);
    });
  } else {
    reveals.forEach(function (el) {
      el.classList.add("is-visible");
    });
  }

  /* ---------- timetable tabs ---------- */

  document.querySelectorAll("[data-timetable]").forEach(function (widget) {
    var tabs = Array.prototype.slice.call(widget.querySelectorAll('[role="tab"]'));
    var panels = Array.prototype.slice.call(
      widget.querySelectorAll('[role="tabpanel"]')
    );

    var select = function (index, focus) {
      tabs.forEach(function (tab, i) {
        var active = i === index;
        tab.setAttribute("aria-selected", String(active));
        tab.setAttribute("tabindex", active ? "0" : "-1");
        if (active && focus) tab.focus();
      });
      panels.forEach(function (panel, i) {
        if (i === index) {
          panel.removeAttribute("hidden");
        } else {
          panel.setAttribute("hidden", "");
        }
      });
    };

    tabs.forEach(function (tab, i) {
      tab.addEventListener("click", function () {
        select(i, false);
      });

      tab.addEventListener("keydown", function (event) {
        var next = null;
        if (event.key === "ArrowRight") next = (i + 1) % tabs.length;
        if (event.key === "ArrowLeft") next = (i - 1 + tabs.length) % tabs.length;
        if (event.key === "Home") next = 0;
        if (event.key === "End") next = tabs.length - 1;
        if (next !== null) {
          event.preventDefault();
          select(next, true);
        }
      });
    });

    select(0, false);
  });

  /* ---------- trial form ---------- */

  var form = document.getElementById("trialForm");
  var status = document.getElementById("formStatus");

  if (form) {
    var fields = {
      name: {
        input: form.querySelector("#name"),
        test: function (v) {
          return v.trim().length >= 2;
        }
      },
      phone: {
        input: form.querySelector("#phone"),
        test: function (v) {
          return (v.replace(/[^\d]/g, "") || "").length >= 8;
        }
      },
      email: {
        input: form.querySelector("#email"),
        test: function (v) {
          return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim());
        }
      },
      goal: {
        input: form.querySelector("#goal"),
        test: function (v) {
          return v !== "";
        }
      },
      time: {
        input: form.querySelector("#time"),
        test: function (v) {
          return v !== "";
        }
      }
    };

    var mark = function (key, valid) {
      var config = fields[key];
      if (!config || !config.input) return;
      var field = config.input.closest(".field");
      if (field) field.classList.toggle("is-invalid", !valid);
      config.input.setAttribute("aria-invalid", valid ? "false" : "true");
    };

    Object.keys(fields).forEach(function (key) {
      var input = fields[key].input;
      if (!input) return;
      var clear = function () {
        mark(key, true);
        if (status) {
          status.classList.remove("is-visible");
          status.textContent = "";
        }
      };
      input.addEventListener("input", clear);
      input.addEventListener("change", clear);
    });

    form.addEventListener("submit", function (event) {
      event.preventDefault();

      var firstInvalid = null;

      Object.keys(fields).forEach(function (key) {
        var config = fields[key];
        if (!config.input) return;
        var valid = config.test(config.input.value);
        mark(key, valid);
        if (!valid && !firstInvalid) firstInvalid = config.input;
      });

      if (firstInvalid) {
        firstInvalid.focus();
        if (status) {
          status.classList.remove("is-visible");
          status.textContent = "";
        }
        return;
      }

      var name = fields.name.input.value.trim().split(" ")[0];
      if (status) {
        status.textContent =
          "Thank you, " +
          name +
          ". This is a demo — nothing was sent or stored. In the real studio we would reply within one working day.";
        status.classList.add("is-visible");
      }

      form.reset();
      if (status) status.focus();
    });
  }

  /* ---------- year ---------- */

  var year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());
})();
