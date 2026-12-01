// Clean Culture: booking form. Prices below must match api/book.js.
(function () {
  var SERVICES = {
    "car-detail": {
      name: "Exterior car detailing",
      tiers: {
        sedan: { label: "Sedan, coupe or hatchback", price: 70 },
        suv: { label: "SUV, truck, van or 3-row", price: 90 }
      }
    },
    "car-interior": { name: "Interior car detailing", flat: 80 },
    "car-full": { name: "Full detail, inside & out", flat: 150 },
    driveway: { name: "Sidewalk & driveway washing", min: 80, max: 200 },
    fence: { name: "Fence pressure washing", min: 70, max: 120 },
    "trash-bin": { name: "Trash bin cleaning", unit: 20 }
  };
  var MAX_BINS = 20;

  var form = document.getElementById("book-form");
  var rows = document.getElementById("sum-rows");
  var amt = document.getElementById("sum-amt");
  var amtLbl = document.getElementById("sum-lbl");
  var msg = document.getElementById("form-msg");
  var submit = document.getElementById("submit");
  var optCar = document.getElementById("opt-car");
  var optBins = document.getElementById("opt-bins");
  var optSize = document.getElementById("opt-size");
  var binsInput = document.getElementById("bins");
  var dateInput = document.getElementById("date");

  function $(id) { return document.getElementById(id); }
  function val(name) {
    var el = form.elements[name];
    return el && el.value ? String(el.value).trim() : "";
  }
  function checked(name) {
    var el = form.querySelector('input[name="' + name + '"]:checked');
    return el ? el.value : "";
  }
  function money(n) { return "$" + n; }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function bins() {
    var n = parseInt(binsInput.value, 10);
    if (isNaN(n) || n < 1) n = 1;
    if (n > MAX_BINS) n = MAX_BINS;
    return n;
  }
  function prettyDate(iso) {
    if (!iso) return "";
    var p = iso.split("-");
    var d = new Date(+p[0], +p[1] - 1, +p[2]);
    return d.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric", year: "numeric" });
  }
  function localISO(d) {
    var m = String(d.getMonth() + 1).padStart(2, "0");
    var day = String(d.getDate()).padStart(2, "0");
    return d.getFullYear() + "-" + m + "-" + day;
  }

  // Estimate for the current selection. Returns { lines, total, label }.
  function estimate() {
    var svc = checked("service");
    var s = SERVICES[svc];
    if (!s) return null;
    var lines = [["Service", s.name]];
    var total = "—";
    var label = "Estimate";
    if (svc === "car-detail") {
      var t = s.tiers[checked("vehicle")];
      if (t) {
        lines.push(["Vehicle", t.label]);
        total = money(t.price);
        label = "Price";
      } else {
        total = "$70 to $90";
      }
    } else if (s.flat) {
      total = money(s.flat);
      label = "Price";
    } else if (svc === "trash-bin") {
      var n = bins();
      lines.push(["Bins", n + " × " + money(s.unit)]);
      total = money(n * s.unit);
      label = "Price";
    } else {
      total = money(s.min) + " to " + money(s.max);
      lines.push(["Pricing", "Confirmed on site"]);
    }
    var d = val("date");
    if (d) lines.push(["Date", prettyDate(d)]);
    if (val("window") && val("window") !== "No preference") lines.push(["Time", val("window")]);
    return { lines: lines, total: total, label: label };
  }

  function renderSummary() {
    var e = estimate();
    if (!e) {
      rows.innerHTML = '<li class="muted"><span>Select a service to see your price.</span></li>';
      amt.textContent = "—";
      amtLbl.textContent = "Estimate";
      return;
    }
    rows.innerHTML = e.lines.map(function (l) {
      return "<li><span>" + esc(l[0]) + "</span><span>" + esc(l[1]) + "</span></li>";
    }).join("");
    amt.textContent = e.total;
    amtLbl.textContent = e.label;
  }

  function showOptions() {
    var svc = checked("service");
    optCar.hidden = svc !== "car-detail";
    optBins.hidden = svc !== "trash-bin";
    var isCar = svc === "car-interior" || svc === "car-full";
    optSize.hidden = !(svc === "driveway" || svc === "fence" || isCar);
    $("size-lbl").innerHTML = (isCar ? "What vehicle is it?" : "Roughly how big is it?") + ' <span class="opt">(optional)</span>';
    $("size-note").placeholder = isCar ? "e.g. 2021 Honda CR-V" : "e.g. two-car driveway, about 40 ft of fence";
    $("size-hint").textContent = isCar ? "The price is flat. Tell us about the vehicle so we can plan." : "This helps us plan. The final price is confirmed on site before we start.";
  }

  function setErr(id, text) {
    var el = $("err-" + id);
    if (el) el.textContent = text || "";
    var f = $("f-" + id);
    if (f) f.classList.toggle("invalid", !!text);
  }
  function clearErrs() {
    ["service", "vehicle", "bins", "date", "address", "city", "name", "phone", "email"].forEach(function (k) { setErr(k, ""); });
    msg.textContent = "";
  }

  function validate() {
    clearErrs();
    var firstBad = null;
    function bad(id, text, focusId) {
      setErr(id, text);
      if (!firstBad) firstBad = $(focusId || id);
    }
    var svc = checked("service");
    if (!svc) bad("service", "Please choose a service.", "step-service");
    if (svc === "car-detail" && !checked("vehicle")) bad("vehicle", "Please choose your vehicle size.", "opt-car");
    if (svc === "trash-bin" && (bins() < 1)) bad("bins", "Enter at least 1 bin.", "bins");
    var d = val("date");
    if (!d) bad("date", "Please choose a day.", "pcal");
    else if (d < localISO(new Date())) bad("date", "Please pick today or a later date.");
    if (!val("address")) bad("address", "Please enter the street address.");
    if (!val("city")) bad("city", "Please enter the city.");
    if (!val("name")) bad("name", "Please enter your name.");
    var digits = val("phone").replace(/\D/g, "");
    if (digits.length < 10) bad("phone", "Please enter a phone number with area code.");
    var email = val("email");
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) bad("email", "That email doesn't look right.");
    if (firstBad) {
      firstBad.scrollIntoView({ behavior: "smooth", block: "center" });
      if (firstBad.focus) firstBad.focus({ preventScroll: true });
      return false;
    }
    return true;
  }

  function payload() {
    var svc = checked("service");
    return {
      service: svc,
      vehicle: svc === "car-detail" ? checked("vehicle") : "",
      bins: svc === "trash-bin" ? bins() : 0,
      sizeNote: val("sizeNote"),
      date: val("date"),
      window: val("window"),
      address: val("address"),
      city: val("city"),
      zip: val("zip"),
      name: val("name"),
      phone: val("phone"),
      email: val("email"),
      notes: val("notes"),
      website: val("website")
    };
  }

  function showSuccess(data, e) {
    var root = $("book-root");
    var detail = e.lines.concat([["Where", data.address + ", " + data.city + (data.zip ? " " + data.zip : "")], ["Contact", data.name + ", " + data.phone]]);
    root.innerHTML =
      '<section class="success" style="grid-column: 1 / -1" aria-live="polite">' +
      "<h2>Request received</h2>" +
      "<p>Thanks, " + esc(data.name.split(" ")[0]) + ". We'll be in touch to confirm the day, time and final price.</p>" +
      '<ul class="sum-rows">' + detail.map(function (l) { return "<li><span>" + esc(l[0]) + "</span><span>" + esc(l[1]) + "</span></li>"; }).join("") + "</ul>" +
      '<a class="btn" href="index.html">Back to home</a>' +
      "</section>";
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  form.addEventListener("submit", function (ev) {
    ev.preventDefault();
    if (!validate()) return;
    var data = payload();
    var e = estimate();
    submit.disabled = true;
    submit.textContent = "Sending...";
    msg.textContent = "";
    fetch("/api/book", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data)
    }).then(function (r) {
      return r.json().catch(function () { return {}; }).then(function (j) { return { ok: r.ok, body: j }; });
    }).then(function (res) {
      if (res.ok && res.body && res.body.ok) { showSuccess(data, e); return; }
      throw new Error((res.body && res.body.error) || "failed");
    }).catch(function (err) {
      submit.disabled = false;
      submit.textContent = "Request booking";
      if (err && err.message === "day_unavailable") { fetch("/api/availability").then(function (r) { return r.json(); }).then(function (j) { if (j && j.ok) fillDays(j.days); }).catch(function () {}); }
      msg.textContent = err && err.message === "day_unavailable"
        ? "Sorry, that day just filled up or closed. Please choose another day, or call 407-221-9378."
        : "We couldn't send that. Please try again, or call 407-221-9378 to book.";
    });
  });

  // Wiring
  // Clear a field's error as soon as the customer changes it.
  function clearFor(t) {
    setErr(t.type === "radio" ? t.name : t.id, "");
    if (t.name === "service") setErr("vehicle", "");
  }
  form.addEventListener("change", function (ev) { clearFor(ev.target); showOptions(); renderSummary(); });
  form.addEventListener("input", function (ev) {
    clearFor(ev.target);
    if (ev.target === binsInput || ev.target.id === "date") renderSummary();
  });
  $("bins-minus").addEventListener("click", function () { binsInput.value = Math.max(1, bins() - 1); renderSummary(); });
  $("bins-plus").addEventListener("click", function () { binsInput.value = Math.min(MAX_BINS, bins() + 1); renderSummary(); });
  binsInput.addEventListener("blur", function () { binsInput.value = bins(); renderSummary(); });

  // "Your day" summary and the time buttons.
  function renderYourDay() {
    var d = val("date"), t = val("window");
    var out = $("yourday");
    if (!d) { out.textContent = "Pick a day"; out.className = "yd-val empty"; return; }
    out.className = "yd-val";
    out.innerHTML = esc(prettyDate(d).replace(/, \d{4}$/, "")) + (t && t !== "No preference" ? ' <span class="yd-t">&middot; ' + esc(t) + "</span>" : "");
  }
  $("chips").addEventListener("click", function (ev) {
    var b = ev.target.closest("[data-time]");
    if (!b) return;
    $("window").value = b.getAttribute("data-time");
    Array.prototype.forEach.call($("chips").querySelectorAll("[data-time]"), function (x) {
      x.setAttribute("aria-pressed", x === b ? "true" : "false");
    });
    renderSummary();
    renderYourDay();
  });

  // Calendar of open days (set in the CRM). Closed days are faded and can't be chosen.
  var openDays = [], view = null;
  var MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  function pad2(n) { return String(n).padStart(2, "0"); }
  function renderCal() {
    var box = $("pcal");
    if (!openDays.length) { box.innerHTML = '<p class="pcal-load">No open days right now. Please call 407-221-9378.</p>'; return; }
    var y = view.y, m = view.m, ym = y + "-" + pad2(m + 1), today = localISO(new Date());
    var first = new Date(y, m, 1).getDay(), count = new Date(y, m + 1, 0).getDate();
    var prevOk = ym > openDays[0].slice(0, 7), nextOk = ym < openDays[openDays.length - 1].slice(0, 7);
    var sel = dateInput.value;
    var h = '<div class="pcal-head"><span class="pcal-title">' + MONTHS[m] + " <b>" + y + '</b></span><span class="pcal-navs"><button type="button" class="pcal-nav" data-nav="-1" aria-label="Previous month"' + (prevOk ? "" : " disabled") + '>&#8249;</button><button type="button" class="pcal-nav" data-nav="1" aria-label="Next month"' + (nextOk ? "" : " disabled") + '>&#8250;</button></span></div><div class="pcal-grid">';
    ["S", "M", "T", "W", "T", "F", "S"].forEach(function (d) { h += '<span class="pcal-dow">' + d + "</span>"; });
    for (var i = 0; i < first; i++) h += "<span></span>";
    for (var d = 1; d <= count; d++) {
      var iso = ym + "-" + pad2(d), open = openDays.indexOf(iso) >= 0;
      h += '<button type="button" class="pcal-day' + (open ? " is-open" : "") + (iso === sel ? " is-sel" : "") + (iso === today ? " is-today" : "") + '" data-day="' + iso + '"' + (open ? ' aria-pressed="' + (iso === sel) + '"' : " disabled") + ">" + d + "</button>";
    }
    h += '</div><div class="pcal-foot"><span class="pcal-tip"><i></i>Open days</span></div>';
    box.innerHTML = h;
  }
  $("pcal").addEventListener("click", function (ev) {
    var nav = ev.target.closest("[data-nav]");
    if (nav && !nav.disabled) {
      var dt = new Date(view.y, view.m + (+nav.getAttribute("data-nav")), 1);
      view = { y: dt.getFullYear(), m: dt.getMonth() };
      return renderCal();
    }
    var day = ev.target.closest("[data-day]");
    if (day && !day.disabled) {
      dateInput.value = day.getAttribute("data-day");
      dateInput.dispatchEvent(new Event("input", { bubbles: true }));
      renderCal();
      renderYourDay();
    }
  });
  function fillDays(days) {
    openDays = days.slice().sort();
    if (dateInput.value && openDays.indexOf(dateInput.value) < 0) dateInput.value = "";
    if (openDays.length) {
      var f = (dateInput.value || openDays[0]).split("-");
      view = { y: +f[0], m: +f[1] - 1 };
    }
    renderCal();
    renderYourDay();
  }
  function weekendFallback() {
    var out = [], d = new Date();
    for (var i = 0; i < 70; i++) {
      var w = d.getDay();
      if (w === 0 || w === 6) out.push(localISO(d));
      d.setDate(d.getDate() + 1);
    }
    return out;
  }
  fetch("/api/availability").then(function (r) { return r.json(); }).then(function (j) {
    fillDays(j && j.ok && Array.isArray(j.days) ? j.days : weekendFallback());
  }).catch(function () { fillDays(weekendFallback()); });

  // Preselect from ?service=
  var q = new URLSearchParams(location.search).get("service");
  if (q && SERVICES[q]) {
    var radio = form.querySelector('input[name="service"][value="' + q + '"]');
    if (radio) radio.checked = true;
  }
  showOptions();
  renderSummary();
  renderYourDay();
})();
