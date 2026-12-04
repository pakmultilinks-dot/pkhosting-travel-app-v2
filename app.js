/* PK Hosting and Travel.pk app v2 logic. No payments and no bookings happen here. */
(function () {
  "use strict";

  function fmt(n) { return "Rs " + n.toLocaleString("en-US"); }

  /* ---------- Theme (dark mode) ---------- */
  var themeBtn = document.getElementById("theme-toggle");
  var savedTheme = null;
  try { savedTheme = localStorage.getItem("pk-travel-theme"); } catch (e) {}
  var prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  var theme = savedTheme || (prefersDark ? "dark" : "light");
  function applyTheme(t) {
    document.documentElement.setAttribute("data-theme", t);
    themeBtn.textContent = t === "dark" ? "Light mode" : "Dark mode";
  }
  applyTheme(theme);
  themeBtn.addEventListener("click", function () {
    theme = theme === "dark" ? "light" : "dark";
    applyTheme(theme);
    try { localStorage.setItem("pk-travel-theme", theme); } catch (e) {}
  });

  /* ---------- View switching ---------- */
  var views = { home: "view-home", hosting: "view-hosting", travel: "view-travel" };
  function showView(name) {
    Object.keys(views).forEach(function (k) {
      document.getElementById(views[k]).classList.toggle("active", k === name);
    });
    document.querySelectorAll(".navbtn").forEach(function (b) {
      b.classList.toggle("active", b.getAttribute("data-nav") === name);
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
  document.querySelectorAll("[data-nav]").forEach(function (el) {
    el.addEventListener("click", function (e) {
      e.preventDefault();
      showView(el.getAttribute("data-nav"));
      var scrollTarget = el.getAttribute("data-scroll");
      if (scrollTarget) {
        setTimeout(function () {
          var t = document.getElementById(scrollTarget);
          if (t) { t.scrollIntoView({ behavior: "smooth", block: "start" }); }
        }, 60);
      }
    });
  });
  document.querySelectorAll("[data-scroll]").forEach(function (el) {
    if (el.getAttribute("data-nav")) { return; }
    el.addEventListener("click", function () {
      var t = document.getElementById(el.getAttribute("data-scroll"));
      if (t) { t.scrollIntoView({ behavior: "smooth", block: "start" }); }
    });
  });

  /* ---------- Hosting sub-tabs ---------- */
  document.querySelectorAll(".subtab").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var name = btn.getAttribute("data-subtab");
      document.querySelectorAll(".subtab").forEach(function (b) {
        b.classList.toggle("active", b === btn);
      });
      document.querySelectorAll(".subtab-panel").forEach(function (p) {
        p.classList.toggle("active", p.id === "subtab-" + name);
      });
    });
  });

  /* ---------- 3-year totals on every plan card ---------- */
  document.querySelectorAll(".plan-card[data-first]").forEach(function (card) {
    var first = parseInt(card.getAttribute("data-first"), 10);
    var renew = parseInt(card.getAttribute("data-renew"), 10);
    var total = first + renew * 2;
    var el = card.querySelector(".plan-total");
    if (el) {
      el.textContent = "3-year total at 1-year renewal prices: " + fmt(total) + " (first year " + fmt(first) + " + 2 renewals at " + fmt(renew) + ")";
    }
  });

  /* ---------- Domain prices (39 extensions, checked live 4 Dec 2026) ---------- */
  /* reg = registration price, renew = renewal price, term = "1yr" or "2yr", offer = supplier offer note */
  var DOMAINS = [
    { ext: ".com", reg: 3299, renew: 3762, term: "1yr", note: "Black Friday, was 3,762" },
    { ext: ".pk", reg: 3899, renew: 5460, term: "2yr", note: "Black Friday, was 5,460" },
    { ext: ".com.pk", reg: 3899, renew: 5460, term: "2yr", note: "Black Friday, was 5,460" },
    { ext: ".org.pk", reg: 3899, renew: 5460, term: "2yr", note: "Black Friday, was 5,460" },
    { ext: ".net.pk", reg: 3899, renew: 5460, term: "2yr", note: "Black Friday, was 5,460" },
    { ext: ".edu.pk", reg: 3899, renew: 5460, term: "2yr", note: "Black Friday, was 5,460" },
    { ext: ".biz.pk", reg: 3899, renew: 5460, term: "2yr", note: "Black Friday, was 5,460" },
    { ext: ".web.pk", reg: 3899, renew: 5460, term: "2yr", note: "Black Friday, was 5,460" },
    { ext: ".ac.pk", reg: 3899, renew: 5460, term: "2yr", note: "Black Friday, was 5,460" },
    { ext: ".net", reg: 4265, renew: 4265, term: "1yr", note: "" },
    { ext: ".org", reg: 3956, renew: 4028, term: "1yr", note: "" },
    { ext: ".co", reg: 5394, renew: 10788, term: "1yr", note: "Renews at double the registration price" },
    { ext: ".io", reg: 17981, renew: 17981, term: "1yr", note: "" },
    { ext: ".store", reg: 14449, renew: 14449, term: "1yr", note: "" },
    { ext: ".online", reg: 9889, renew: 9961, term: "1yr", note: "" },
    { ext: ".shop", reg: 543, renew: 10860, term: "1yr", note: "Supplier offer ends 31 Dec 2026" },
    { ext: ".site", reg: 9961, renew: 9961, term: "1yr", note: "" },
    { ext: ".info", reg: 9599, renew: 9999, term: "1yr", note: "" },
    { ext: ".xyz", reg: 1102, renew: 4855, term: "1yr", note: "Supplier offer ends 31 Dec 2026" },
    { ext: ".app", reg: 4999, renew: 4999, term: "1yr", note: "" },
    { ext: ".tech", reg: 17693, renew: 17693, term: "1yr", note: "" },
    { ext: ".biz", reg: 6545, renew: 6545, term: "1yr", note: "" },
    { ext: ".me", reg: 4906, renew: 5883, term: "1yr", note: "Supplier offer ends 31 Dec 2026" },
    { ext: ".cloud", reg: 7264, renew: 7264, term: "1yr", note: "" },
    { ext: ".website", reg: 7264, renew: 7264, term: "1yr", note: "" },
    { ext: ".uk", reg: 1967, renew: 1967, term: "1yr", note: "" },
    { ext: ".asia", reg: 1384, renew: 4028, term: "1yr", note: "Supplier offer ends 31 Dec 2026" },
    { ext: ".digital", reg: 1739, renew: 11580, term: "1yr", note: "Supplier offer ends 31 Dec 2026" },
    { ext: ".agency", reg: 2209, renew: 9422, term: "1yr", note: "Supplier offer ends 31 Dec 2026" },
    { ext: ".business", reg: 1739, renew: 5466, term: "1yr", note: "Supplier offer ends 31 Dec 2026" },
    { ext: ".company", reg: 1739, renew: 5826, term: "1yr", note: "Supplier offer ends 31 Dec 2026" },
    { ext: ".design", reg: 16255, renew: 16255, term: "1yr", note: "" },
    { ext: ".blog", reg: 1202, renew: 7264, term: "1yr", note: "Supplier offer ends 31 Dec 2026" },
    { ext: ".email", reg: 4147, renew: 8703, term: "1yr", note: "Supplier offer ends 31 Dec 2026" },
    { ext: ".aaa.pro", reg: 45024, renew: 45024, term: "1yr", note: "" },
    { ext: ".ac.ke", reg: 59678, renew: 59678, term: "1yr", note: "" },
    { ext: ".ac.mu", reg: 35242, renew: 35242, term: "1yr", note: "" },
    { ext: ".ac.ni", reg: 47109, renew: 61134, term: "1yr", note: "" },
    { ext: ".ac.nz", reg: 4664, renew: 4664, term: "1yr", note: "" }
  ];
  var domainTableBody = document.getElementById("domain-table-body");
  var domainExtSelect = document.getElementById("domain-ext");
  var domainCalcExt = document.getElementById("domain-calc-ext");
  DOMAINS.forEach(function (d) {
    var opt = document.createElement("option");
    opt.value = d.ext;
    opt.textContent = d.ext;
    domainExtSelect.appendChild(opt);
    var opt2 = document.createElement("option");
    opt2.value = d.ext;
    opt2.textContent = d.ext + " (" + fmt(d.reg) + " / " + (d.term === "2yr" ? "2yr" : "yr") + ")";
    domainCalcExt.appendChild(opt2);
  });
  function renderDomainTable() {
    var filter = document.getElementById("domain-filter").value;
    var q = document.getElementById("domain-search-box").value.trim().toLowerCase();
    domainTableBody.innerHTML = "";
    DOMAINS.forEach(function (d) {
      if (filter === "pk" && d.ext.slice(-3) !== ".pk") { return; }
      if (filter === "cheap") { var yearlyRenew = d.term === "2yr" ? d.renew / 2 : d.renew; if (yearlyRenew >= 5000) { return; } }
      if (q && d.ext.indexOf(q) === -1) { return; }
      var tr = document.createElement("tr");
      var termLabel = d.term === "2yr" ? "2 years" : "1 year";
      tr.innerHTML = "<td><strong>" + d.ext + "</strong></td><td>" + fmt(d.reg) + "</td><td>" + termLabel + "</td><td>" + fmt(d.renew) + (d.term === "2yr" ? " / 2 years" : " /yr") + "</td><td>" + (d.note || "") + "</td>";
      domainTableBody.appendChild(tr);
    });
    if (!domainTableBody.children.length) {
      domainTableBody.innerHTML = '<tr><td colspan="5">No extension matches that filter.</td></tr>';
    }
  }
  document.getElementById("domain-filter").addEventListener("change", renderDomainTable);
  document.getElementById("domain-search-box").addEventListener("input", renderDomainTable);
  renderDomainTable();

  /* ---------- Domain search form ---------- */
  var domainForm = document.getElementById("domain-form");
  domainForm.addEventListener("submit", function (e) {
    e.preventDefault();
    var name = document.getElementById("domain-name").value.trim().toLowerCase().replace(/[^a-z0-9-]/g, "");
    var ext = domainExtSelect.value;
    var out = document.getElementById("domain-result");
    if (!name) {
      out.hidden = false;
      out.textContent = "Type a domain name first, for example mybusiness.";
      return;
    }
    var d = null;
    DOMAINS.forEach(function (x) { if (x.ext === ext) { d = x; } });
    var termLabel = d.term === "2yr" ? "2 years" : "1 year";
    out.hidden = false;
    out.innerHTML = "<strong>" + name + ext + "</strong> - registration " + fmt(d.reg) + " for " + termLabel + ", renewal " + fmt(d.renew) + (d.term === "2yr" ? " per 2 years" : " per year") + (d.note ? " (" + d.note + ")." : ".") +
      " Check live availability for this name on pkhosting.com.";
  });

  /* ---------- Plan price toggle (shared plans) ---------- */
  var toggleFirst = document.getElementById("toggle-first");
  var toggleRenew = document.getElementById("toggle-renew");
  function setPeriod(period) {
    toggleFirst.classList.toggle("active", period === "first");
    toggleRenew.classList.toggle("active", period === "renew");
    document.querySelectorAll("#subtab-shared .plan-now").forEach(function (el) {
      el.textContent = period === "first" ? el.getAttribute("data-first") : el.getAttribute("data-renew");
    });
    document.querySelectorAll("#subtab-shared .plan-was").forEach(function (el) {
      el.textContent = period === "first" ? el.getAttribute("data-was-first") : el.getAttribute("data-was-renew");
      el.style.display = period === "first" ? "" : "none";
    });
    document.querySelectorAll("#subtab-shared .plan-note").forEach(function (el) {
      el.textContent = period === "first" ? el.getAttribute("data-note-first") : el.getAttribute("data-note-renew");
    });
  }
  toggleFirst.addEventListener("click", function () { setPeriod("first"); });
  toggleRenew.addEventListener("click", function () { setPeriod("renew"); });

  /* ---------- Order modal (information only) ---------- */
  var orderModal = document.getElementById("order-modal");
  var orderPlan = document.getElementById("order-plan");
  document.querySelectorAll("[data-order]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var plan = btn.getAttribute("data-order");
      var card = btn.closest(".plan-card");
      var priceEl = card.querySelector(".plan-now");
      var price = priceEl ? priceEl.textContent : "";
      orderPlan.innerHTML = "<strong>" + plan + "</strong>" + (price ? " - " + price + " per year." : ".");
      document.getElementById("order-title").textContent = "Order " + plan;
      orderModal.hidden = false;
    });
  });
  document.getElementById("order-close").addEventListener("click", function () { orderModal.hidden = true; });
  orderModal.addEventListener("click", function (e) { if (e.target === orderModal) { orderModal.hidden = true; } });

  /* ---------- Plan cost calculator ---------- */
  var calcResult = document.getElementById("calc-result");
  function runPlanCalc() {
    var parts = document.getElementById("calc-plan").value.split("|");
    var first = parseInt(parts[0], 10);
    var renew = parseInt(parts[1], 10);
    var name = parts[2];
    var years = parseInt(document.getElementById("calc-term").value, 10);
    var total = years === 1 ? first : first + renew * (years - 1);
    var html = "<strong>" + name + " - " + years + " year" + (years > 1 ? "s" : "") + ": " + fmt(total) + "</strong><br>" +
      "First year: " + fmt(first) + ". Renewal: " + fmt(renew) + " per year.";
    if (years > 1) {
      html += "<br>Total for " + years + " years: " + fmt(first) + " + " + (years - 1) + " renewal" + (years > 2 ? "s" : "") + " at " + fmt(renew) + " = <strong>" + fmt(total) + "</strong>.";
    }
    html += "<br>Heads up: our 2 Dec 2026 check found checkout totals the renewal price, so the first payment at checkout may be " + fmt(renew) + ", not " + fmt(first) + ".";
    calcResult.innerHTML = html;
  }
  document.getElementById("calc-plan").addEventListener("change", runPlanCalc);
  document.getElementById("calc-term").addEventListener("change", runPlanCalc);
  runPlanCalc();

  /* ---------- Domain cost calculator ---------- */
  var domainCalcResult = document.getElementById("domain-calc-result");
  function runDomainCalc() {
    var ext = domainCalcExt.value;
    var years = parseInt(document.getElementById("domain-calc-term").value, 10);
    var d = null;
    DOMAINS.forEach(function (x) { if (x.ext === ext) { d = x; } });
    var html;
    if (d.term === "2yr") {
      var terms = years <= 2 ? 1 : 2;
      var effYears = terms * 2;
      var total = d.reg + (terms - 1) * d.renew;
      html = "<strong>" + ext + " for " + effYears + " years: " + fmt(total) + "</strong><br>" +
        "Registration (2 years): " + fmt(d.reg) + ". Renewal (2 years): " + fmt(d.renew) + "." +
        (years !== effYears ? "<br>Note: " + ext + " has a 2-year minimum term, so the closest term to " + years + " years is " + effYears + " years." : "");
    } else {
      var total2 = d.reg + (years - 1) * d.renew;
      html = "<strong>" + ext + " for " + years + " year" + (years > 1 ? "s" : "") + ": " + fmt(total2) + "</strong><br>" +
        "Registration: " + fmt(d.reg) + ". Renewal: " + fmt(d.renew) + " per year." +
        (years > 1 ? "<br>Total: " + fmt(d.reg) + " + " + (years - 1) + " renewal" + (years > 2 ? "s" : "") + " at " + fmt(d.renew) + " = <strong>" + fmt(total2) + "</strong>." : "");
    }
    domainCalcResult.innerHTML = html;
  }
  domainCalcExt.addEventListener("change", runDomainCalc);
  document.getElementById("domain-calc-term").addEventListener("change", runDomainCalc);
  runDomainCalc();

  /* ---------- Flight search ---------- */
  var CITY_NAMES = { LHE: "Lahore", ISB: "Islamabad", KHI: "Karachi", DXB: "Dubai", IST: "Istanbul", BKK: "Bangkok", KUL: "Kuala Lumpur", GYD: "Baku", JED: "Jeddah" };
  /* Verified live fares, checked November 2026. Now out of date. */
  var VERIFIED_FARES = [
    { from: "LHE", to: "DXB", date: "2026-11-24", flights: 11, offers: 30, fromPrice: "Rs108,251" },
    { from: "ISB", to: "DXB", date: "2026-11-24", flights: 13, offers: 27, fromPrice: "Rs104,098" },
    { from: "LHE", to: "DXB", date: "2026-12-10", flights: 18, offers: 36, fromPrice: "Rs109,790" }
  ];
  var flightForm = document.getElementById("flight-form");
  var flightResults = document.getElementById("flight-results");
  flightForm.addEventListener("submit", function (e) {
    e.preventDefault();
    var from = document.getElementById("flight-from").value;
    var to = document.getElementById("flight-to").value;
    var date = document.getElementById("flight-date").value;
    var pax = document.getElementById("flight-pax").value;
    if (from === to) {
      flightResults.innerHTML = '<div class="info-box"><strong>Pick two different cities.</strong> From and To cannot be the same city.</div>';
      return;
    }
    var matches = VERIFIED_FARES.filter(function (f) { return f.from === from && f.to === to && f.date === date; });
    var html = "";
    if (matches.length === 0) {
      html = '<div class="info-box"><strong>No stored fare for ' + CITY_NAMES[from] + ' to ' + CITY_NAMES[to] + ' on ' + date + '.</strong><br>' +
        'Live fares change daily, so we do not show a guessed price for this route and date. Check travel.pk for current options, or ask the Travel.pk team on +92 42 3569 2952.</div>';
    } else {
      html = '<p><strong>Results for ' + CITY_NAMES[from] + ' to ' + CITY_NAMES[to] + ', ' + pax + ' passenger' + (pax > 1 ? 's' : '') + '.</strong> Fares checked live in November 2026 and now out of date. Live fares change daily.</p>';
      matches.forEach(function (f) {
        html += '<div class="fare-card"><h3>' + CITY_NAMES[from] + ' to ' + CITY_NAMES[to] + ' - ' + f.date + '</h3>' +
          '<p class="fare-price">From ' + f.fromPrice + '</p>' +
          '<p class="fare-meta">' + f.flights + ' flights, ' + f.offers + ' offers. Price is per person, one way, in PKR. Baggage, change and refund rules vary by fare, check them before payment.</p>' +
          '<button class="btn btn-blue" type="button" data-book="' + CITY_NAMES[from] + ' to ' + CITY_NAMES[to] + ' on ' + f.date + '">Book with the team</button></div>';
      });
      html += '<p class="fineprint">The cheapest-looking fare is not always the least expensive journey. Compare departure time, connections and total duration alongside price.</p>';
    }
    flightResults.innerHTML = html;
    bindBookButtons();
  });

  /* ---------- Booking modal (information only) ---------- */
  var bookModal = document.getElementById("book-modal");
  function bindBookButtons() {
    document.querySelectorAll("[data-book]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        document.getElementById("book-route").innerHTML = "<strong>Route:</strong> " + btn.getAttribute("data-book") + ".";
        bookModal.hidden = false;
      });
    });
  }
  document.getElementById("book-close").addEventListener("click", function () { bookModal.hidden = true; });
  bookModal.addEventListener("click", function (e) { if (e.target === bookModal) { bookModal.hidden = true; } });

  /* ---------- Packages (12, all tailored quote) ---------- */
  var PACKAGES = [
    { name: "Hunza Valley Tour", note: "Valleys, forts and mountain views." },
    { name: "Skardu and Deosai Tour", note: "Lakes, cold desert and high plateau." },
    { name: "Dubai City Break", note: "City, shopping and desert safari." },
    { name: "Istanbul Explorer", note: "Historic city, Bosphorus and bazaars." },
    { name: "Bangkok and Pattaya Tour", note: "City, food and beaches." },
    { name: "Kuala Lumpur Getaway", note: "City towers and island trips." },
    { name: "Baku City Tour", note: "Old town and Caspian waterfront." },
    { name: "Maldives Island Escape", note: "Island resort stay and clear water." },
    { name: "Umrah Package", note: "Flights, stays and ground arrangements." },
    { name: "Northern Areas Family Tour", note: "Hunza, Skardu and Naran in one trip." },
    { name: "Murree and Galiyat Weekend", note: "Hills, pine forests and cool air." },
    { name: "Neelum Valley Tour", note: "Green valley, rivers and villages." }
  ];
  var pkgGrid = document.getElementById("pkg-grid");
  PACKAGES.forEach(function (p) {
    var card = document.createElement("article");
    card.className = "pkg-card";
    card.innerHTML = "<h3>" + p.name + "</h3><p>" + p.note + "</p>" +
      '<p class="pkg-price">Tailored quote</p>' +
      '<button class="btn btn-blue" type="button" data-book="' + p.name + '">Ask the team for a quote</button>';
    pkgGrid.appendChild(card);
  });
  bindBookButtons();

  /* ---------- Trip checklist ---------- */
  var checklist = document.getElementById("checklist");
  var progressEl = document.getElementById("checklist-progress");
  var boxes = checklist.querySelectorAll("input[type='checkbox']");
  function updateChecklist() {
    var done = 0;
    boxes.forEach(function (b) {
      b.closest(".check-item").classList.toggle("done", b.checked);
      if (b.checked) { done++; }
    });
    progressEl.textContent = done + " of " + boxes.length + " items done.";
    try {
      var state = [];
      boxes.forEach(function (b) { state.push(b.checked ? "1" : "0"); });
      localStorage.setItem("pk-travel-checklist", state.join(""));
    } catch (e) {}
  }
  try {
    var saved = localStorage.getItem("pk-travel-checklist");
    if (saved) {
      boxes.forEach(function (b, i) { b.checked = saved[i] === "1"; });
    }
  } catch (e) {}
  boxes.forEach(function (b) { b.addEventListener("change", updateChecklist); });
  document.getElementById("checklist-reset").addEventListener("click", function () {
    boxes.forEach(function (b) { b.checked = false; });
    updateChecklist();
  });
  updateChecklist();

  /* ---------- Destination photos: drop any that failed to load ---------- */
  /* In a slow or blocked network an image can sit empty. After the page
     settles, remove photos that never loaded so the card collapses cleanly. */
  function prunePhotos() {
    document.querySelectorAll(".dest-photo").forEach(function (img) {
      if (img.complete && img.naturalWidth === 0) { img.remove(); }
    });
  }
  window.addEventListener("load", function () { setTimeout(prunePhotos, 2000); });
  setTimeout(prunePhotos, 5000);

  /* ---------- Escape closes modals ---------- */
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") { orderModal.hidden = true; bookModal.hidden = true; }
  });
})();
