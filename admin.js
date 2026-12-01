// Clean Culture CRM: admin interface. Talks to /api/admin.
(function () {
  var SERVICES = [
    ["car-detail", "Exterior car detailing"],
    ["car-interior", "Interior car detailing"],
    ["car-full", "Full detail, inside & out"],
    ["driveway", "Sidewalk & driveway washing"],
    ["fence", "Fence pressure washing"],
    ["trash-bin", "Trash bin cleaning"],
    ["other", "Other"]
  ];
  var SERVICE_NAME = {};
  SERVICES.forEach(function (s) { SERVICE_NAME[s[0]] = s[1]; });
  var STATUSES = [["new", "New"], ["confirmed", "Confirmed"], ["completed", "Completed"], ["cancelled", "Cancelled"]];
  var BILLING = [["unbilled", "To bill"], ["outstanding", "Owed"], ["paid", "Paid"]];
  var BILLING_NAME = { unbilled: "To bill", outstanding: "Owed", paid: "Paid" };
  var METHODS = ["", "Cash", "Card", "Bank transfer", "Check", "Other"];
  var WINDOWS = ["", "No preference", "Morning", "Afternoon", "Evening"];
  var ERRORS = {
    unauthorized: "Your session ended. Please sign in again.",
    wrong_password: "That password isn't right.",
    admin_not_configured: "The admin password hasn't been set up on the server yet.",
    db_not_configured: "The database isn't connected yet.",
    name_required: "Please enter a name.",
    phone_required: "Please enter a phone number with area code.",
    phone_in_use: "Another customer already has that phone number.",
    invalid_amount: "That amount doesn't look right.",
    amount_required: "Enter the amount before marking a job billed or paid.",
    invalid_service: "Please choose a service.",
    not_found: "That record no longer exists.",
    bad_request: "That didn't go through. Please try again.",
    server_error: "Something went wrong on the server. Try again."
  };

  var state = { tab: "dash", jobFilters: { q: "", status: "", billing: "" }, custQuery: "", drawerOpener: null, month: null, sched: null };

  function $(id) { return document.getElementById(id); }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function todayISO() {
    var d = new Date();
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  }
  function money(c) {
    if (c == null) return "—";
    var whole = c % 100 === 0;
    return "$" + (c / 100).toLocaleString("en-US", { minimumFractionDigits: whole ? 0 : 2, maximumFractionDigits: 2 });
  }
  function fmtDate(iso) {
    if (!iso) return "—";
    var p = iso.split("-");
    var d = new Date(+p[0], +p[1] - 1, +p[2]);
    var sameYear = d.getFullYear() === new Date().getFullYear();
    return d.toLocaleDateString("en-US", sameYear ? { month: "short", day: "numeric" } : { month: "short", day: "numeric", year: "numeric" });
  }
  function telHref(p) { return "tel:" + String(p).replace(/[^\d+]/g, ""); }
  function debounce(fn, ms) {
    var t;
    return function () { var a = arguments, c = this; clearTimeout(t); t = setTimeout(function () { fn.apply(c, a); }, ms); };
  }
  function toast(msg, bad) {
    var t = $("toast");
    t.textContent = msg;
    t.className = "toast show" + (bad ? " bad" : "");
    clearTimeout(toast._t);
    toast._t = setTimeout(function () { t.className = "toast" + (bad ? " bad" : ""); }, 3200);
  }
  function errText(code) { return ERRORS[code] || "Something went wrong. Please try again."; }

  // ---------- API ----------
  function api(action, data) {
    var body = Object.assign({ action: action }, data || {});
    return fetch("/api/admin", {
      method: "POST",
      credentials: "same-origin",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body)
    }).then(function (r) {
      return r.json().catch(function () { return {}; }).then(function (j) {
        if (r.status === 401 && action !== "login") { showLogin(); }
        if (!r.ok || !j.ok) { var e = new Error(j.error || "server_error"); e.code = j.error || "server_error"; throw e; }
        return j;
      });
    });
  }

  // ---------- Chips ----------
  function statusChip(s) { return '<span class="chip s-' + esc(s) + '">' + esc((STATUSES.filter(function (x) { return x[0] === s; })[0] || [0, s])[1]) + "</span>"; }
  function billingChip(j) {
    if (j.status === "cancelled" && j.billing === "unbilled") return '<span class="chip b-none">—</span>';
    return '<span class="chip b-' + esc(j.billing) + '">' + esc(BILLING_NAME[j.billing]) + "</span>";
  }
  function opts(list, current, withBlank) {
    var out = "";
    list.forEach(function (o) {
      var v = Array.isArray(o) ? o[0] : o;
      var l = Array.isArray(o) ? o[1] : (o || (withBlank || "—"));
      out += '<option value="' + esc(v) + '"' + (v === current ? " selected" : "") + ">" + esc(l) + "</option>";
    });
    return out;
  }

  // ---------- Login / app shell ----------
  function showLogin() {
    closeDrawer();
    $("boot").hidden = true;
    $("app").hidden = true;
    $("login").hidden = false;
    $("login-pw").value = "";
    $("login-pw").focus();
  }
  function showApp(dbOk) {
    $("boot").hidden = true;
    $("login").hidden = true;
    $("app").hidden = false;
    $("db-warn").hidden = dbOk;
    var h = (location.hash || "").replace("#", "");
    setTab(["dash", "jobs", "customers", "schedule"].indexOf(h) >= 0 ? h : "dash");
  }

  $("login-form").addEventListener("submit", function (ev) {
    ev.preventDefault();
    var btn = $("login-btn");
    $("login-msg").textContent = "";
    btn.disabled = true;
    api("login", { password: $("login-pw").value }).then(function () {
      return api("me");
    }).then(function (me) {
      btn.disabled = false;
      showApp(me.db);
    }).catch(function (e) {
      btn.disabled = false;
      $("login-msg").textContent = errText(e.code);
    });
  });
  $("logout").addEventListener("click", function () {
    api("logout").catch(function () {}).then(showLogin);
  });

  // ---------- Tabs ----------
  function setTab(tab) {
    state.tab = tab;
    ["dash", "jobs", "customers", "schedule"].forEach(function (t) {
      $("view-" + t).hidden = t !== tab;
    });
    Array.prototype.forEach.call(document.querySelectorAll(".tab"), function (b) {
      if (b.getAttribute("data-tab") === tab) b.setAttribute("aria-current", "page"); else b.removeAttribute("aria-current");
    });
    try { history.replaceState(null, "", "#" + tab); } catch (e) {}
    refresh();
  }
  Array.prototype.forEach.call(document.querySelectorAll(".tab"), function (b) {
    b.addEventListener("click", function () { setTab(b.getAttribute("data-tab")); });
  });
  function refresh() {
    if (state.tab === "dash") return loadDash();
    if (state.tab === "jobs") return loadJobs();
    if (state.tab === "schedule") return loadSchedule();
    return loadCustomers();
  }


  // ---------- Schedule ----------
  var MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  function pad(n) { return String(n).padStart(2, "0"); }
  function isoOf(y, m, d) { return y + "-" + pad(m + 1) + "-" + pad(d); }
  function monthKey(y, m) { return y + "-" + pad(m + 1); }
  function isWeekendDay(y, m, d) { var w = new Date(y, m, d).getDay(); return w === 0 || w === 6; }

  function loadSchedule() {
    var v = $("view-schedule");
    if (!state.month) { var n = new Date(); state.month = { y: n.getFullYear(), m: n.getMonth() }; }
    var y = state.month.y, m = state.month.m;
    if (!v.getAttribute("data-built")) {
      v.setAttribute("data-built", "1");
      v.innerHTML = '<div class="view-title"><h1>Schedule</h1></div>' +
        '<p class="sched-help">Tap a day to open or close it. Customers can only book open days. Saturdays and Sundays are open unless you close them.</p>' +
        '<div class="sched-legend"><span><i class="lg open"></i>Open</span><span><i class="lg closed"></i>Closed</span><span><i class="lg off"></i>Not offered</span></div>' +
        '<div class="cal" id="cal"></div>';
      v.addEventListener("click", function (ev) {
        var nav = ev.target.closest("[data-nav]");
        if (nav) {
          var dlt = +nav.getAttribute("data-nav");
          var d = new Date(state.month.y, state.month.m + dlt, 1);
          state.month = { y: d.getFullYear(), m: d.getMonth() };
          return loadSchedule();
        }
        var tdy = ev.target.closest("[data-today]");
        if (tdy) { state.month = null; return loadSchedule(); }
        var cell = ev.target.closest("[data-day]");
        if (cell && !cell.disabled) toggleDay(cell.getAttribute("data-day"), cell.getAttribute("data-open") === "1", +cell.getAttribute("data-n") || 0);
      });
    }
    api("get_schedule", { month: monthKey(y, m) }).then(function (r) {
      state.sched = r;
      drawCalendar();
    }).catch(loadFail($("cal")));
  }

  function drawCalendar() {
    var y = state.month.y, m = state.month.m, r = state.sched || { overrides: {}, jobs: {} };
    var today = todayISO();
    var first = new Date(y, m, 1).getDay();
    var days = new Date(y, m + 1, 0).getDate();
    var html = '<div class="cal-head"><button type="button" class="cal-nav" data-nav="-1" aria-label="Previous month">&#8249;</button><h2>' + MONTHS[m] + " " + y + '</h2><button type="button" class="cal-nav" data-nav="1" aria-label="Next month">&#8250;</button><button type="button" class="link-btn" data-today="1">Today</button></div>';
    html += '<div class="cal-grid">';
    ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].forEach(function (d) { html += '<div class="cal-dow">' + d + "</div>"; });
    for (var i = 0; i < first; i++) html += '<div class="cal-blank"></div>';
    for (var d = 1; d <= days; d++) {
      var iso = isoOf(y, m, d);
      var ov = Object.prototype.hasOwnProperty.call(r.overrides, iso) ? r.overrides[iso] : null;
      var open = ov === null ? isWeekendDay(y, m, d) : ov;
      var past = iso < today;
      var n = r.jobs[iso] || 0;
      var cls = "cal-day " + (open ? "is-open" : (isWeekendDay(y, m, d) ? "is-closed" : "is-off")) + (past ? " is-past" : "") + (iso === today ? " is-today" : "");
      var label = open ? "Open" : (isWeekendDay(y, m, d) ? "Closed" : "");
      html += '<button type="button" class="' + cls + '" data-day="' + iso + '" data-open="' + (open ? 1 : 0) + '" data-n="' + n + '"' + (past ? " disabled" : "") +
        ' aria-label="' + esc(fmtDate(iso) + ", " + (open ? "open" : "closed") + (n ? ", " + n + " booked" : "")) + '"><span class="cd-num">' + d + '</span><span class="cd-state">' + label + "</span>" + (n ? '<span class="cd-n">' + n + " booked</span>" : "") + "</button>";
    }
    html += "</div>";
    $("cal").innerHTML = html;
  }

  function toggleDay(iso, wasOpen, n) {
    var cell = document.querySelector('[data-day="' + iso + '"]');
    var next = !wasOpen;
    // Update the screen straight away, then save. Undo if the save fails.
    var ov = state.sched.overrides;
    var prev = Object.prototype.hasOwnProperty.call(ov, iso) ? ov[iso] : undefined;
    var y = +iso.slice(0, 4), m = +iso.slice(5, 7) - 1, d = +iso.slice(8, 10);
    if (next === isWeekendDay(y, m, d)) delete ov[iso]; else ov[iso] = next;
    drawCalendar();
    api("set_day", { day: iso, open: next }).then(function () {
      toast(fmtDate(iso) + (next ? " is open for booking" : " is closed") + (!next && n ? " (" + n + " booking" + (n === 1 ? "" : "s") + " already on this day)" : ""));
    }).catch(function (e) {
      if (prev === undefined) delete ov[iso]; else ov[iso] = prev;
      drawCalendar();
      toast(errText(e.code), true);
    });
  }

  // ---------- Dashboard ----------
  function rowList(jobs, mode) {
    if (!jobs.length) return '<p class="empty">Nothing here.</p>';
    return '<ul class="rowlist">' + jobs.map(function (j) {
      var sub = esc(SERVICE_NAME[j.service] || j.service) + (j.job_date ? " · " + esc(fmtDate(j.job_date)) : "") + (mode === "owing" && j.billed_at ? " · billed " + esc(fmtDate(j.billed_at)) : "");
      return '<li><button type="button" data-job="' + j.id + '"><span class="rl-name">' + esc(j.customer_name) + '</span><span class="rl-amt">' + esc(j.amount_cents != null ? money(j.amount_cents) : (mode === "new" ? "" : "")) + '</span><span class="rl-sub">' + sub + "</span></button></li>";
    }).join("") + "</ul>";
  }
  function loadDash() {
    var v = $("view-dash");
    api("summary", { today: todayISO() }).then(function (s) {
      var c = s.counts;
      v.innerHTML =
        '<div class="view-title"><h1>Dashboard</h1></div>' +
        '<div class="cards">' +
        stat("jobs", { status: "new" }, c.new_requests, "New requests", "Waiting for you to confirm", c.new_requests ? "hot" : "") +
        stat("jobs", { status: "confirmed" }, c.upcoming, "Coming up", "Confirmed, next 7 days", "") +
        stat("jobs", { billing: "unbilled", status: "completed" }, c.to_bill, "To bill", "Completed, no bill sent", c.to_bill ? "warn" : "") +
        stat("jobs", { billing: "outstanding" }, money(c.outstanding_cents), "Owed to you", c.outstanding_count + " unpaid bill" + (c.outstanding_count === 1 ? "" : "s"), c.outstanding_count ? "warn" : "") +
        stat("jobs", { billing: "paid" }, money(c.paid_month_cents), "Paid this month", "", "") +
        stat("customers", null, c.customers, "Customers", "", "") +
        "</div>" +
        '<div class="panels">' +
        '<div class="panel"><h2>New requests</h2>' + rowList(s.newJobs, "new") + "</div>" +
        '<div class="panel"><h2>Completed, not billed</h2>' + rowList(s.toBill, "tobill") + "</div>" +
        '<div class="panel"><h2>Billed, waiting on payment</h2>' + rowList(s.owing, "owing") + "</div>" +
        "</div>";
    }).catch(loadFail(v));
  }
  function stat(tab, filter, n, label, sub, cls) {
    return '<button type="button" class="stat ' + cls + '" data-go="' + tab + '" data-filter="' + esc(JSON.stringify(filter || {})) + '">' +
      '<span class="n">' + esc(n) + '</span><span class="l">' + esc(label) + "</span>" + (sub ? '<span class="s">' + esc(sub) + "</span>" : "") + "</button>";
  }
  function loadFail(v) {
    return function (e) {
      if (e.code === "unauthorized") return;
      v.innerHTML = '<p class="a-warn">' + esc(errText(e.code)) + "</p>";
    };
  }

  // ---------- Jobs ----------
  function jobFiltersHTML() {
    var f = state.jobFilters;
    return '<div class="filters">' +
      '<div class="field grow"><label for="f-q">Search</label><input type="search" id="f-q" placeholder="Name, phone, address, notes" value="' + esc(f.q) + '"></div>' +
      '<div class="field"><label for="f-status">Status</label><select id="f-status"><option value="">All</option>' + opts(STATUSES, f.status) + "</select></div>" +
      '<div class="field"><label for="f-billing">Billing</label><select id="f-billing"><option value="">All</option>' + opts(BILLING, f.billing) + "</select></div>" +
      '<button type="button" class="mini" id="f-clear">Clear</button></div>';
  }
  function loadJobs() {
    var v = $("view-jobs");
    if (!v.getAttribute("data-built")) {
      v.setAttribute("data-built", "1");
      v.innerHTML = '<div class="view-title"><h1>Jobs</h1><button type="button" class="btn small" data-newjob="1">New job</button></div>' + jobFiltersHTML() + '<p class="count" id="jobs-count"></p><div class="tbl" id="jobs-table"></div>';
      $("f-q").addEventListener("input", debounce(function () { state.jobFilters.q = $("f-q").value; loadJobs(); }, 250));
      $("f-status").addEventListener("change", function () { state.jobFilters.status = $("f-status").value; loadJobs(); });
      $("f-billing").addEventListener("change", function () { state.jobFilters.billing = $("f-billing").value; loadJobs(); });
      $("f-clear").addEventListener("click", function () {
        state.jobFilters = { q: "", status: "", billing: "" };
        $("f-q").value = ""; $("f-status").value = ""; $("f-billing").value = "";
        loadJobs();
      });
    }
    $("f-q").value = state.jobFilters.q;
    $("f-status").value = state.jobFilters.status;
    $("f-billing").value = state.jobFilters.billing;
    api("list_jobs", state.jobFilters).then(function (r) {
      $("jobs-count").textContent = r.jobs.length + " job" + (r.jobs.length === 1 ? "" : "s");
      if (!r.jobs.length) {
        $("jobs-table").innerHTML = '<p class="empty-row">No jobs match. New website bookings show up here automatically.</p>';
        return;
      }
      $("jobs-table").innerHTML = '<table class="t"><thead><tr><th>Date</th><th>Customer</th><th>Service</th><th>Status</th><th class="num">Amount</th><th>Billing</th></tr></thead><tbody>' +
        r.jobs.map(function (j) {
          return '<tr data-job="' + j.id + '" tabindex="0"><td>' + esc(fmtDate(j.job_date || j.created)) + (j.job_date ? "" : '<span class="sub">requested</span>') +
            '</td><td><span class="who">' + esc(j.customer_name) + '</span><span class="sub">' + esc(j.customer_phone) + "</span></td><td>" +
            esc(SERVICE_NAME[j.service] || j.service) + (j.details ? '<span class="sub">' + esc(j.details) + "</span>" : "") + "</td><td>" + statusChip(j.status) +
            '</td><td class="num">' + esc(money(j.amount_cents)) + (j.quote && j.amount_cents == null ? '<span class="sub">' + esc(j.quote) + "</span>" : "") + "</td><td>" + billingChip(j) +
            (j.paid_at ? '<span class="sub">' + esc(fmtDate(j.paid_at)) + "</span>" : "") + "</td></tr>";
        }).join("") + "</tbody></table>";
    }).catch(loadFail($("jobs-table")));
  }

  // ---------- Customers ----------
  function loadCustomers() {
    var v = $("view-customers");
    if (!v.getAttribute("data-built")) {
      v.setAttribute("data-built", "1");
      v.innerHTML = '<div class="view-title"><h1>Customers</h1></div><div class="filters"><div class="field grow"><label for="c-q">Search</label><input type="search" id="c-q" placeholder="Name, phone, email, city" value="' + esc(state.custQuery) + '"></div></div><p class="count" id="cust-count"></p><div class="tbl" id="cust-table"></div>';
      $("c-q").addEventListener("input", debounce(function () { state.custQuery = $("c-q").value; loadCustomers(); }, 250));
    }
    api("list_customers", { q: state.custQuery }).then(function (r) {
      $("cust-count").textContent = r.customers.length + " customer" + (r.customers.length === 1 ? "" : "s");
      if (!r.customers.length) {
        $("cust-table").innerHTML = '<p class="empty-row">No customers yet. They are added automatically when someone books on the site.</p>';
        return;
      }
      $("cust-table").innerHTML = '<table class="t"><thead><tr><th>Customer</th><th>Phone</th><th class="num">Jobs</th><th>Last job</th><th class="num">Paid</th><th class="num">Owing</th></tr></thead><tbody>' +
        r.customers.map(function (c) {
          return '<tr data-cust="' + c.id + '" tabindex="0"><td><span class="who">' + esc(c.name) + "</span>" + (c.email || c.city ? '<span class="sub">' + esc([c.email, c.city].filter(Boolean).join(" · ")) + "</span>" : "") +
            "</td><td>" + esc(c.phone) + '</td><td class="num">' + c.jobs + "</td><td>" + esc(fmtDate(c.last_job)) + '</td><td class="num">' + esc(money(c.paid_cents)) +
            '</td><td class="num">' + (c.owing_cents ? '<span class="chip b-outstanding">' + esc(money(c.owing_cents)) + "</span>" : "—") + "</td></tr>";
        }).join("") + "</tbody></table>";
    }).catch(loadFail($("cust-table")));
  }

  // ---------- Drawer ----------
  function openDrawer(html) {
    var d = $("drawer");
    state.drawerOpener = document.activeElement;
    d.innerHTML = html;
    d.hidden = false;
    $("backdrop").hidden = false;
    d.scrollTop = 0;
    var first = d.querySelector("input:not([type=hidden]):not([readonly]), select");
    if (first) first.focus({ preventScroll: true }); else d.querySelector(".x-btn").focus();
  }
  function closeDrawer() {
    $("drawer").hidden = true;
    $("backdrop").hidden = true;
    $("drawer").innerHTML = "";
    if (state.drawerOpener && state.drawerOpener.focus) { try { state.drawerOpener.focus(); } catch (e) {} }
    state.drawerOpener = null;
  }
  $("backdrop").addEventListener("click", closeDrawer);
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !$("drawer").hidden) closeDrawer(); });

  function field(id, label, inner, cls) { return '<div class="field ' + (cls || "") + '"><label for="' + id + '">' + label + "</label>" + inner + "</div>"; }
  function input(id, val, attrs) { return '<input id="' + id + '" value="' + esc(val) + '" ' + (attrs || "") + ">"; }

  // job === null means a new job. customer is { id, name, phone, email } when adding a job for an existing customer.
  function openJob(job, customer) {
    var j = job || { service: "car-detail", status: "confirmed", job_date: "", time_window: "", details: "", quote: "", address: "", city: "", zip: "", amount_cents: null, billed_at: "", paid_at: "", payment_method: "", notes: "" };
    var isNew = !job;
    var cust = customer || {};
    var amt = j.amount_cents == null ? "" : (j.amount_cents / 100).toFixed(2);
    var who;
    if (!isNew) {
      who = '<div class="readonly"><b>' + esc(j.customer_name) + '</b><br><a href="' + esc(telHref(j.customer_phone)) + '">' + esc(j.customer_phone) + "</a>" +
        (j.customer_email ? " · " + esc(j.customer_email) : "") + '<br><button type="button" class="mini" style="margin-top:10px" data-cust="' + j.customer_id + '">View customer</button></div>';
    } else if (cust.id) {
      who = '<div class="readonly"><b>' + esc(cust.name) + "</b><br>" + esc(cust.phone) + "</div>";
    } else {
      who = '<div class="fields">' + field("jf-cname", "Name", input("jf-cname", "", 'autocomplete="off" maxlength="80"')) +
        field("jf-cphone", "Phone", input("jf-cphone", "", 'type="tel" inputmode="tel" maxlength="24" placeholder="407-555-0123"')) +
        field("jf-cemail", 'Email <span class="opt">(optional)</span>', input("jf-cemail", "", 'type="email" maxlength="120"'), "full") + "</div>" +
        '<p class="hint" style="margin-top:8px">If this phone number is already a customer, the job is added to them.</p>';
    }
    var html =
      '<div class="drawer-head"><div><h2 id="drawer-title">' + (isNew ? "New job" : "Job #" + j.id) + '</h2><p class="sub">' +
      (isNew ? "Add a job you took by phone or in person." : esc(j.source === "website" ? "Booked on the website " + fmtDate(j.created) : "Added by hand " + fmtDate(j.created))) +
      '</p></div><button type="button" class="x-btn" data-close="1" aria-label="Close">&times;</button></div>' +
      '<form id="job-form" novalidate data-id="' + (isNew ? "" : j.id) + '" data-cid="' + esc(cust.id || "") + '">' +
      '<fieldset><legend>Customer</legend>' + who + "</fieldset>" +
      '<fieldset><legend>Job</legend><div class="fields">' +
      field("jf-service", "Service", '<select id="jf-service">' + opts(SERVICES, j.service) + "</select>") +
      field("jf-status", "Status", '<select id="jf-status">' + opts(STATUSES, j.status) + "</select>") +
      field("jf-date", "Date", input("jf-date", j.job_date, 'type="date"')) +
      field("jf-window", "Time", '<select id="jf-window">' + opts(WINDOWS, j.time_window, "Not set") + "</select>") +
      field("jf-details", "Details", input("jf-details", j.details, 'maxlength="200" placeholder="e.g. SUV, 2 bins, two-car driveway"'), "full") +
      field("jf-address", "Address", input("jf-address", j.address, 'maxlength="160"'), "full") +
      field("jf-city", "City", input("jf-city", j.city, 'maxlength="80"')) +
      field("jf-zip", "ZIP / postal code", input("jf-zip", j.zip, 'maxlength="12"')) +
      (j.quote ? field("jf-quote", "Price shown to customer", input("jf-quote", j.quote, 'maxlength="80"'), "full") : '<input type="hidden" id="jf-quote" value="">') +
      "</div></fieldset>" +
      '<fieldset><legend>Billing</legend><div class="fields">' +
      field("jf-amount", "Amount ($)", input("jf-amount", amt, 'type="number" min="0" step="0.01" inputmode="decimal"')) +
      field("jf-method", "Paid by", '<select id="jf-method">' + opts(METHODS, j.payment_method, "Not set") + "</select>") +
      field("jf-billed", "Billed on", input("jf-billed", j.billed_at, 'type="date"')) +
      field("jf-paid", "Paid on", input("jf-paid", j.paid_at, 'type="date"')) +
      '</div><div class="quick"><button type="button" class="mini" data-quick="bill">Billed today</button><button type="button" class="mini" data-quick="paid">Paid today</button><button type="button" class="mini" data-quick="clear">Clear billing</button></div>' +
      '<p class="hint">Enter the amount, then mark it billed or paid. Paid jobs count toward "Paid this month".</p></fieldset>' +
      '<fieldset><legend>Notes</legend>' + field("jf-notes", "Notes", '<textarea id="jf-notes" maxlength="1000">' + esc(j.notes) + "</textarea>") + "</fieldset>" +
      '<p class="form-msg" id="drawer-msg" role="alert"></p>' +
      '<div class="drawer-actions"><button class="btn small" type="submit" id="job-save">Save job</button><button type="button" class="link-btn" data-close="1">Cancel</button>' +
      (isNew ? "" : '<button type="button" class="danger" data-delete="job">Delete</button>') + "</div></form>";
    openDrawer(html);
  }

  function openCustomer(id) {
    api("get_customer", { id: id }).then(function (r) {
      var c = r.customer;
      var billed = 0, paid = 0, owing = 0;
      r.jobs.forEach(function (j) {
        if (j.status === "cancelled") return;
        if (j.paid_at) paid += j.amount_cents || 0; else if (j.billed_at) owing += j.amount_cents || 0;
        if (j.amount_cents && (j.billed_at || j.paid_at)) billed += j.amount_cents;
      });
      var hist = r.jobs.length ? '<ul class="hist">' + r.jobs.map(function (j) {
        return '<li><button type="button" data-job="' + j.id + '"><span class="h-main">' + esc(SERVICE_NAME[j.service] || j.service) + "</span><span>" + esc(money(j.amount_cents)) +
          '</span><span class="h-sub">' + esc(fmtDate(j.job_date || j.created)) + " · " + statusChip(j.status) + " " + billingChip(j) + "</span></button></li>";
      }).join("") + "</ul>" : '<p class="empty">No jobs yet.</p>';
      var html =
        '<div class="drawer-head"><div><h2 id="drawer-title">' + esc(c.name) + '</h2><p class="sub">Customer since ' + esc(fmtDate(c.created)) + " · billed " + esc(money(billed)) + " · paid " + esc(money(paid)) +
        (owing ? " · <b style=\"color:#ff9a75\">owing " + esc(money(owing)) + "</b>" : "") +
        '</p></div><button type="button" class="x-btn" data-close="1" aria-label="Close">&times;</button></div>' +
        '<form id="cust-form" novalidate data-id="' + c.id + '"><fieldset><legend>Details</legend><div class="fields">' +
        field("cf-name", "Name", input("cf-name", c.name, 'maxlength="80"')) +
        field("cf-phone", "Phone", input("cf-phone", c.phone, 'type="tel" inputmode="tel" maxlength="24"')) +
        field("cf-email", "Email", input("cf-email", c.email, 'type="email" maxlength="120"'), "full") +
        field("cf-address", "Address", input("cf-address", c.address, 'maxlength="160"'), "full") +
        field("cf-city", "City", input("cf-city", c.city, 'maxlength="80"')) +
        field("cf-zip", "ZIP / postal code", input("cf-zip", c.zip, 'maxlength="12"')) +
        field("cf-notes", "Notes", '<textarea id="cf-notes" maxlength="4000">' + esc(c.notes) + "</textarea>", "full") +
        '</div></fieldset><fieldset><legend>Jobs (' + r.jobs.length + ")</legend>" + hist + "</fieldset>" +
        '<p class="form-msg" id="drawer-msg" role="alert"></p>' +
        '<div class="drawer-actions"><button class="btn small" type="submit">Save customer</button><button type="button" class="mini" data-addjob="' + c.id + '">Add job</button>' +
        '<button type="button" class="danger" data-delete="customer">Delete</button></div></form>';
      state.custForAdd = { id: c.id, name: c.name, phone: c.phone, email: c.email };
      openDrawer(html);
    }).catch(function (e) { toast(errText(e.code), true); });
  }

  function val(id) { var el = $(id); return el ? el.value.trim() : ""; }

  function saveJob(form) {
    var msg = $("drawer-msg");
    msg.textContent = "";
    var id = form.getAttribute("data-id");
    var cid = form.getAttribute("data-cid");
    var job = {
      id: id || undefined, service: val("jf-service"), status: val("jf-status"), job_date: val("jf-date"), time_window: val("jf-window"),
      details: val("jf-details"), quote: val("jf-quote"), address: val("jf-address"), city: val("jf-city"), zip: val("jf-zip"),
      amount: val("jf-amount"), payment_method: val("jf-method"), billed_at: val("jf-billed"), paid_at: val("jf-paid"), notes: val("jf-notes")
    };
    var payload = { job: job };
    if (!id) {
      if (cid) payload.customer = { id: cid };
      else {
        payload.customer = { name: val("jf-cname"), phone: val("jf-cphone"), email: val("jf-cemail") };
        if (!payload.customer.name) { msg.textContent = errText("name_required"); $("jf-cname").focus(); return; }
        if (payload.customer.phone.replace(/\D/g, "").length < 10) { msg.textContent = errText("phone_required"); $("jf-cphone").focus(); return; }
      }
    }
    var btn = $("job-save");
    btn.disabled = true;
    api("save_job", payload).then(function () {
      closeDrawer();
      toast("Job saved");
      refresh();
    }).catch(function (e) {
      btn.disabled = false;
      msg.textContent = errText(e.code);
    });
  }

  function saveCustomer(form) {
    var msg = $("drawer-msg");
    msg.textContent = "";
    var c = { id: form.getAttribute("data-id"), name: val("cf-name"), phone: val("cf-phone"), email: val("cf-email"), address: val("cf-address"), city: val("cf-city"), zip: val("cf-zip"), notes: val("cf-notes") };
    api("save_customer", { customer: c }).then(function () {
      closeDrawer();
      toast("Customer saved");
      refresh();
    }).catch(function (e) { msg.textContent = errText(e.code); });
  }

  var armed = null;
  function deleteRecord(kind, btn, id) {
    if (armed !== btn) {
      armed = btn;
      btn.classList.add("armed");
      btn.textContent = kind === "customer" ? "Click again: delete customer and all their jobs" : "Click again to delete";
      setTimeout(function () { if (armed === btn) { armed = null; btn.classList.remove("armed"); btn.textContent = "Delete"; } }, 4500);
      return;
    }
    api(kind === "customer" ? "delete_customer" : "delete_job", { id: id }).then(function () {
      closeDrawer();
      toast(kind === "customer" ? "Customer deleted" : "Job deleted");
      refresh();
    }).catch(function (e) { $("drawer-msg").textContent = errText(e.code); });
  }

  // ---------- Clicks and keys ----------
  document.addEventListener("click", function (ev) {
    var t = ev.target;
    var el;
    if ((el = t.closest("[data-close]"))) return closeDrawer();
    if ((el = t.closest("[data-quick]"))) {
      var kind = el.getAttribute("data-quick");
      var amount = val("jf-amount");
      var msg = $("drawer-msg");
      msg.textContent = "";
      if (kind === "clear") { $("jf-billed").value = ""; $("jf-paid").value = ""; $("jf-method").value = ""; return; }
      if (!amount) { msg.textContent = errText("amount_required"); $("jf-amount").focus(); return; }
      if (kind === "bill") { $("jf-billed").value = $("jf-billed").value || todayISO(); }
      if (kind === "paid") { $("jf-paid").value = todayISO(); if (!$("jf-billed").value) $("jf-billed").value = todayISO(); if ($("jf-status").value === "new" || $("jf-status").value === "confirmed") $("jf-status").value = "completed"; }
      return;
    }
    if ((el = t.closest("[data-delete]"))) {
      var f = el.closest("form");
      return deleteRecord(el.getAttribute("data-delete"), el, f.getAttribute("data-id"));
    }
    if ((el = t.closest("[data-addjob]"))) { closeDrawer(); return openJob(null, state.custForAdd); }
    if ((el = t.closest("[data-newjob]")) || t.closest("#new-job")) return openJob(null);
    if ((el = t.closest("[data-go]"))) {
      var f2 = {};
      try { f2 = JSON.parse(el.getAttribute("data-filter") || "{}"); } catch (e) {}
      if (el.getAttribute("data-go") === "jobs") state.jobFilters = { q: "", status: f2.status || "", billing: f2.billing || "" };
      return setTab(el.getAttribute("data-go"));
    }
    if ((el = t.closest("[data-job]"))) {
      var jid = el.getAttribute("data-job");
      return api("list_jobs", {}).then(function (r) {
        var job = r.jobs.filter(function (x) { return String(x.id) === jid; })[0];
        if (!job) return toast(errText("not_found"), true);
        closeDrawer();
        openJob(job);
      }).catch(function (e) { toast(errText(e.code), true); });
    }
    if ((el = t.closest("[data-cust]"))) { closeDrawer(); return openCustomer(el.getAttribute("data-cust")); }
  });
  document.addEventListener("keydown", function (ev) {
    if (ev.key !== "Enter") return;
    var row = ev.target.closest && ev.target.closest("tr[data-job], tr[data-cust]");
    if (row && ev.target === row) row.click();
  });
  document.addEventListener("submit", function (ev) {
    if (ev.target.id === "job-form") { ev.preventDefault(); saveJob(ev.target); }
    if (ev.target.id === "cust-form") { ev.preventDefault(); saveCustomer(ev.target); }
  });

  // ---------- Start ----------
  api("me").then(function (me) { showApp(me.db); }).catch(function () { showLogin(); });
})();
