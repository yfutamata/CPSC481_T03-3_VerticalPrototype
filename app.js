/* ===== Icons (simple stand-ins; swap for your Figma exports in /assets later) ===== */
const ICONS = {
  search:   '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><circle cx="10" cy="10" r="6.5"/><path d="M15 15l6 6"/></svg>',
};

/* ===== Top bar content per page ===== */
const TOPBAR = {
  home: () => `
  <button class="employee-login" type="button" data-go="login">Employee<br>Login</button>
  <button class="icon-btn" type="button" data-go="settings" aria-label="Settings">
    <img src="images/Settings.svg" alt="" width="30" height="30">
  </button>`,
  employee: () => currentArg() ? "" : `
  <button class="icon-btn" type="button" data-go="settings" aria-label="Settings">
    <img src="images/Settings.svg" alt="" width="30" height="30">
  </button>`,
  vendor: () => currentArg() ? "" : `
  <button class="icon-btn" type="button" data-go="settings" aria-label="Settings">
    <img src="images/Settings.svg" alt="" width="30" height="30">
  </button>`,
  food:   () => `<button class="icon-btn" type="button" data-go="food/search" aria-label="Search food">${ICONS.search}</button>`,
  "food-search": () => "",
  events: () => "",
  "add-event": () => "",
  schedule: () => "",
  map:      () => "",
};

/* ===== Build the screens from data ===== */
/* The icon markup for one nav item: either inline SVG, or your layered image parts */
function navIconHtml(item) {
  if (item.svg) return item.svg;
  const parts = item.parts || [{ src: item.icon, active: "black" }];
  return parts.map(p => {
    const cls = p.active === "keep" ? "" : `to-${p.active}`;
    const f = item.frame;
    const pos = f
      ? `style="inset:auto;left:${p.x / f.w * 100}%;top:${p.y / f.h * 100}%;width:${p.w / f.w * 100}%;height:${p.h / f.h * 100}%"`
      : "";
    return `<img class="icon-part ${cls}" src="${p.src}" alt="" ${pos}>`;
  }).join("");
}

function buildNav() {
  document.getElementById("bottom-nav").innerHTML = NAV_ITEMS.map(item => `
    <a class="nav-item" href="#/${item.id}" data-nav="${item.id}">
      <span class="nav-icon">${navIconHtml(item)}</span>
      <span class="nav-label">${item.label}</span>
    </a>`).join("");
}

function buildEmployeeNav() {
  document.getElementById("employee-nav").innerHTML = EMPLOYEE_NAV_ITEMS.map(item => `
    <button class="nav-item" type="button" data-emp-nav="${item.id}"
            data-go="${item.id === "home" ? "employee" : "employee/" + item.id}">
      <span class="nav-icon">${navIconHtml(item)}</span>
      <span class="nav-label">${item.label}</span>
    </button>`).join("");
}

function buildVendorNav() {
  document.getElementById("vendor-nav").innerHTML = VENDOR_NAV_ITEMS.map(item => `
    <button class="nav-item" type="button" data-stall-nav="${item.id}"
            data-go="${item.id === "home" ? "vendor" : "vendor/" + item.id}">
      <span class="nav-icon">${navIconHtml(item)}</span>
      <span class="nav-label">${item.label}</span>
    </button>`).join("");
}

/* ===== Employee login ===== */
let employee = null;   /* the logged-in employee, or null. Reloading the page logs out. */

function setLoginError(on) {
  document.getElementById("login-error").hidden = !on;
  ["login-username", "login-password"].forEach(id => {
    const input = document.getElementById(id);
    input.classList.toggle("is-invalid", on);
    if (on) input.setAttribute("aria-invalid", "true");
    else input.removeAttribute("aria-invalid");
  });
}

function resetLoginForm() {
  setLoginError(false);
  document.getElementById("login-form").reset();
}

function buildEmployeeHome() {
  document.getElementById("emp-name").textContent = employee.firstName;
  document.getElementById("emp-events").innerHTML = EMPLOYEE_EVENTS.map(ev => `
    <li>
      <button class="emp-event" type="button" data-employee-event="${ev.id}">
        <span class="emp-event-text">
          <strong>${ev.title}</strong>
          <span class="emp-event-desc">${ev.description}</span>
          <span class="emp-event-time">${ev.time}</span>
        </span>
        <span class="emp-event-bar" aria-hidden="true"></span>
        <svg class="emp-event-chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>
      </button>
    </li>`).join("");
}

/* ===== Employee tabs: Events, Tickets, Vendors ===== */
const EMP_TABS = ["home", "events", "tickets", "vendors"];
const empQuery = { events: "", tickets: "", vendors: "" };   /* what is typed in each search box */

const EMP_BAR     = '<span class="emp-event-bar" aria-hidden="true"></span>';
const EMP_CHEVRON = '<svg class="emp-event-chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>';
const EMP_PENCIL  = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 013 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>';

/* True when the search text appears in any of the given texts (or the box is empty) */
function empMatches(query, ...texts) {
  const q = query.trim().toLowerCase();
  return !q || texts.join(" ").toLowerCase().includes(q);
}

function empEscape(text) {
  return String(text).replace(/[&<>"']/g, c =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

function renderEmpEvents() {
  const note = document.getElementById("emp-events-notice");
  note.textContent = empNotice;
  note.hidden = !empNotice;

  const items = EMP_EVENTS.filter(e => empMatches(empQuery.events, e.title, e.description));
  document.getElementById("emp-events-list").innerHTML = items.length
    ? items.map(e => `
      <li>
        <button class="emp-event" type="button" data-emp-event="${e.id}">
          <span class="emp-event-text">
            <strong>${empEscape(e.title)}</strong>
            <span class="emp-event-desc">${empEscape(e.description)}</span>
          </span>
          ${EMP_BAR}${EMP_CHEVRON}
        </button>
      </li>`).join("")
    : `<li class="empty-state">No events match your search.</li>`;
}

function renderEmpTickets() {
  const items = EMP_TICKETS.filter(t => empMatches(empQuery.tickets, t.name, `${t.tickets} ride tickets`));
  document.getElementById("emp-tickets-list").innerHTML = items.length
    ? items.map(t => `
      <li>
        <button class="emp-event emp-event--compact" type="button" data-emp-ticket="${t.id}">
          <span class="emp-event-text">
            <strong>${t.name}</strong>
            <span class="emp-event-desc">${t.tickets} ride tickets</span>
          </span>
          ${EMP_BAR}${EMP_CHEVRON}
        </button>
      </li>`).join("")
    : `<li class="empty-state">No ride ticket bundles match your search.</li>`;
}

let vendorNotice = "";   /* message shown on the Vendors tab after a vendor is saved */

function renderEmpVendors() {
  const note = document.getElementById("emp-vendors-notice");
  note.textContent = vendorNotice;
  note.hidden = !vendorNotice;

  const items = EMP_VENDORS.filter(v => empMatches(empQuery.vendors, v.name, v.description, v.location));
  document.getElementById("emp-vendors-count").textContent = `${items.length} available`;
  document.getElementById("emp-vendors-list").innerHTML = items.length
    ? items.map(v => `
      <li>
        <button class="emp-event emp-event--compact emp-event--edit" type="button"
                data-emp-vendor="${v.id}" data-go="employee/vendors/edit/${v.id}">
          <span class="emp-event-text">
            <strong>${empEscape(v.name)}</strong>
            <span class="emp-event-desc">${empEscape(v.description)}</span>
            <span class="emp-event-meta">${empEscape(v.location)}</span>
          </span>
          ${EMP_BAR}
          <span class="emp-edit" aria-hidden="true">${EMP_PENCIL}<span>Edit</span></span>
        </button>
      </li>`).join("")
    : `<li class="empty-state">No vendors match your search.</li>`;
}

function showEmployeeTab(arg, sub, item) {
  closeEmpEventModal();
  closeVendorItemModal();

  const editing = (arg === "events" && sub === "edit") ? (EMP_EVENTS.find(e => e.id === item) || null) : null;
  const editingVendor = (arg === "vendors" && sub === "edit") ? (EMP_VENDORS.find(v => v.id === item) || null) : null;

  const tab = (arg === "events" && (sub === "new" || editing)) ? "new-event"
            : editingVendor ? "edit-vendor"
            : EMP_TABS.includes(arg) ? arg : "home";
  const navTab = tab === "new-event" ? "events" : tab === "edit-vendor" ? "vendors" : tab;   /* keep the parent tab highlighted */

  document.querySelectorAll(".emp-panel").forEach(p =>
    p.classList.toggle("is-active", p.dataset.empTab === tab));

  document.querySelectorAll("#employee-nav .nav-item").forEach(b => {
    if (b.dataset.empNav === navTab) b.setAttribute("aria-current", "page");
    else b.removeAttribute("aria-current");
  });

  if (tab !== "events") empNotice = "";
  if (tab !== "vendors") vendorNotice = "";
  if (tab === "home") buildEmployeeHome();
  if (tab === "events") renderEmpEvents();
  if (tab === "tickets") renderEmpTickets();
  if (tab === "vendors") renderEmpVendors();
  if (tab === "new-event") {
    if (editing) loadEventIntoForm(editing);
    else if (neEditingId !== null) resetNewEventForm();   /* it was an edit form: start a blank one */
    document.getElementById("ne-name").focus();
  }
  if (tab === "edit-vendor") {
    loadVendorIntoForm(editingVendor);
    document.getElementById("ev-name").focus();
  }
}

/* ===== Employee: New Event form ===== */
let empNotice = "";    /* message shown on the Events tab after an event is added */
let neUid = 0;         /* gives every date-and-time block its own element ids */
let neImages = [];     /* files chosen with "Upload Image" */

function neTimeHtml(uid, which, label, meridiem) {
  return `
    <div class="ne-time">
      <label class="ne-label" for="ne-${which}-${uid}">${label}</label>
      <div class="ne-time-group">
        <input class="ne-input" id="ne-${which}-${uid}" data-field="${which}" type="text"
               inputmode="numeric" placeholder="HH:MM" autocomplete="off">
        <select class="ne-select" data-field="${which}-meridiem" aria-label="${label}: AM or PM">
          <option value="AM"${meridiem === "AM" ? " selected" : ""}>AM</option>
          <option value="PM"${meridiem === "PM" ? " selected" : ""}>PM</option>
        </select>
      </div>
    </div>`;
}

function neShowingHtml(uid) {
  return `
    <div class="ne-showing">
      <div class="ne-showing-head">
        <h3 class="ne-showing-title">Date and Time</h3>
        <button class="ne-remove" type="button" data-ne-remove>Remove</button>
      </div>

      <label class="ne-label" for="ne-date-${uid}">Date</label>
      <input class="ne-input" id="ne-date-${uid}" data-field="date" type="text" inputmode="numeric"
             placeholder="MM/DD/YYYY" autocomplete="off" aria-describedby="ne-date-hint-${uid}">
      <p class="ne-hint" id="ne-date-hint-${uid}">Format: MM/DD/YYYY (for example, 07/15/2027)</p>

      <div class="ne-times">
        ${neTimeHtml(uid, "start", "Start Time", "AM")}
        ${neTimeHtml(uid, "end", "End Time", "PM")}
      </div>
      <p class="ne-hint">Time format: HH:MM (for example, 10:30)</p>

      <p class="ne-error" data-error role="alert" hidden></p>
    </div>`;
}

/* Numbers the blocks ("Date and Time 1", "Date and Time 2"...) and hides Remove when there is only one */
function refreshNeShowings() {
  const box = document.getElementById("ne-showings");
  const rows = [...box.querySelectorAll(".ne-showing")];
  rows.forEach((row, i) => {
    row.querySelector(".ne-showing-title").textContent = `Date and Time ${i + 1}`;
  });
  box.dataset.count = rows.length;
}

function addNeShowing(focus = true) {
  const box = document.getElementById("ne-showings");
  box.insertAdjacentHTML("beforeend", neShowingHtml(++neUid));
  refreshNeShowings();
  if (focus) box.lastElementChild.querySelector('[data-field="date"]').focus();
}

function renderNeImages() {
  document.getElementById("ne-image-list").innerHTML = neImages.map((f, i) => `
    <li class="ne-image-item">
      <span>${empEscape(f.name)}</span>
      <button class="ne-image-remove" type="button" data-ne-remove-image="${i}"
              aria-label="Remove ${empEscape(f.name)}">✕</button>
    </li>`).join("");
}

/* "07/15/2027" -> true when it is a real calendar date */
function parseNeDate(text) {
  const m = /^(\d{1,2})\/(\d{1,2})\/(\d{4})$/.exec(text.trim());
  if (!m) return null;
  const [, mo, d, y] = m.map(Number);
  const dt = new Date(y, mo - 1, d);
  return dt.getFullYear() === y && dt.getMonth() === mo - 1 && dt.getDate() === d ? dt : null;
}

/* "10:30" + "AM" -> minutes since midnight, or null if it is not a valid 12-hour time */
function parseNeTime(text, meridiem) {
  const m = /^(\d{1,2}):([0-5]\d)$/.exec(text.trim());
  if (!m) return null;
  const h = Number(m[1]);
  if (h < 1 || h > 12) return null;
  return ((h % 12) + (meridiem === "PM" ? 12 : 0)) * 60 + Number(m[2]);
}

function clearNeError(el) {
  const row = el.closest(".ne-showing");
  if (row) {
    row.querySelectorAll(".is-invalid").forEach(x => { x.classList.remove("is-invalid"); x.removeAttribute("aria-invalid"); });
    const err = row.querySelector("[data-error]");
    err.hidden = true;
    err.textContent = "";
    return;
  }
  const err = el.closest(".ne-group")?.querySelector(".ne-error");
  if (err) { err.hidden = true; err.textContent = ""; }
  el.classList.remove("is-invalid");
  el.removeAttribute("aria-invalid");
}

/* Checks the form. Returns the event data, or null (after showing messages) if something is missing or wrong. */
function validateNewEvent() {
  let firstBad = null;
  const fail = (inputs, message, errEl) => {
    inputs.forEach(i => { i.classList.add("is-invalid"); i.setAttribute("aria-invalid", "true"); });
    errEl.textContent = message;
    errEl.hidden = false;
    if (!firstBad) firstBad = inputs[0];
  };

  const nameEl = document.getElementById("ne-name");
  const name = nameEl.value.trim();
  if (!name) fail([nameEl], "Enter a name for the event.", document.getElementById("ne-name-error"));

  const showings = [];
  document.querySelectorAll("#ne-showings .ne-showing").forEach(row => {
    const f = field => row.querySelector(`[data-field="${field}"]`);
    const errEl = row.querySelector("[data-error]");
    const date = f("date"), start = f("start"), end = f("end");
    const startMin = parseNeTime(start.value, f("start-meridiem").value);
    const endMin = parseNeTime(end.value, f("end-meridiem").value);

    if (!date.value.trim()) fail([date], "Enter a date.", errEl);
    else if (!parseNeDate(date.value)) fail([date], "Enter the date as MM/DD/YYYY, for example 07/15/2027.", errEl);
    else if (!start.value.trim()) fail([start], "Enter a start time.", errEl);
    else if (startMin === null) fail([start], "Enter the start time as HH:MM, for example 10:30.", errEl);
    else if (!end.value.trim()) fail([end], "Enter an end time.", errEl);
    else if (endMin === null) fail([end], "Enter the end time as HH:MM, for example 11:30.", errEl);
    else if (endMin <= startMin) fail([end], "The end time must be after the start time.", errEl);
    else showings.push({
      date: date.value.trim(),
      start: `${start.value.trim()} ${f("start-meridiem").value}`,
      end: `${end.value.trim()} ${f("end-meridiem").value}`,
    });
  });

  /* Location is required. To make it optional, delete the next 2 lines. */
  const locationEl = document.getElementById("ne-location");
  const place = locationEl.value.trim();
  if (!place) fail([locationEl], "Enter a location for the event.", document.getElementById("ne-location-error"));

  const descEl = document.getElementById("ne-description");
  const description = descEl.value.trim();
  if (!description) fail([descEl], "Enter a description for the event.", document.getElementById("ne-description-error"));

  if (firstBad) { firstBad.focus(); return null; }
  return { name, description, location: place, showings, images: neImages.map(f => f.name) };
}

function resetNewEventForm() {
  setNeMode(null);
  document.getElementById("new-event-form").reset();
  document.getElementById("ne-showings").innerHTML = "";
  addNeShowing(false);
  neImages = [];
  renderNeImages();
  document.querySelectorAll("#new-event-form .is-invalid").forEach(x => { x.classList.remove("is-invalid"); x.removeAttribute("aria-invalid"); });
  document.querySelectorAll("#new-event-form .ne-error").forEach(p => { p.hidden = true; p.textContent = ""; });
}

function initNewEventForm() {
  const form = document.getElementById("new-event-form");
  resetNewEventForm();

  form.addEventListener("click", e => {
    if (e.target.closest("[data-ne-add-showing]")) { addNeShowing(); return; }

    const removeBtn = e.target.closest("[data-ne-remove]");
    if (removeBtn) { removeBtn.closest(".ne-showing").remove(); refreshNeShowings(); return; }

    if (e.target.closest("[data-ne-upload]")) { document.getElementById("ne-image-input").click(); return; }

    const removeImg = e.target.closest("[data-ne-remove-image]");
    if (removeImg) { neImages.splice(Number(removeImg.dataset.neRemoveImage), 1); renderNeImages(); return; }

    if (e.target.closest("[data-ne-cancel]")) { resetNewEventForm(); location.hash = "#/employee/events"; }
  });

  /* Typing in a field clears its error message */
  form.addEventListener("input", e => clearNeError(e.target));

  document.getElementById("ne-image-input").addEventListener("change", e => {
    [...e.target.files].forEach(f => {
      if (!neImages.some(x => x.name === f.name && x.size === f.size)) neImages.push({ name: f.name, size: f.size });
    });
    e.target.value = "";   /* so the same file can be picked again later */
    renderNeImages();
  });

  form.addEventListener("submit", e => {
    e.preventDefault();
    const result = validateNewEvent();
    if (!result) return;

    /* Kept in memory only: it is gone after a page reload */
    if (neEditingId !== null) {
      const ev = EMP_EVENTS.find(x => x.id === neEditingId);
      if (ev) Object.assign(ev, {
        title: result.name,
        description: result.description,
        location: result.location,
        showings: result.showings,
        images: result.images,
      });
      empNotice = `"${result.name}" was updated successfully.`;
    } else {
      EMP_EVENTS.unshift({
        id: `new-${Date.now()}`,
        title: result.name,
        description: result.description,
        location: result.location,
        showings: result.showings,
        images: result.images,
      });
      empNotice = `"${result.name}" was added successfully.`;
    }
    resetNewEventForm();
    location.hash = "#/employee/events";
  });
}

/* ===== Employee: edit an event, and the event popup ===== */
let neEditingId = null;   /* id of the event being edited, or null for a new event */
let empViewingId = null;  /* id of the event shown in the popup */

/* Switches the form between "New Event" and "Edit Event" */
function setNeMode(ev) {
  neEditingId = ev ? ev.id : null;
  document.querySelector("#page-employee .ne-page-title").textContent = ev ? "Edit Event" : "New Event";
  document.querySelector("#new-event-form .ne-confirm").textContent = ev ? "Save Changes" : "Confirm";
}

/* Puts a saved date and time into one block of the form, e.g. "10:00 AM" -> "10:00" and AM */
function fillNeShowing(row, s) {
  const setTime = (field, text) => {
    const m = /^(.*?)\s*(AM|PM)$/i.exec(text.trim());
    row.querySelector(`[data-field="${field}"]`).value = m ? m[1] : text;
    if (m) row.querySelector(`[data-field="${field}-meridiem"]`).value = m[2].toUpperCase();
  };
  row.querySelector('[data-field="date"]').value = s.date;
  setTime("start", s.start);
  setTime("end", s.end);
}

/* Fills the whole form with a saved event */
function loadEventIntoForm(ev) {
  resetNewEventForm();
  setNeMode(ev);

  document.getElementById("ne-name").value = ev.title;
  document.getElementById("ne-location").value = ev.location || "";
  document.getElementById("ne-description").value = ev.description;

  const box = document.getElementById("ne-showings");
  box.innerHTML = "";
  (ev.showings && ev.showings.length ? ev.showings : [null]).forEach(s => {
    addNeShowing(false);
    if (s) fillNeShowing(box.lastElementChild, s);
  });

  neImages = (ev.images || []).map(name => ({ name }));
  renderNeImages();
}

function openEmpEventModal(id) {
  const ev = EMP_EVENTS.find(e => e.id === id);
  if (!ev) return;
  empViewingId = id;

  const showings = (ev.showings || []).map(s =>
    `<li>${empEscape(s.date)}, ${empEscape(s.start)} – ${empEscape(s.end)}</li>`).join("");
  const images = (ev.images || []).map(n => `<li>${empEscape(n)}</li>`).join("");

  document.getElementById("emp-event-title").textContent = ev.title;
  document.getElementById("emp-event-body").innerHTML = `
    <h3 class="emp-modal-label">Dates and Times</h3>
    ${showings ? `<ul class="emp-modal-list">${showings}</ul>` : `<p class="emp-modal-text">No dates or times yet.</p>`}
    <h3 class="emp-modal-label">Location</h3>
    <p class="emp-modal-text">${ev.location ? empEscape(ev.location) : "No location yet."}</p>
    <h3 class="emp-modal-label">Description</h3>
    <p class="emp-modal-text">${empEscape(ev.description)}</p>
    <h3 class="emp-modal-label">Images</h3>
    ${images ? `<ul class="emp-modal-list">${images}</ul>` : `<p class="emp-modal-text">No images uploaded.</p>`}`;

  document.getElementById("emp-event-modal").classList.add("is-open");
  document.querySelector("#emp-event-modal .modal-close").focus();   /* nothing is changed by accident */
}

function closeEmpEventModal() {
  empViewingId = null;
  document.getElementById("emp-event-modal").classList.remove("is-open");
}

function initEmpEventPopup() {
  /* Click an event in the employee Events list */
  document.getElementById("emp-events-list").addEventListener("click", e => {
    const card = e.target.closest("[data-emp-event]");
    if (card) openEmpEventModal(card.dataset.empEvent);
  });

  /* X button and Escape close the popup without changing anything */
  document.querySelector("#emp-event-modal [data-emp-close]").addEventListener("click", closeEmpEventModal);
  document.addEventListener("keydown", e => { if (e.key === "Escape") closeEmpEventModal(); });

  /* Edit Event opens the edit page for the event in the popup */
  document.getElementById("emp-event-edit").addEventListener("click", () => {
    const id = empViewingId;
    closeEmpEventModal();
    if (id) location.hash = `#/employee/events/edit/${id}`;
  });
}

/* ===== Employee: Edit Vendor form ===== */
let evEditingId = null;   /* the vendor being edited */
let evMenu = [];          /* a working copy of its menu: only saved when Save Changes is pressed */
let evItemId = null;      /* the menu item open in the popup, or null when adding a new one */
let evUid = 0;

const EV_TRASH = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 6h18"/><path d="M8 6V4h8v2"/><path d="M6 6l1 14h10l1-14"/><path d="M10 11v5M14 11v5"/></svg>';

function clearEvErrors() {
  document.querySelectorAll("#edit-vendor-form .is-invalid").forEach(x => { x.classList.remove("is-invalid"); x.removeAttribute("aria-invalid"); });
  document.querySelectorAll("#edit-vendor-form .ne-error").forEach(p => { p.hidden = true; p.textContent = ""; });
}

function renderEvMenu() {
  document.getElementById("ev-menu-count").textContent = `${evMenu.length} ${evMenu.length === 1 ? "item" : "items"}`;
  document.getElementById("ev-menu-list").innerHTML = evMenu.length
    ? evMenu.map(m => `
      <li class="ev-item">
        <div class="ev-item-text"><strong>${empEscape(m.name)}</strong><span>${empEscape(m.price)}</span></div>
        <button class="ev-link" type="button" data-ev-edit-item="${m.id}" aria-label="Edit ${empEscape(m.name)}">${EMP_PENCIL}Edit</button>
        <button class="ev-trash" type="button" data-ev-delete-item="${m.id}" aria-label="Delete ${empEscape(m.name)}">${EV_TRASH}</button>
      </li>`).join("")
    : `<li class="empty-state">No menu items yet.</li>`;
}

/* Fills the form with a saved vendor */
function loadVendorIntoForm(v) {
  evEditingId = v.id;
  document.getElementById("ev-name").value = v.name;
  document.getElementById("ev-description").value = v.description;
  document.getElementById("ev-location").value = v.location;
  evMenu = (v.menu || []).map(m => ({ ...m }));
  clearEvErrors();
  renderEvMenu();
}

/* ----- the menu item popup ----- */
function openVendorItemModal(itemId) {
  evItemId = itemId;
  const item = itemId ? evMenu.find(m => m.id === itemId) : null;

  document.getElementById("ev-item-title").textContent = item ? "Edit Menu Item" : "Add Menu Item";
  document.getElementById("ev-item-name").value = item ? item.name : "";
  document.getElementById("ev-item-price").value = item ? item.price.replace(/^\$/, "") : "";
  clearEvItemError();

  document.getElementById("vendor-item-modal").classList.add("is-open");
  document.getElementById("ev-item-name").focus();
}

function closeVendorItemModal() {
  evItemId = null;
  document.getElementById("vendor-item-modal").classList.remove("is-open");
}

function clearEvItemError() {
  ["ev-item-name", "ev-item-price"].forEach(id => {
    const el = document.getElementById(id);
    el.classList.remove("is-invalid");
    el.removeAttribute("aria-invalid");
  });
  const err = document.getElementById("ev-item-error");
  err.hidden = true;
  err.textContent = "";
}

/* Checks the vendor form. Returns the values, or null (after showing messages) if something is missing. */
function validateVendorForm() {
  let firstBad = null;
  const read = (id, message) => {
    const el = document.getElementById(id);
    const value = el.value.trim();
    if (!value) {
      el.classList.add("is-invalid");
      el.setAttribute("aria-invalid", "true");
      const err = document.getElementById(`${id}-error`);
      err.textContent = message;
      err.hidden = false;
      if (!firstBad) firstBad = el;
    }
    return value;
  };

  const name = read("ev-name", "Enter a name for the vendor.");
  const description = read("ev-description", "Enter a description for the vendor.");
  const place = read("ev-location", "Enter a location for the stall.");

  if (firstBad) { firstBad.focus(); return null; }
  return { name, description, location: place };
}

function initEditVendorForm() {
  const form = document.getElementById("edit-vendor-form");

  /* Typing in a field clears its error message */
  form.addEventListener("input", e => {
    const el = e.target;
    el.classList.remove("is-invalid");
    el.removeAttribute("aria-invalid");
    const err = document.getElementById(`${el.id}-error`);
    if (err) { err.hidden = true; err.textContent = ""; }
  });

  /* Edit and delete buttons on the menu items */
  document.getElementById("ev-menu-list").addEventListener("click", e => {
    const editBtn = e.target.closest("[data-ev-edit-item]");
    if (editBtn) { openVendorItemModal(editBtn.dataset.evEditItem); return; }

    const delBtn = e.target.closest("[data-ev-delete-item]");
    if (delBtn) {
      evMenu = evMenu.filter(m => m.id !== delBtn.dataset.evDeleteItem);
      renderEvMenu();
      document.getElementById("ev-add-item").focus();   /* so keyboard focus is not lost */
    }
  });

  document.getElementById("ev-add-item").addEventListener("click", () => openVendorItemModal(null));

  /* Save Changes: nothing is kept until this is pressed (Cancel discards everything) */
  form.addEventListener("submit", e => {
    e.preventDefault();
    const result = validateVendorForm();
    if (!result) return;

    /* Kept in memory only: it is gone after a page reload */
    const v = EMP_VENDORS.find(x => x.id === evEditingId);
    if (v) Object.assign(v, { ...result, menu: evMenu.map(m => ({ ...m })) });
    vendorNotice = `"${result.name}" was updated successfully.`;
    location.hash = "#/employee/vendors";
  });

  /* ----- the menu item popup ----- */
  document.querySelectorAll("[data-ev-modal-close]").forEach(b => b.addEventListener("click", closeVendorItemModal));
  document.addEventListener("keydown", e => { if (e.key === "Escape") closeVendorItemModal(); });

  const itemForm = document.getElementById("ev-item-form");
  itemForm.addEventListener("input", clearEvItemError);
  itemForm.addEventListener("submit", e => {
    e.preventDefault();
    const nameEl = document.getElementById("ev-item-name");
    const priceEl = document.getElementById("ev-item-price");
    const name = nameEl.value.trim();
    const priceText = priceEl.value.trim();

    const fail = (el, message) => {
      el.classList.add("is-invalid");
      el.setAttribute("aria-invalid", "true");
      const err = document.getElementById("ev-item-error");
      err.textContent = message;
      err.hidden = false;
      el.focus();
    };

    if (!name) { fail(nameEl, "Enter a name for the menu item."); return; }
    if (!priceText) { fail(priceEl, "Enter a price."); return; }
    if (!/^\$?\d{1,4}(\.\d{1,2})?$/.test(priceText)) { fail(priceEl, "Enter the price as a number, for example 16.00."); return; }

    const price = `$${Number(priceText.replace("$", "")).toFixed(2)}`;
    if (evItemId) {
      const m = evMenu.find(x => x.id === evItemId);
      if (m) { m.name = name; m.price = price; }
    } else {
      evMenu.push({ id: `item-${Date.now()}-${++evUid}`, name, price });
    }
    closeVendorItemModal();
    renderEvMenu();
  });
}

/* ===== Vendor: stall home page, edit page and Add Item page ===== */
const STALL_KEY = "stampede-stall";
const STALL_CAMERA = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 8h3l2-3h6l2 3h3a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z"/><circle cx="12" cy="13" r="4"/></svg>';
const STALL_SLOT_NAMES = ["Logo", "Food highlight 1", "Food highlight 2", "Food highlight 3"];

/* photos[0] is the big photo, photos[1-3] are the small ones. Each is an emoji or null.
   menu is a list of { photo, name, price, tags } */
function newStall() { return { photos: [null, null, null, null], description: "", menu: [] }; }

function cleanMenuItem(m) {
  if (!m || typeof m.name !== "string" || typeof m.price !== "string") return null;
  return {
    photo: STALL_PHOTOS.some(c => c.emoji === m.photo) ? m.photo : null,
    name: m.name,
    price: m.price,
    tags: Array.isArray(m.tags) ? m.tags.filter(t => FOOD_FILTERS.includes(t)) : [],
  };
}

function loadStall() {
  try {
    const s = JSON.parse(localStorage.getItem(STALL_KEY));
    if (s && Array.isArray(s.photos) && typeof s.description === "string") {
      return {
        photos: [0, 1, 2, 3].map(i => STALL_PHOTOS.some(c => c.emoji === s.photos[i]) ? s.photos[i] : null),
        description: s.description,
        menu: (Array.isArray(s.menu) ? s.menu : []).map(cleanMenuItem).filter(Boolean),
      };
    }
  } catch {}
  return newStall();
}
function saveStall() {
  try { localStorage.setItem(STALL_KEY, JSON.stringify(stall)); } catch {}
}
function copyStall(s) {
  return { photos: [...s.photos], description: s.description, menu: s.menu.map(m => ({ ...m, tags: [...m.tags] })) };
}

let stall = loadStall();     /* the saved stall, shown on the vendor's home page */
let stallDraft = null;       /* the copy being changed on the edit pages until Save is pressed */
let stallEditing = false;    /* true while the vendor is on the Edit stall or Add Item pages */
let stallNotice = "";        /* "Your stall was saved." message on the home page */
let stallEditNotice = "";
let photoSlot = null;        /* 0-3 = a stall photo box, "item" = the Add Item photo */
let itemDraft = null;        /* the food item being typed on the Add Item page */
let itemEditingIndex = null;

function stallPhotoHtml(emoji, size) {
  return `<span class="stall-photo stall-photo--${size}${emoji ? " is-filled" : ""}" aria-hidden="true">${emoji || ""}</span>`;
}

function stallMenuHtml(menu, removable) {
  if (!menu.length) return `<li class="stall-menu-empty">No menu items yet.</li>`;
  return menu.map((m, i) => `
    <li class="stall-menu-item">
      <span class="stall-menu-emoji" aria-hidden="true">${m.photo || "🍽️"}</span>
      <span class="stall-menu-text">
        <strong>${empEscape(m.name)}</strong>
        <span class="stall-menu-meta">${empEscape(m.price)}${m.tags.length ? " • " + m.tags.map(empEscape).join(" • ") : ""}</span>
      </span>
      ${removable ? `
        <button class="stall-menu-edit" type="button" data-go="vendor/edit/item/${i}" data-stall-edit-item="${i}" aria-label="Edit ${empEscape(m.name)}">Edit</button>
        <button class="stall-menu-remove" type="button" data-stall-remove-item="${i}" aria-label="Remove ${empEscape(m.name)}">Remove</button>` : ""}
    </li>`).join("");
}

function renderStallHome() {
  document.getElementById("stall-welcome-name").textContent = employee.firstName;
  const note = document.getElementById("stall-notice");
  note.textContent = stallNotice;
  note.hidden = !stallNotice;

  document.getElementById("stall-home-photos").innerHTML = `
    ${stallPhotoHtml(stall.photos[0], "main")}
    <div class="stall-photo-row">${stall.photos.slice(1).map(p => stallPhotoHtml(p, "small")).join("")}</div>`;

  const desc = document.getElementById("stall-home-description");
  desc.textContent = stall.description || "No description yet.";
  desc.classList.toggle("stall-muted", !stall.description);

  document.getElementById("stall-home-menu").innerHTML = stallMenuHtml(stall.menu, false);
}

function renderStallEdit() {
  const notice = document.getElementById("stall-edit-notice");
  notice.textContent = stallEditNotice;
  notice.hidden = !stallEditNotice;

  const box = (i, size) => {
    const emoji = stallDraft.photos[i];
    return `
      <button class="stall-photo stall-photo--${size} stall-photo--edit${emoji ? " is-filled" : ""}" type="button"
              data-stall-photo="${i}" aria-label="${STALL_SLOT_NAMES[i]}: ${emoji ? "change photo" : "choose a photo"}">
        ${emoji || STALL_CAMERA}
      </button>`;
  };
  document.getElementById("stall-edit-photos").innerHTML = `
    <div class="stall-photo-slot">
      ${box(0, "main")}
      <span class="stall-photo-caption">Logo</span>
    </div>
    <div class="stall-photo-highlights">
      <div class="stall-photo-row">${box(1, "small")}${box(2, "small")}${box(3, "small")}</div>
      <h3 class="stall-photo-section-label">Featured Food Highlights</h3>
    </div>`;
  document.getElementById("stall-description").value = stallDraft.description;
  document.getElementById("stall-edit-menu").innerHTML = stallMenuHtml(stallDraft.menu, true);
}

/* ----- Add Item page ----- */
function renderItemPhoto() {
  const btn = document.getElementById("item-photo");
  const emoji = itemDraft.photo;
  btn.innerHTML = emoji || STALL_CAMERA;
  btn.classList.toggle("is-filled", Boolean(emoji));
  btn.setAttribute("aria-label", `Food photo: ${emoji ? "change photo" : "choose a photo"}`);
}

function renderItemTags() {
  document.getElementById("item-tag-list").innerHTML = itemDraft.tags.map(t => `
    <li><button class="chip" type="button" data-item-remove-tag="${t}" aria-label="Remove ${t} tag"><span aria-hidden="true">✕</span> ${t}</button></li>`).join("");
  document.getElementById("item-tag-options").innerHTML = FOOD_FILTERS.map(t => {
    const on = itemDraft.tags.includes(t);
    return `<li><button class="filter-option" type="button" data-item-tag="${t}" aria-pressed="${on}">
      <span class="check" aria-hidden="true">${on ? "✓" : ""}</span>${t}</button></li>`;
  }).join("");
}

function setTagMenu(open) {
  document.getElementById("item-tag-options").hidden = !open;
  document.getElementById("item-add-tag").setAttribute("aria-expanded", String(open));
}

function resetItemForm(editIndex = null) {
  const item = Number.isInteger(editIndex) ? stallDraft.menu[editIndex] : null;
  itemEditingIndex = item ? editIndex : null;
  itemDraft = item
    ? { photo: item.photo, name: item.name, price: item.price.replace(/^\$/, ""), tags: [...item.tags] }
    : { photo: null, name: "", price: "", tags: [] };
  document.getElementById("item-form").reset();
  document.getElementById("item-name").value = itemDraft.name;
  document.getElementById("item-price").value = itemDraft.price;
  document.getElementById("item-title").textContent = item ? "Editing Food" : "Adding New Food";
  document.getElementById("item-confirm").textContent = item ? "Save Changes" : "Confirm";
  document.querySelectorAll("#item-form .is-invalid").forEach(x => { x.classList.remove("is-invalid"); x.removeAttribute("aria-invalid"); });
  document.querySelectorAll("#item-form .ne-error").forEach(p => { p.hidden = true; p.textContent = ""; });
  setTagMenu(false);
  renderItemPhoto();
  renderItemTags();
}

/* Shows the vendor home (#/vendor), edit page (#/vendor/edit) or Add Item page (#/vendor/edit/item) */
function showStallTab(arg, sub, itemIndex) {
  closePhotoModal(false);
  const tab = arg === "edit" ? (sub === "item" ? "item" : "edit") : "home";
  const navTab = tab === "item" ? "edit" : tab;   /* Edit stall stays highlighted on the Add Item page */

  document.querySelectorAll("#page-vendor .stall-panel").forEach(p =>
    p.classList.toggle("is-active", p.dataset.stallTab === tab));
  document.querySelectorAll("#vendor-nav .nav-item").forEach(b => {
    if (b.dataset.stallNav === navTab) b.setAttribute("aria-current", "page");
    else b.removeAttribute("aria-current");
  });

  if (tab === "home") {
    stallEditing = false;
    stallDraft = null;            /* unsaved changes are dropped when you leave the edit pages */
    stallEditNotice = "";
    renderStallHome();
    return;
  }

  stallNotice = "";
  if (!stallEditing || !stallDraft) {   /* the Add Item page keeps the draft so the item is not lost */
    stallDraft = copyStall(stall);
    stallEditing = true;
  }
  if (tab === "edit") renderStallEdit();
  else {
    stallEditNotice = "";
    const index = itemIndex !== null && /^\d+$/.test(itemIndex) ? Number(itemIndex) : null;
    resetItemForm(index);
  }
}

function openPhotoModal(slot) {
  photoSlot = slot;
  const isItem = slot === "item";
  const current = isItem ? itemDraft.photo : stallDraft.photos[slot];
  document.getElementById("photo-modal-title").textContent =
    isItem ? "Choose a photo (food item)" : `Choose a photo (${STALL_SLOT_NAMES[slot].toLowerCase()})`;
  document.getElementById("photo-choices").innerHTML = STALL_PHOTOS.map(c => `
    <button class="photo-choice${c.emoji === current ? " is-selected" : ""}" type="button"
            data-photo-choice="${c.emoji}" aria-label="${c.name}">${c.emoji}</button>`).join("");
  document.getElementById("photo-remove").hidden = !current;
  document.getElementById("photo-modal").classList.add("is-open");
  document.querySelector("#photo-modal .modal-close").focus();   /* nothing changes by accident */
}

function photoButtonFor(slot) {
  return slot === "item" ? document.getElementById("item-photo") : document.querySelector(`[data-stall-photo="${slot}"]`);
}

/* Closes the popup without changing anything */
function closePhotoModal(restoreFocus = true) {
  const modal = document.getElementById("photo-modal");
  const wasOpen = modal.classList.contains("is-open");
  const slot = photoSlot;
  modal.classList.remove("is-open");
  photoSlot = null;
  if (wasOpen && restoreFocus && slot !== null) photoButtonFor(slot)?.focus();
}

/* Puts the chosen emoji (or null to remove) in the draft, then closes the popup */
function applyPhotoChoice(emoji) {
  const slot = photoSlot;
  if (slot === null) return;
  closePhotoModal(false);
  if (slot === "item") itemDraft.photo = emoji;
  else stallDraft.photos[slot] = emoji;
  if (slot === "item") renderItemPhoto();
  else renderStallEdit();
  photoButtonFor(slot)?.focus();
}

/* Checks the Add Item form and adds or updates an item in the draft menu */
function submitItemForm() {
  let firstBad = null;
  const fail = (input, message) => {
    input.classList.add("is-invalid");
    input.setAttribute("aria-invalid", "true");
    const err = document.getElementById(`${input.id}-error`);
    err.textContent = message;
    err.hidden = false;
    if (!firstBad) firstBad = input;
  };

  const nameEl = document.getElementById("item-name");
  const priceEl = document.getElementById("item-price");

  const name = nameEl.value.trim().replace(/\s+/g, " ");
  if (!name) fail(nameEl, "Enter a name for the food item.");
  else if (stallDraft.menu.some((m, index) => index !== itemEditingIndex && m.name.toLowerCase() === name.toLowerCase())) fail(nameEl, `"${name}" is already on your menu. Use a different name.`);

  /* Accepts 12, $12, 12.5 or 12.50 */
  const priceText = priceEl.value.trim();
  const m = /^\$?\s*(\d{1,4})(?:\.(\d{1,2}))?$/.exec(priceText);
  const price = m ? Number(`${m[1]}.${m[2] || "0"}`) : null;
  if (!priceText) fail(priceEl, "Enter a price in Canadian dollars.");
  else if (!m) fail(priceEl, "Enter the price as a positive number, for example 12 or 12.50.");
  else if (price === 0) fail(priceEl, "The price must be more than $0.");

  if (firstBad) { firstBad.focus(); return; }

  const updatedItem = { photo: itemDraft.photo, name, price: `$${price.toFixed(2)}`, tags: [...itemDraft.tags] };
  if (itemEditingIndex === null) {
    stallDraft.menu.push(updatedItem);
    stallEditNotice = `"${name}" was added. Save your stall to keep the change.`;
  } else {
    stallDraft.menu[itemEditingIndex] = updatedItem;
    stallEditNotice = `"${name}" was updated. Save your stall to keep the change.`;
  }
  itemEditingIndex = null;
  location.hash = "#/vendor/edit";
}

function initStall() {
  document.getElementById("page-vendor").addEventListener("click", e => {
    const photoBtn = e.target.closest("[data-stall-photo]");
    if (photoBtn) { openPhotoModal(Number(photoBtn.dataset.stallPhoto)); return; }

    const editItem = e.target.closest("[data-stall-edit-item]");
    if (editItem) { location.hash = `#/vendor/edit/item/${editItem.dataset.stallEditItem}`; return; }

    const removeItem = e.target.closest("[data-stall-remove-item]");
    if (removeItem) {
      stallDraft.menu.splice(Number(removeItem.dataset.stallRemoveItem), 1);
      renderStallEdit();
      return;
    }

    /* Add Item page */
    if (e.target.closest("[data-item-photo]")) { openPhotoModal("item"); return; }
    if (e.target.closest("#item-add-tag")) { setTagMenu(document.getElementById("item-tag-options").hidden); return; }

    const tagBtn = e.target.closest("[data-item-tag]");
    if (tagBtn) {
      const t = tagBtn.dataset.itemTag;
      itemDraft.tags = itemDraft.tags.includes(t) ? itemDraft.tags.filter(x => x !== t) : [...itemDraft.tags, t];
      renderItemTags();
      setTagMenu(false);
      document.getElementById("item-add-tag").focus();
      return;
    }
    const removeTag = e.target.closest("[data-item-remove-tag]");
    if (removeTag) {
      itemDraft.tags = itemDraft.tags.filter(x => x !== removeTag.dataset.itemRemoveTag);
      renderItemTags();
      return;
    }
    if (e.target.closest("#item-cancel")) { location.hash = "#/vendor/edit"; }   /* nothing is added */
  });

  document.getElementById("stall-description").addEventListener("input", e => {
    stallDraft.description = e.target.value;
  });

  /* Typing in an Add Item field clears its error message */
  const itemForm = document.getElementById("item-form");
  itemForm.addEventListener("input", e => {
    const el = e.target;
    el.classList.remove("is-invalid");
    el.removeAttribute("aria-invalid");
    const err = document.getElementById(`${el.id}-error`);
    if (err) { err.hidden = true; err.textContent = ""; }
  });
  itemForm.addEventListener("submit", e => { e.preventDefault(); submitItemForm(); });

  document.getElementById("photo-modal").addEventListener("click", e => {
    if (e.target.closest("[data-photo-close]")) { closePhotoModal(); return; }
    if (e.target.closest("#photo-remove")) { applyPhotoChoice(null); return; }
    const choice = e.target.closest("[data-photo-choice]");
    if (choice) applyPhotoChoice(choice.dataset.photoChoice);
  });

  /* Escape closes the popup without changing anything */
  document.addEventListener("keydown", e => { if (e.key === "Escape") closePhotoModal(); });

  document.getElementById("stall-save").addEventListener("click", () => {
    stall = copyStall(stallDraft);
    stall.description = stall.description.trim();
    saveStall();
    stallNotice = "Your stall was saved.";
    location.hash = "#/vendor";
  });

  /* Settings > Logout (works for staff and vendors) */
  document.querySelector('[data-setting="logout"]').addEventListener("click", logout);
}

/* Logs the current employee or vendor out and returns to the visitor home page */
function logout() {
  employee = null;
  stallDraft = null;
  stallEditing = false;
  stallNotice = "";
  empNotice = "";
  closePhotoModal(false);
  resetNewEventForm();   /* so the next person doesn't see half-typed event data */
  location.hash = "#/home";
}

function isFoodVendor(item) {
  return Boolean(item.photos || item.vendorManaged);
}

function getManagedVendorLogo(vendorId) {
  return FOOD_ITEMS.some(item => item.id === vendorId && item.vendorManaged)
    ? loadStall().photos[0]
    : null;
}

function foodItemThumbnail(item) {
  return item.vendorManaged ? getManagedVendorLogo(item.id) || item.emoji : item.emoji;
}

function buildFood() {
  document.getElementById("category-grid").innerHTML = FOOD_CATEGORIES.map(c => `
    <button class="category-card" type="button" data-go="food/category/${c.id}">
      <span class="emoji" aria-hidden="true">${c.emoji}</span>${c.name}
    </button>`).join("");
  renderFoodPage(null);
}

function renderFoodPage(category) {
  const categoriesView = document.getElementById("food-categories-view");
  const categoryView = document.getElementById("food-category-view");
  categoriesView.hidden = Boolean(category);
  categoryView.hidden = !category;

  if (category) {
    document.getElementById("food-category-title").textContent = `${category.emoji} ${category.name}`;
    const items = FOOD_ITEMS.filter(item => item.category === category.id && matchesFood(item, false));
    document.getElementById("food-category-list").innerHTML = items.length
      ? items.map(item => {
        const tag = isFoodVendor(item) ? "button" : "article";
        const action = isFoodVendor(item) ? `type="button" data-go="food/search/${item.id}"` : "";
        return `
        <li>
          <${tag} class="event-card" ${action}>
            <span class="event-thumb" aria-hidden="true">${foodItemThumbnail(item)}</span>
            <span class="event-text"><strong>${item.name}</strong><span>${item.tags.join(" • ")}</span></span>
          </${tag}>
        </li>`;
      }).join("")
      : `<li class="empty-state">No places match these filters.</li>`;
  }

  renderFoodFilters("food-filter-dropdown", "food-filter-chips");
}

let eventQuery = "";
let kidsOnly = false;

function buildEventList(target, day, hour = null) {
  const events = SCHEDULE_EVENTS.filter(ev => ev.day === day &&
    (hour === null || (ev.start < hour + 1 && hour < ev.end)) &&
    (!kidsOnly || ev.kidFriendly) &&
    `${ev.name} ${ev.category} ${ev.location}`.toLowerCase().includes(eventQuery.toLowerCase()));
  document.getElementById(target).innerHTML = events.map(e => `
    <li>
      <button class="event-card" type="button" data-go="schedule/${day}/add/${e.id}${hour === null ? "" : `?hour=${hour}`}">
        <span class="event-thumb" aria-hidden="true">${e.emoji}</span>
        <span class="event-text"><strong>${e.name}</strong><span>${formatHour(e.start)}–${formatHour(e.end)}${schedule.includes(e.id) ? " • ✓ Scheduled" : ""}<br>${e.category} • ${e.location}</span><span>View details →</span></span>
      </button>
    </li>`).join("") || '<li class="empty-state">No events match. Try another time or clear your filters.</li>';
}

/* Home page highlights are sourced from event listings attached to map venues. */
function buildLiveEvents() {
  const featuredIds = ["stampede-rodeo", "coke-afternoon", "dog-bowl", "concert"];
  const liveEvents = featuredIds.map(id => {
    for (const place of MAP_DATA.places) {
      const event = (place.events || []).find(item => item.id === id);
      if (event) return { ...event, place };
    }
    return null;
  }).filter(Boolean);

  document.getElementById("live-events").innerHTML = liveEvents.map(({ id, title, time, category, place }) => `
    <a class="live-event-card" href="#/map/place/${encodeURIComponent(place.id)}?event=${encodeURIComponent(id)}&amp;popup=event" aria-label="${title}, ${place.title}, ${time}">
      ${place.image ? `<img class="live-event-image" src="${place.image}" alt="" loading="lazy">` : `<span class="live-event-image live-event-image--fallback" aria-hidden="true">🎪</span>`}
      <span class="live-event-content">
        <span class="live-event-status"><span class="live-dot" aria-hidden="true"></span>On the map</span>
        <strong>${title}</strong>
        <span>${place.title}</span>
        <span class="live-event-meta">${time} · ${category}</span>
      </span>
    </a>`).join("");
}

function buildEvents() { buildEventList("event-list", 15); }
function buildAddEventList(day = 15, hour = null) {
  document.getElementById("add-event-date").textContent = `July ${day}${hour === null ? "" : ` • ${formatHour(hour)}–${formatHour(hour + 1)}`}`;
  document.getElementById("show-all-times").hidden = hour === null;
  document.getElementById("show-all-times").dataset.go = `schedule/${day}/add`;
  buildEventList("add-event-list", day, hour);
}

function buildEventDetail(ev) {
  const tile = `<span class="detail-img">${ev.emoji}</span>`;
  document.getElementById("event-detail").innerHTML = `
    <div class="detail-body">
      <div class="detail-images" aria-hidden="true">${tile}${tile}${tile}</div>
      <p class="detail-field"><span class="detail-label">Date and time:</span> ${ev.dateTime}</p>
      <p class="detail-field"><span class="detail-label">Location:</span> ${ev.location}</p>
      <p class="detail-field"><span class="detail-label">Entry Fee:</span> ${ev.fee}</p>
      ${ev.openingHours ? `<p class="detail-field">${ev.openingHours}</p>` : ""}
    </div>
    <div class="detail-actions">
      <button class="detail-btn" type="button" data-action="directions">Get Directions</button>
      <button class="detail-btn" type="button" data-action="add-to-schedule">${schedule.includes(ev.id) ? "View in Schedule" : "Add to Schedule"}</button>
    </div>`;
}

/* ===== Schedule: the list of added event ids, saved in localStorage ===== */
const SCHEDULE_KEY = "stampede-schedule";

const MAP_EVENT_COLOURS = {
  rodeo: "#f5d08a",
  stage: "#c9f08a",
  attraction: "#8db8ee",
  entertainment: "#eca39a",
  food: "#f08fd6",
  "new-food": "#f08fd6",
  venue: "#d6f58a",
  shopping: "#8db8ee",
  lottery: "#f5d08a",
  transit: "#d6f58a",
};
const MAP_EVENT_EMOJIS = {
  rodeo: "🤠",
  stage: "🎤",
  attraction: "🎡",
  entertainment: "🎪",
  food: "🍔",
  "new-food": "🍟",
  venue: "🏟️",
  shopping: "🛍️",
  lottery: "🎟️",
  transit: "🚆",
};

function parseMapTimeToken(str) {
  const m = str.match(/(\d{1,2})(?::(\d{2}))?\s*(AM|PM)/i);
  if (!m) return null;
  let h = Number(m[1]) % 12;
  if (m[3].toUpperCase() === "PM") h += 12;
  const mins = m[2] ? Number(m[2]) : 0;
  return h + mins / 60;
}

function parseMapEventSlot(timeStr) {
  const minH = START_HOUR;
  const maxH = START_HOUR + CALENDAR.hours.length;
  const rangeMatch = String(timeStr || "").match(/(\d{1,2}(?::\d{2})?\s*(?:AM|PM))\s*[–-]\s*(\d{1,2}(?::\d{2})?\s*(?:AM|PM))/i);
  if (rangeMatch) {
    const rawStart = parseMapTimeToken(rangeMatch[1]);
    let rawEnd = parseMapTimeToken(rangeMatch[2]);
    if (rawStart !== null && rawEnd !== null) {
      if (rawEnd <= rawStart) rawEnd += 24;
      if (rawEnd - rawStart > 4) {
        const s = Math.max(minH, Math.min(maxH - 1, rawStart));
        return { start: s, end: s + 1 };
      }
      if (rawStart >= maxH) {
        return { start: maxH - 1, end: maxH };
      }
      const s = Math.max(minH, Math.min(maxH - 1, rawStart));
      const e = Math.max(s + 0.5, Math.min(maxH, rawEnd));
      return { start: s, end: e };
    }
  }
  const tokens = [...String(timeStr || "").matchAll(/\d{1,2}(?::\d{2})?\s*(?:AM|PM)/gi)]
    .map(m => parseMapTimeToken(m[0]))
    .filter(v => v !== null);
  if (tokens.length > 0) {
    const firstInDay = tokens.find(t => t >= minH && t < maxH);
    const chosen = firstInDay !== undefined ? firstInDay : (tokens[0] >= maxH ? maxH - 1 : minH);
    return { start: chosen, end: Math.min(maxH, chosen + 1) };
  }
  return { start: minH, end: minH + 1 };
}

const MAP_DEMO_DATES = [
  { day: 10, label: "Fri, July 10" },
  { day: 11, label: "Sat, July 11" },
  { day: 12, label: "Sun, July 12" },
  { day: 13, label: "Mon, July 13" },
  { day: 14, label: "Tue, July 14" },
];
const MAP_DEMO_DATE_PAIRS = [
  [0, 1], [0, 2], [1, 2], [0, 3], [1, 4], [2, 3], [2, 4],
];
const TWO_DATE_PIN_KINDS = new Set([
  "venue", "stage", "rodeo", "attraction", "entertainment", "shopping", "lottery",
]);

function placeHash(id) {
  let h = 0;
  for (let i = 0; i < id.length; i++) h = (h * 31 + id.charCodeAt(i)) >>> 0;
  return h;
}

function cleanMapEventTime(timeStr) {
  return String(timeStr || "").replace(/^July\s+\d+,\s*/i, "");
}

function getPlaceEventGroups(place) {
  const events = place.events || [];
  if (!events.length) return [];
  const pair = MAP_DEMO_DATE_PAIRS[placeHash(place.id) % MAP_DEMO_DATE_PAIRS.length];
  const d1 = MAP_DEMO_DATES[pair[0]];
  const d2 = MAP_DEMO_DATES[pair[1]];
  if (events.length >= 2) {
    const split = Math.ceil(events.length / 2);
    return [
      { ...d1, events: events.slice(0, split) },
      { ...d2, events: events.slice(split) },
    ];
  }
  const showTwoDates = TWO_DATE_PIN_KINDS.has(place.pinKind) || Boolean(place.details && place.details.vendorId);
  return showTwoDates
    ? [{ ...d1, events: [events[0]] }, { ...d2, events: [events[0]] }]
    : [{ ...d1, events: [events[0]] }];
}

function mapScheduleEventId(place, ev, day) {
  if (ev.scheduleEventId) return day === 15 ? ev.scheduleEventId : `${ev.scheduleEventId}-${day}`;
  return `map-${place.id}-${ev.id}-${day}`;
}

function buildMapScheduleEvents() {
  const list = [];
  if (typeof MAP_DATA === "undefined" || !Array.isArray(MAP_DATA.places)) return list;
  for (const place of MAP_DATA.places) {
    for (const group of getPlaceEventGroups(place)) {
      for (const ev of group.events) {
        if (ev.scheduleEventId) continue;
        const cleanTime = cleanMapEventTime(ev.time);
        const slot = parseMapEventSlot(cleanTime);
        list.push({
          id: mapScheduleEventId(place, ev, group.day),
          name: ev.title,
          category: ev.category || "Map Event",
          emoji: MAP_EVENT_EMOJIS[place.pinKind] || "🎪",
          day: group.day,
          start: slot.start,
          end: slot.end,
          colour: MAP_EVENT_COLOURS[place.pinKind] || "#8db8ee",
          dateTime: `July ${group.day}, ${cleanTime}`,
          location: place.title,
          mapPlaceId: place.id,
          fee: ev.fee || "Free with Park Admission",
        });
      }
    }
  }
  return list;
}

const MAP_SCHEDULE_EVENTS = buildMapScheduleEvents();

function loadSchedule() {
  try {
    const saved = JSON.parse(localStorage.getItem(SCHEDULE_KEY));
    return Array.isArray(saved)
      ? [...new Set(saved)].filter(id => SCHEDULE_EVENTS.some(e => e.id === id) || MAP_SCHEDULE_EVENTS.some(e => e.id === id))
      : [...DEFAULT_SCHEDULE];
  } catch {
    return [...DEFAULT_SCHEDULE];
  }
}
function saveSchedule() {
  try { localStorage.setItem(SCHEDULE_KEY, JSON.stringify(schedule)); } catch {}
}

let schedule = loadSchedule();

const eventById = id => SCHEDULE_EVENTS.find(e => e.id === id) || MAP_SCHEDULE_EVENTS.find(e => e.id === id);
const overlaps  = (a, b) => a.start < b.end && b.start < a.end;
const scheduledOn = day => schedule.map(eventById).filter(ev => ev && ev.day === day);

/* Add an event. If its time overlaps something already added, ask first. */
function addToSchedule(ev) {
  if (schedule.includes(ev.id)) {            /* already added: just show the calendar */
    location.hash = `#/schedule/${ev.day}`;
    return;
  }
  const conflicts = scheduledOn(ev.day).filter(other => overlaps(ev, other));
  if (conflicts.length === 0) commitAdd(ev, []);
  else openConflictModal(ev, conflicts);
}

function commitAdd(ev, toRemove) {
  const stayOnMap = currentPage() === "map";
  schedule = schedule.filter(id => !toRemove.some(o => o.id === id));
  schedule.push(ev.id);
  saveSchedule();
  if (stayOnMap) {
    const place = placeById(mapState.selectedPinId);
    if (place) renderPinModal(place, false);
    return;
  }
  location.hash = `#/schedule/${ev.day}`;
}

/* ===== Popups ===== */
let pending = null;   /* { ev, conflicts } while the conflict popup is open */
let viewing = null;   /* the event shown in the event popup */

function openConflictModal(ev, conflicts) {
  pending = { ev, conflicts };
  document.getElementById("conflict-text").textContent =
    `${ev.name} (${formatHour(ev.start)}–${formatHour(ev.end)}) overlaps ${conflicts.map(c => `${c.name} (${formatHour(c.start)}–${formatHour(c.end)})`).join(" and ")}. Replace the overlapping events, keep all of them, or close to cancel.`;
  document.getElementById("conflict-modal").classList.add("is-open");
  document.getElementById("conflict-keep").focus();   /* the safe choice is focused first */
}

function openEventModal(ev) {
  viewing = ev;
  document.getElementById("event-modal-title").textContent = ev.name;
  document.getElementById("event-modal-body").innerHTML = `
    <p class="modal-detail"><span class="detail-label">Date and time:</span> ${ev.dateTime}</p>
    <p class="modal-detail"><span class="detail-label">Location:</span> ${ev.location}</p>
    <p class="modal-detail"><span class="detail-label">Entry Fee:</span> ${ev.fee}</p>`;
  document.getElementById("event-modal").classList.add("is-open");
  document.querySelector("#event-modal .modal-close").focus();   /* nothing is deleted by accident */
}

/* Closes whichever popup is open, without changing the schedule */
function closeModals() {
  pending = null;
  viewing = null;
  document.getElementById("conflict-modal").classList.remove("is-open");
  document.getElementById("event-modal").classList.remove("is-open");
  document.getElementById("forgot-password-modal").classList.remove("is-open");
}

function deleteEvent(ev) {
  schedule = schedule.filter(id => id !== ev.id);
  saveSchedule();
  renderRoute();   /* closes the popup and redraws the calendar */
}

/* Assign a stable column to every overlapping appointment. */
function eventLanes(day) {
  const lanes = new Map();
  const counts = new Map();
  const sorted = scheduledOn(day).sort((a, b) => a.start - b.start || a.end - b.end || a.id.localeCompare(b.id));
  let group = [], groupEnd = -Infinity;
  const assign = () => {
    const ends = [];
    group.forEach(ev => {
      let lane = ends.findIndex(end => end <= ev.start);
      if (lane === -1) lane = ends.length;
      ends[lane] = ev.end;
      lanes.set(ev.id, lane);
    });
    group.forEach(ev => counts.set(ev.id, ends.length));
  };
  sorted.forEach(ev => {
    if (ev.start >= groupEnd) { assign(); group = []; }
    group.push(ev);
    groupEnd = Math.max(...group.map(event => event.end));
  });
  assign();
  return { lanes, counts };
}

/* Stable lanes and fractional heights keep overlapping/half-hour showings separate. */
function eventBlocks(events, showNames, hour, layout) {
  return `<div class="slot-events">${events.map(ev => {
    const top = Math.max(0, ev.start - hour) * 100;
    const height = (Math.min(hour + 1, ev.end) - Math.max(hour, ev.start)) * 100;
    const count = layout.counts.get(ev.id);
    return `<button class="slot-event${showNames ? "" : " is-compact"}" type="button" data-event-id="${ev.id}" ` +
      `aria-label="${ev.name}, ${ev.dateTime}" title="${ev.name}, ${ev.dateTime}" ` +
      `style="background:${ev.colour};left:${layout.lanes.get(ev.id) * 100 / count}%;width:${100 / count}%;top:${top}%;height:${height}%">` +
      (showNames
        ? `<span class="slot-event-title">${ev.name}</span>`
        : `<span class="slot-event-symbol" aria-hidden="true">${(ev.emoji || "•").replace(/[\uFE0E\uFE0F]/g, "")}\uFE0E</span>`) + `</button>`;
  }).join("")}</div>`;
}

let schedulePage = 0;

function scheduleDays(page) {
  return CALENDAR.days.slice(page * 5, page * 5 + 5).map(d => ({ ...d, available: true }));
}

function buildCalendar(selectedDay = null) {
  const { days, hours } = CALENDAR;
  if (selectedDay !== null) schedulePage = Math.floor(days.findIndex(d => d.date === selectedDay) / 5);
  const period = scheduleDays(schedulePage);
  const shownDays = selectedDay === null ? period : days.filter(d => d.date === selectedDay).map(d => ({ ...d, available: true }));
  const layouts = new Map(shownDays.filter(d => d.available).map(d => [d.date, eventLanes(d.date)]));
  document.getElementById("schedule-heading").textContent = selectedDay === null ? `Schedule: July ${period[0].date}–${period[period.length - 1].date}` : `Schedule: ${shownDays[0].name}, July ${selectedDay}`;
  document.getElementById("week-controls").hidden = selectedDay !== null;
  document.querySelector('[data-schedule-step="-1"]').disabled = schedulePage === 0;
  document.querySelector('[data-schedule-step="1"]').disabled = schedulePage === 1;

  const head = `<thead><tr><th class="corner" scope="col">C<br>S</th>${
    shownDays.map(d => {
      const selected = d.date === selectedDay;
      return `<th scope="col"${selected ? ' class="is-selected"' : ""}>` +
        `<button class="day-btn" type="button" data-day="${d.date}"${!d.available ? ' disabled title="No prototype events on this date"' : ""}${selected ? ' aria-current="date"' : ""}>` +
        `${d.name}<small>${d.date}</small></button></th>`;
    }).join("")}</tr></thead>`;

  const body = hours.map((h, hi) => `<tr><th class="hour" scope="row">${h}</th>${shownDays.map(d => {
    const hour = START_HOUR + hi;
    if (!d.available) return '<td class="slot"></td>';
    const here = scheduledOn(d.date).filter(ev => ev.start < hour + 1 && hour < ev.end);
    return `<td class="slot">` +
      `<button class="slot-add${here.length ? " has-events" : ""}" type="button" data-go="schedule/${d.date}/add?hour=${hour}" aria-label="Add event on July ${d.date} at ${formatHour(hour)}">+</button>` +
      eventBlocks(here, selectedDay !== null, hour, layouts.get(d.date)) + `</td>`;
  }).join("")}</tr>`).join("");

  document.getElementById("calendar").innerHTML = head + `<tbody>${body}</tbody>`;
}

/* ===== Interactive Calgary Stampede Park Map (modeled on calgarystampede.com/map) ===== */
const MAP_SAVED_EVENTS_KEY = "stampede-saved-map-events";
const STAGE_H = 1000;
const STAGE_W = STAGE_H * MAP_DATA.bounds.aspectRatio;

/* Major Stampede landmarks, stations, and entry gates kept visible during active navigation */
const MAJOR_NAV_ICON_IDS = new Set([
  "gmc-stadium",
  "bmo-centre",
  "scotiabank-saddledome",
  "the-big-four-roadhouse",
  "nashville-north",
  "coca-cola-stage",
  "nutrien-western-event-centre",
  "agriculture-building-in-the-agriculture-zone-presented-by-brandt",
  "elbow-river-camp-presented-by-enbridge",
  "dog-bowl-arena-in-community-park-south",
  "sam-centre",
  "cowboys-casino",
  "midway-rides-games",
  "victoria-park-station",
  "erlton-station",
  "victoria-park-entry",
  "stampede-trail-entry",
  "macdonald-ave-entry",
  "erlton-entry",
]);

const PIN_ICONS = {
  venue:           '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M3 21h18M5 21V9l7-5 7 5v12M9 21v-6h6v6"/></svg>',
  stage:           '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>',
  rodeo:           '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>',
  attraction:      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 3v18M3 12h18M5.6 5.6l12.8 12.8M18.4 5.6L5.6 18.4"/></svg>',
  entertainment:   '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z"/><path d="M13 5v2M13 17v2M13 11v2"/></svg>',
  food:            '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2M7 2v20M21 15V2v0a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"/></svg>',
  "new-food":      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l1.9 4.5L18.5 9l-4.6 1.5L12 15l-1.9-4.5L5.5 9l4.6-1.5L12 3z"/><path d="M5 19l1-2.5L8.5 15.5 6 14.5 5 12l-1 2.5-2.5 1 2.5 1L5 19z"/></svg>',
  shopping:        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>',
  lottery:         '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M9 12l2 2 4-4"/></svg>',
  transit:         '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="3" width="16" height="14" rx="3"/><path d="M4 11h16M12 3v8M8 19l-2 3M16 19l2 3"/><circle cx="8" cy="14" r="1"/><circle cx="16" cy="14" r="1"/></svg>',
  gate:            '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M4 21V5a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v16"/><path d="M9 21v-8h6v8"/></svg>',
  parking:         '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M8 19V5h5a4 4 0 0 1 0 8H8"/></svg>',
  washroom:        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="5" r="2"/><path d="M7 10h4v5l-1 6h-2l-1-6v-5z"/><circle cx="16" cy="5" r="2"/><path d="M14 10h4l1 6h-2v5h-2v-5h-2l1-6z"/></svg>',
  "first-aid":     '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',
  atm:             '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>',
  "guest-services":'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 16v-4M12 8h.01"/></svg>',
  "rest-area":     '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M4 13h16v3H4zM6 16v4M18 16v4M7 13V9h10v4"/></svg>',
  lockers:         '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>',
  "mothers-room":  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>',
  "lost-kids":     '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="7" r="3.5"/><path d="M6 21v-3a6 6 0 0 1 12 0v3"/></svg>',
  "lost-found":    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/></svg>',
  security:        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>',
  smoking:         '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M3 16h13v3H3zM18 16h3v3h-3zM18 12c0-2-2-2-2-4M21 12c0-2.5-2-2.5-2-5"/></svg>',
};

function loadSavedMapEvents() {
  try {
    const saved = JSON.parse(localStorage.getItem(MAP_SAVED_EVENTS_KEY));
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

const mapState = {
  initialized: false,
  tx: 0,
  ty: 0,
  scale: 1,
  minScale: 0.72,
  maxScale: 4.2,
  iconsVisible: true,
  filtersOpen: false,
  activeSection: "",
  checkedBoxes: [{ collection: "Amenities", category: "Venue" }],
  selectedPinId: null,
  detailsExpanded: false,
  routeTargetId: null,
  navActive: false,
  savedMapEvents: loadSavedMapEvents(),
  pointers: new Map(),
  dragStart: null,
  pinchStart: null,
  suppressNextClick: false,
};

function saveMapEvents() {
  try { localStorage.setItem(MAP_SAVED_EVENTS_KEY, JSON.stringify(mapState.savedMapEvents)); } catch {}
}

function mapViewportSize() {
  const el = document.getElementById("map-view");
  const rect = el ? el.getBoundingClientRect() : null;
  return {
    w: rect && rect.width > 0 ? rect.width : 386,
    h: rect && rect.height > 0 ? rect.height : 732,
  };
}

function updateScaleBounds() {
  const { w, h } = mapViewportSize();
  mapState.minScale = Math.max(w / STAGE_W, h / STAGE_H);
  mapState.maxScale = mapState.minScale * 5.2;
}

function clampMapTransform(tx, ty, scale) {
  const { w, h } = mapViewportSize();
  const s = Math.max(mapState.minScale, Math.min(mapState.maxScale, scale));
  const minTx = Math.min(0, w - STAGE_W * s);
  const minTy = Math.min(0, h - STAGE_H * s);
  return {
    scale: s,
    tx: Math.max(minTx, Math.min(0, tx)),
    ty: Math.max(minTy, Math.min(0, ty)),
  };
}

function applyMapTransform(animate = false) {
  const stage = document.getElementById("map-stage");
  if (!stage) return;
  const clamped = clampMapTransform(mapState.tx, mapState.ty, mapState.scale);
  mapState.tx = clamped.tx;
  mapState.ty = clamped.ty;
  mapState.scale = clamped.scale;

  stage.style.transition = animate ? "transform 0.28s cubic-bezier(0.22, 1, 0.36, 1)" : "none";
  stage.style.transform = `translate3d(${mapState.tx}px, ${mapState.ty}px, 0) scale(${mapState.scale})`;
  stage.style.setProperty("--map-scale", String(mapState.scale));
  updateMapScaleBar();
}

function updateMapScaleBar() {
  const label = document.getElementById("map-scale-label");
  const bar = document.getElementById("map-scale-bar");
  if (!label || !bar) return;
  const { bounds } = MAP_DATA;
  const midLatRad = ((bounds.north + bounds.south) / 2) * (Math.PI / 180);
  const totalMetersW = (bounds.east - bounds.west) * 111320 * Math.cos(midLatRad);
  const metersPerScreenPx = totalMetersW / (STAGE_W * mapState.scale);
  const candidates = [25, 50, 100, 200, 250, 500, 1000];
  let chosen = 200;
  for (const m of candidates) {
    const px = m / metersPerScreenPx;
    if (px >= 36 && px <= 92) { chosen = m; break; }
  }
  const pxW = Math.max(30, Math.min(96, Math.round(chosen / metersPerScreenPx)));
  label.textContent = chosen >= 1000 ? `${chosen / 1000} km` : `${chosen} m`;
  bar.style.width = `${pxW}px`;
}

function centerMapOn(xPct, yPct, targetScale = null, animate = false) {
  updateScaleBounds();
  const { w, h } = mapViewportSize();
  const s = targetScale !== null
    ? Math.max(mapState.minScale, Math.min(mapState.maxScale, targetScale))
    : mapState.scale;
  const px = (xPct / 100) * STAGE_W * s;
  const py = (yPct / 100) * STAGE_H * s;
  mapState.scale = s;
  mapState.tx = w / 2 - px;
  mapState.ty = (h - 56) / 2 - py;
  applyMapTransform(animate);
}

function resetMapView(animate = true) {
  updateScaleBounds();
  const defaultScale = mapState.minScale * 1.48;
  centerMapOn(MAP_DATA.defaultCenter.x, MAP_DATA.defaultCenter.y, defaultScale, animate);
}

function zoomAtScreenPoint(factor, screenX, screenY, animate = true) {
  updateScaleBounds();
  const newScale = Math.max(mapState.minScale, Math.min(mapState.maxScale, mapState.scale * factor));
  const ratio = newScale / mapState.scale;
  mapState.tx = screenX - (screenX - mapState.tx) * ratio;
  mapState.ty = screenY - (screenY - mapState.ty) * ratio;
  mapState.scale = newScale;
  applyMapTransform(animate);
}

function haversineMeters(lat1, lng1, lat2, lng2) {
  const R = 6371000;
  const toRad = deg => (deg * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a = Math.sin(dLat / 2) ** 2 + Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

function placeById(id) {
  return MAP_DATA.places.find(p => p.id === id) || null;
}

function getFilteredPlaces() {
  if (mapState.navActive && mapState.routeTargetId) {
    return MAP_DATA.places.filter(
      p => p.id === mapState.routeTargetId || MAJOR_NAV_ICON_IDS.has(p.id)
    );
  }
  const boxes = mapState.checkedBoxes;
  let list;
  if (boxes.length === 0) {
    list = [...MAP_DATA.places];
  } else {
    const matched = new Map();
    for (const p of MAP_DATA.places) {
      const hitVenue = boxes.some(b => b.collection === "Venues" && b.category === p.title);
      const hitCat   = boxes.some(b => b.collection === "Categories" && p.categories.includes(b.category));
      const hitType  = boxes.some(b => b.collection === "Amenities" && p.placeTypes.includes(b.category));
      if (hitVenue || hitCat || hitType) matched.set(p.id, p);
    }
    list = [...matched.values()];
  }
  if (mapState.routeTargetId) {
    const target = placeById(mapState.routeTargetId);
    if (target && !list.some(p => p.id === target.id)) list.push(target);
  }
  return list;
}

/* Spread overlapping pins neatly in a small ring so every pin stays individually clickable */
function spreadOverlappingPins(places) {
  const buckets = new Map();
  for (const p of places) {
    const key = `${Math.round(p.x * 1.6)},${Math.round(p.y * 1.6)}`;
    if (!buckets.has(key)) buckets.set(key, []);
    buckets.get(key).push(p);
  }
  const laidOut = [];
  for (const group of buckets.values()) {
    if (group.length === 1) {
      laidOut.push({ place: group[0], dx: 0, dy: 0 });
    } else {
      const r = group.length > 4 ? 1.35 : 1.05;
      group.forEach((p, idx) => {
        const angle = (idx / group.length) * Math.PI * 2 - Math.PI / 2;
        laidOut.push({
          place: p,
          dx: Math.cos(angle) * r,
          dy: Math.sin(angle) * r * MAP_DATA.bounds.aspectRatio,
        });
      });
    }
  }
  return laidOut;
}

function renderMapMarkers() {
  const layer = document.getElementById("map-markers-layer");
  if (!layer) return;
  const toggleBtn = document.getElementById("map-toggle-icons");
  if (toggleBtn) {
    toggleBtn.textContent = mapState.iconsVisible ? "Hide Icons" : "Show Icons";
    toggleBtn.setAttribute("aria-pressed", String(mapState.iconsVisible));
  }
  if (!mapState.iconsVisible) {
    layer.innerHTML = "";
    return;
  }

  const visible = spreadOverlappingPins(getFilteredPlaces());
  layer.innerHTML = visible.map(({ place, dx, dy }) => {
    const selected = mapState.selectedPinId === place.id;
    const isNavTarget = mapState.navActive && mapState.routeTargetId === place.id;
    const iconSvg = PIN_ICONS[place.pinKind] || PIN_ICONS.venue;
    const safeTitle = place.title.replace(/"/g, "&quot;");
    const x = Math.max(2, Math.min(98, place.x + dx));
    const y = Math.max(2, Math.min(98, place.y + dy));
    return `
      <div class="map-marker-wrap${selected ? " is-selected" : ""}${isNavTarget ? " is-nav-target" : ""}" style="left:${x}%;top:${y}%">
        <div class="marker-overlay" aria-hidden="true">${place.title}</div>
        <button class="map-marker map-marker--${place.pinKind}" type="button" data-pin-id="${place.id}" aria-label="${safeTitle}">
          ${iconSvg}
        </button>
      </div>`;
  }).join("");
}

function renderMapRoute() {
  const svg = document.getElementById("map-route-svg");
  const banner = document.getElementById("nav-banner");
  const pageMap = document.getElementById("page-map");
  if (!svg || !banner || !pageMap) return;

  const target = mapState.routeTargetId ? placeById(mapState.routeTargetId) : null;
  if (!target) {
    svg.innerHTML = "";
    banner.hidden = true;
    pageMap.classList.remove("has-route");
    return;
  }

  const start = MAP_DATA.userStart;
  const sx = (start.x / 100) * STAGE_W;
  const sy = (start.y / 100) * STAGE_H;
  const tx = (target.x / 100) * STAGE_W;
  const ty = (target.y / 100) * STAGE_H;
  const cx = (sx + tx) / 2 + (ty - sy) * 0.14;
  const cy = (sy + ty) / 2 - (tx - sx) * 0.12;

  const distM = Math.max(50, Math.round(haversineMeters(start.lat, start.lng, target.lat, target.lng) * 1.18 / 10) * 10);
  const mins = Math.max(1, Math.round(distM / 78));

  svg.innerHTML = `
    <path d="M ${sx} ${sy} L ${sx} ${sy - 26} A 26 26 0 0 1 ${sx + 26} ${sy} Z" fill="#8db8ee" fill-opacity="0.72"/>
    <path d="M ${sx} ${sy} Q ${cx} ${cy} ${tx} ${ty}" fill="none" stroke="#ffffff" stroke-width="6.5" stroke-linecap="round" stroke-opacity="0.9"/>
    <path d="M ${sx} ${sy} Q ${cx} ${cy} ${tx} ${ty}" fill="none" stroke="#1f46f0" stroke-width="4" stroke-dasharray="1 10" stroke-linecap="round"/>
    <circle cx="${sx}" cy="${sy}" r="6.5" fill="#1f46f0" stroke="#ffffff" stroke-width="2.2"/>
    <circle cx="${tx}" cy="${ty}" r="14" fill="#d52b1e" fill-opacity="0.24"/>`;

  document.getElementById("nav-banner-distance").textContent = `${mins} min / ${distM} m walk to ${target.title}`;
  document.getElementById("nav-banner-cta").textContent = mapState.navActive
    ? "Walking route active — Tap to pause"
    : "Start navigation?";
  banner.hidden = false;
  pageMap.classList.add("has-route");
}

function updateMapOverlay() {
  const overlay = document.getElementById("map-overlay");
  const modalOpen = !document.getElementById("map-modal").hidden;
  if (overlay) overlay.hidden = !(modalOpen || mapState.filtersOpen);
}

function renderFilterDrawer() {
  const drawer = document.getElementById("map-filter");
  const panel = document.getElementById("filters-panel");
  const backBtn = document.getElementById("filter-back-btn");
  const closeBtn = document.getElementById("close-filters-btn");
  const quickClear = document.getElementById("filter-quick-clear");
  const badge = document.getElementById("filter-count-badge");
  const openBtn = document.getElementById("open-filters-btn");
  const container = document.getElementById("filter-sections");
  if (!drawer || !container) return;

  drawer.classList.toggle("open", mapState.filtersOpen);
  panel.setAttribute("aria-hidden", String(!mapState.filtersOpen));
  openBtn.setAttribute("aria-expanded", String(mapState.filtersOpen));
  backBtn.hidden = !(mapState.filtersOpen && mapState.activeSection !== "");
  closeBtn.hidden = !mapState.filtersOpen;

  const totalChecked = mapState.checkedBoxes.length;
  const visibleCount = getFilteredPlaces().length;
  badge.textContent = totalChecked === 0
    ? `All (${visibleCount})`
    : totalChecked === 1
      ? `${mapState.checkedBoxes[0].category} (${visibleCount})`
      : `${totalChecked} active (${visibleCount})`;

  const isDefault = totalChecked === 1 && mapState.checkedBoxes[0].collection === "Amenities" && mapState.checkedBoxes[0].category === "Venue";
  quickClear.hidden = isDefault;

  container.innerHTML = MAP_DATA.filterGroups.map(group => {
    const isActive = mapState.activeSection === group.type;
    const hideOther = mapState.activeSection !== "" && !isActive;
    const countInGroup = mapState.checkedBoxes.filter(b => b.collection === group.type).length;
    const isVenueSection = group.type === "Venues";

    const itemsHtml = group.values.map((val, idx) => {
      const checked = mapState.checkedBoxes.some(b => b.collection === group.type && b.category === val);
      const inputId = `cs-filter-${group.type}-${idx}`;
      const jumpBtn = isVenueSection
        ? `<button class="filter-venue-jump" type="button" data-jump-venue="${val.replace(/"/g, "&quot;")}">Events</button>`
        : "";
      return `
        <div class="filter-pill-wrap${isVenueSection ? " is-venue-row" : ""}">
          <input class="filter-checkbox-input" id="${inputId}" type="checkbox" ${checked ? "checked" : ""} data-filter-group="${group.type}" data-filter-value="${val.replace(/"/g, "&quot;")}">
          <label class="filter-checkbox-label" for="${inputId}">
            <span>${val}</span>
            <span class="filter-check-mark" aria-hidden="true">✓</span>
          </label>
          ${jumpBtn}
        </div>`;
    }).join("");

    return `
      <div class="filter-section${hideOther ? " is-hidden" : ""}">
        <button class="filter-heading" type="button" data-filter-section="${group.type}" aria-expanded="${isActive}">
          <span class="filter-heading-title">${group.type}</span>
          <span class="filter-heading-right">
            <span class="filter-section-count${countInGroup ? " has-active" : ""}">${countInGroup}/${group.values.length}</span>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="${isActive ? "M6 9l6 6 6-6" : "M9 6l6 6-6 6"}"/>
            </svg>
          </span>
        </button>
        <div class="filter-checkboxes${isActive ? " open" : ""}">${itemsHtml}</div>
        <div class="filter-options${isActive ? " open" : ""}">
          <button class="filter-options__option" type="button" data-select-all="${group.type}">Select All</button>
          <button class="filter-options__option secondary" type="button" data-clear-all="${group.type}">Clear All</button>
        </div>
      </div>`;
  }).join("");
  updateMapOverlay();
}

function findNearestAmenity(origin, placeType) {
  let best = null;
  let bestDist = Infinity;
  for (const p of MAP_DATA.places) {
    if (p.id === origin.id || !p.placeTypes.includes(placeType)) continue;
    const d = haversineMeters(origin.lat, origin.lng, p.lat, p.lng);
    if (d < bestDist) { bestDist = d; best = p; }
  }
  return best ? { place: best, meters: Math.max(20, Math.round(bestDist / 10) * 10) } : null;
}

function getMapPlaceDescription(place) {
  if (place.details && place.details.vendorId === "big-ts-barbeque") {
    return loadStall().description.trim() || "No description added yet.";
  }
  return place.description || "";
}

function renderPinModal(place, highlightEvents = false) {
  const modal = document.getElementById("map-modal");
  if (!modal || !place) return;

  const tags = [...new Set([...place.placeTypes, ...place.categories])].slice(0, 4);
  const iconSvg = PIN_ICONS[place.pinKind] || PIN_ICONS.venue;
  const vendorLogo = place.details ? getManagedVendorLogo(place.details.vendorId) : null;
  const heroFallback = vendorLogo
    ? `<div class="map-modal__hero-fallback"><span class="map-modal__vendor-logo" role="img" aria-label="${empEscape(place.title)} logo">${empEscape(vendorLogo)}</span></div>`
    : `<div class="map-modal__hero-fallback" aria-hidden="true">${iconSvg}</div>`;
  const imgTag = place.image
    ? `<img src="${place.image}" alt="${place.title.replace(/"/g, "&quot;")}" onerror="this.remove()">`
    : "";

  const hoursHtml = (place.hours && place.hours.length)
    ? `<div class="map-modal__hours">${place.hours.map(h =>
        `<div class="map-modal__date"><span>${h.day}</span><span>${h.hours}</span></div>`).join("")}</div>`
    : "";

  const eventGroups = getPlaceEventGroups(place);
  const totalListed = eventGroups.reduce((sum, g) => sum + g.events.length, 0);
  const eventsHtml = eventGroups.length
    ? `
      <div class="map-modal__events-head" id="map-modal-events-anchor">
        <h3>Events Located Here</h3>
        <span class="map-modal__events-count">${totalListed} listing${totalListed === 1 ? "" : "s"}</span>
      </div>
      <div class="map-modal__events">
        ${eventGroups.map(group => `
          <div class="map-event-date-group">
            <div class="map-event-date-heading">${group.label}</div>
            ${group.events.map(ev => {
              const schedId = mapScheduleEventId(place, ev, group.day);
              const isSaved = schedule.includes(schedId);
              return `
                <div class="map-event-card${highlightEvents ? " is-highlighted" : ""}">
                  <div class="map-event-top">
                    <strong>${ev.title}</strong>
                    <button class="map-event-save-btn${isSaved ? " is-saved" : ""}" type="button"
                      data-save-map-event="${ev.id}"
                      data-schedule-id="${schedId}">
                      ${isSaved ? "✓ Scheduled" : "+ Schedule"}
                    </button>
                  </div>
                  <div class="map-event-time">${cleanMapEventTime(ev.time)}</div>
                  <div class="map-event-meta">${ev.category} • ${ev.fee}</div>
                  <p class="map-event-desc">${ev.description}</p>
                </div>`;
            }).join("")}
          </div>`).join("")}
      </div>`
    : "";

  const nearWashroom = findNearestAmenity(place, "Washrooms");
  const nearFirstAid = findNearestAmenity(place, "First Aid");
  const nearbyLinks = [
    nearWashroom ? `<button class="chip" type="button" data-jump-pin="${nearWashroom.place.id}">Washroom (${nearWashroom.meters} m)</button>` : "",
    nearFirstAid ? `<button class="chip" type="button" data-jump-pin="${nearFirstAid.place.id}">First Aid (${nearFirstAid.meters} m)</button>` : "",
  ].filter(Boolean).join("");

  const scheduleBtnLabel = place.events && place.events.length ? "View Event Schedule" : "Nearby Main Events";
  const vendorId = place.details && place.details.vendorId ? place.details.vendorId : null;
  const primaryCta = vendorId
    ? `<button class="cta" type="button" data-go="food/search/${vendorId}/menu">Checkout Menu</button>`
    : `<button class="cta" type="button" id="map-modal-schedule-cta">${scheduleBtnLabel}</button>`;

  modal.innerHTML = `
    <div class="map-modal__image">
      ${heroFallback}
      ${imgTag}
      <button class="close-btn" type="button" id="map-modal-close" aria-label="Close popup">✕</button>
      <div class="map-modal__hero-scrim">
        ${tags.map((t, i) => `<span class="map-modal__badge${i > 0 ? " neutral" : ""}">${t}</span>`).join("")}
      </div>
    </div>
    <div class="map-modal__content" id="map-modal-scroll">
      <h2 class="map-modal__title" id="map-modal-title">${place.title}</h2>
      <p class="map-modal__description">${empEscape(getMapPlaceDescription(place))}</p>
      ${hoursHtml}
      ${eventsHtml}
      <div class="map-modal__details" id="map-modal-details" ${mapState.detailsExpanded ? "" : "hidden"}>
        <p><strong>Highlights:</strong> ${place.details.highlights}</p>
        <p><strong>Nearest Entry:</strong> ${place.details.entryGate}</p>
        <p><strong>Accessibility:</strong> ${place.details.accessibility}</p>
        ${nearbyLinks ? `<div class="filter-chips">${nearbyLinks}</div>` : ""}
      </div>
    </div>
    <div class="map-links">
      <div class="map-links-row">
        ${primaryCta}
        <button class="cta cta-directions" type="button" id="map-modal-directions-cta">Get Directions</button>
      </div>
      <button class="cta--secondary" type="button" id="map-modal-details-cta">
        ${mapState.detailsExpanded ? "Hide Venue Details" : "See Venue Details"} ›
      </button>
    </div>`;

  modal.hidden = false;
  updateMapOverlay();
  if (highlightEvents) {
    const anchor = document.getElementById("map-modal-events-anchor");
    if (anchor) anchor.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

function focusOnPin(place, openPopup = true, highlightEvents = false) {
  if (!place) return;
  mapState.selectedPinId = place.id;
  mapState.detailsExpanded = false;
  if (mapState.filtersOpen) {
    mapState.filtersOpen = false;
    mapState.activeSection = "";
    renderFilterDrawer();
  }
  const targetScale = Math.max(mapState.scale, mapState.minScale * 1.9);
  centerMapOn(place.x, place.y, targetScale, true);
  renderMapMarkers();
  if (openPopup) {
    renderPinModal(place, highlightEvents);
    document.getElementById("map-modal-close")?.focus();
  }
}

function closeMapOverlays() {
  const modal = document.getElementById("map-modal");
  if (modal) modal.hidden = true;
  mapState.selectedPinId = null;
  mapState.filtersOpen = false;
  mapState.activeSection = "";
  const searchBox = document.getElementById("map-search-box");
  const searchTrigger = document.getElementById("map-search-trigger");
  if (searchBox && !searchBox.hidden) {
    searchBox.hidden = true;
    searchTrigger.hidden = false;
    searchTrigger.setAttribute("aria-expanded", "false");
  }
  renderMapMarkers();
  renderFilterDrawer();
  updateMapOverlay();
}

function ensurePlaceVisible(place) {
  const visible = getFilteredPlaces();
  if (visible.some(p => p.id === place.id)) return;
  if (place.placeTypes.length > 0) {
    mapState.checkedBoxes.push({ collection: "Amenities", category: place.placeTypes[0] });
  } else if (place.categories.length > 0) {
    mapState.checkedBoxes.push({ collection: "Categories", category: place.categories[0] });
  } else {
    mapState.checkedBoxes = [];
  }
  mapState.iconsVisible = true;
  renderFilterDrawer();
}

function renderMapSearchResults(query) {
  const list = document.getElementById("map-search-results");
  if (!list) return;
  const q = query.trim().toLowerCase();
  const pool = MAP_DATA.places;
  const matches = q
    ? pool.filter(p => {
        const eventText = (p.events || []).map(e => `${e.title} ${e.category}`).join(" ");
      const hay = `${p.title} ${p.placeTypes.join(" ")} ${p.categories.join(" ")} ${getMapPlaceDescription(p)} ${eventText}`.toLowerCase();
        return hay.includes(q);
      })
    : pool.filter(p => p.events && p.events.length > 0);

  const shown = matches.slice(0, 12);
  list.hidden = false;
  list.innerHTML = shown.length
    ? shown.map(p => {
        const sub = p.events && p.events.length
          ? `${p.events[0].title}${p.events.length > 1 ? ` + ${p.events.length - 1} more` : ""}`
          : (p.placeTypes[0] || p.categories[0] || "Stampede Park");
        return `
          <li>
            <button class="map-search-result-btn" type="button" data-search-pin="${p.id}">
              <strong>${p.title}</strong>
              <span>${sub}</span>
            </button>
          </li>`;
      }).join("")
    : `<li class="empty-state">No venues or events match "${query}".</li>`;
}

function bindMapEvents() {
  const mapView = document.getElementById("map-view");
  if (!mapView || mapState.initialized) return;
  mapState.initialized = true;

  /* Pan & pinch via PointerEvents */
  mapView.addEventListener("pointerdown", e => {
    mapState.pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });

    if (mapState.pointers.size === 1) {
      mapState.dragStart = {
        x: e.clientX, y: e.clientY,
        tx: mapState.tx, ty: mapState.ty,
        moved: false,
        captured: false,
      };
      mapState.pinchStart = null;
    } else if (mapState.pointers.size === 2) {
      const pts = [...mapState.pointers.values()];
      const rect = mapView.getBoundingClientRect();
      mapState.pinchStart = {
        dist: Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y),
        scale: mapState.scale,
        tx: mapState.tx,
        ty: mapState.ty,
        midX: (pts[0].x + pts[1].x) / 2 - rect.left,
        midY: (pts[0].y + pts[1].y) / 2 - rect.top,
      };
      mapState.dragStart = null;
    }
  });

  mapView.addEventListener("pointermove", e => {
    if (!mapState.pointers.has(e.pointerId)) return;
    mapState.pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });

    if (mapState.pointers.size === 2 && mapState.pinchStart) {
      const pts = [...mapState.pointers.values()];
      const dist = Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y);
      if (mapState.pinchStart.dist > 10) {
        mapState.suppressNextClick = true;
        const targetScale = Math.max(mapState.minScale, Math.min(mapState.maxScale, mapState.pinchStart.scale * (dist / mapState.pinchStart.dist)));
        const ratio = targetScale / mapState.pinchStart.scale;
        const rect = mapView.getBoundingClientRect();
        const curMidX = (pts[0].x + pts[1].x) / 2 - rect.left;
        const curMidY = (pts[0].y + pts[1].y) / 2 - rect.top;
        mapState.scale = targetScale;
        mapState.tx = curMidX - (mapState.pinchStart.midX - mapState.pinchStart.tx) * ratio;
        mapState.ty = curMidY - (mapState.pinchStart.midY - mapState.pinchStart.ty) * ratio;
        applyMapTransform(false);
      }
      return;
    }

    if (mapState.dragStart) {
      const dx = e.clientX - mapState.dragStart.x;
      const dy = e.clientY - mapState.dragStart.y;
      if (!mapState.dragStart.moved && Math.hypot(dx, dy) > 5) {
        mapState.dragStart.moved = true;
        mapState.suppressNextClick = true;
        mapView.classList.add("is-dragging");
        if (!mapState.dragStart.captured) {
          try { mapView.setPointerCapture(e.pointerId); } catch {}
          mapState.dragStart.captured = true;
        }
        if (mapState.filtersOpen) {
          mapState.filtersOpen = false;
          mapState.activeSection = "";
          renderFilterDrawer();
        }
      }
      if (mapState.dragStart.moved) {
        mapState.tx = mapState.dragStart.tx + dx;
        mapState.ty = mapState.dragStart.ty + dy;
        applyMapTransform(false);
      }
    }
  });

  const endPointer = e => {
    mapState.pointers.delete(e.pointerId);
    if (mapState.pointers.size < 2) mapState.pinchStart = null;
    if (mapState.pointers.size === 0) {
      mapState.dragStart = null;
      mapView.classList.remove("is-dragging");
      setTimeout(() => { mapState.suppressNextClick = false; }, 60);
    }
  };
  mapView.addEventListener("pointerup", endPointer);
  mapView.addEventListener("pointercancel", endPointer);

  /* Mouse wheel / trackpad zoom */
  mapView.addEventListener("wheel", e => {
    e.preventDefault();
    const rect = mapView.getBoundingClientRect();
    const factor = e.deltaY < 0 ? 1.15 : 1 / 1.15;
    zoomAtScreenPoint(factor, e.clientX - rect.left, e.clientY - rect.top, false);
  }, { passive: false });

  /* Double click to zoom in */
  mapView.addEventListener("dblclick", e => {
    if (e.target.closest(".map-marker")) return;
    const rect = mapView.getBoundingClientRect();
    zoomAtScreenPoint(1.55, e.clientX - rect.left, e.clientY - rect.top, true);
  });

  /* Search input */
  const searchInput = document.getElementById("map-search-input");
  searchInput.addEventListener("input", e => renderMapSearchResults(e.target.value));
  searchInput.addEventListener("focus", e => renderMapSearchResults(e.target.value));
  searchInput.addEventListener("keydown", e => {
    if (e.key === "Enter") {
      const first = document.querySelector("#map-search-results [data-search-pin]");
      if (first) { e.preventDefault(); first.click(); }
    }
  });

  /* Keep transform clamped on window resize */
  window.addEventListener("resize", () => {
    if (currentPage() === "map") {
      updateScaleBounds();
      applyMapTransform(false);
    }
  });
}

function buildMap() {
  const view = document.getElementById("map-view");
  view.innerHTML = `
    <div class="map-stage" id="map-stage" style="width:${STAGE_W}px;height:${STAGE_H}px">
      <img class="map-base-img" src="images/new-stampede-map.jpg" alt="Calgary Stampede Park Map" draggable="false">
      <svg class="map-route-svg" id="map-route-svg" viewBox="0 0 ${STAGE_W} ${STAGE_H}" aria-hidden="true"></svg>
      <div class="map-markers-layer" id="map-markers-layer"></div>
    </div>`;
  bindMapEvents();
  renderMapMarkers();
  renderFilterDrawer();
  renderMapRoute();
}

function onMapPageShown(mapVendor, sub, mapEventRoute, mapEventPopup = false) {
  updateScaleBounds();
  if (mapVendor) {
    const place = placeById(mapVendor.mapPlaceId || "tunreef-foods");
    if (place) {
      mapState.routeTargetId = place.id;
      mapState.navActive = false;
      mapState.iconsVisible = true;
      renderMapMarkers();
      renderMapRoute();
      centerMapOn((MAP_DATA.userStart.x + place.x) / 2, (MAP_DATA.userStart.y + place.y) / 2, mapState.minScale * 1.65, false);
      return;
    }
  }
  if (mapEventRoute) {
    const place = placeById(mapEventRoute);
    if (place) {
      mapState.routeTargetId = place.id;
      mapState.navActive = false;
      mapState.iconsVisible = true;
      renderMapMarkers();
      renderMapRoute();
      if (mapEventPopup) {
        ensurePlaceVisible(place);
        focusOnPin(place, true, true);
      } else {
        centerMapOn((MAP_DATA.userStart.x + place.x) / 2, (MAP_DATA.userStart.y + place.y) / 2, mapState.minScale * 1.55, false);
      }
      return;
    }
  }
  mapState.routeTargetId = null;
  mapState.navActive = false;
  renderMapRoute();
  resetMapView(false);
}

/* ===== Food search ===== */
let foodQuery = "";
let foodFilters = [];   /* active filters, e.g. ["Nut Free"] */

function matchesFood(item, includeQuery = true) {
  const q = foodQuery.trim().toLowerCase();
  const text = [item.name, ...item.tags].join(" ").toLowerCase();
  return (!includeQuery || !q || text.includes(q)) && foodFilters.every(f => item.tags.includes(f));
}

function toggleFoodFilter(filter) {
  foodFilters = foodFilters.includes(filter)
    ? foodFilters.filter(f => f !== filter)
    : [...foodFilters, filter];
  renderFoodSearch();
  renderFoodPage(currentFoodCategory());
}

function renderFoodFilters(dropdownId, chipsId) {
  const dropdown = document.getElementById(dropdownId);
  const chips = document.getElementById(chipsId);
  chips.innerHTML = foodFilters.length
    ? foodFilters.map(f => `
        <button class="chip" type="button" data-remove-filter="${f}" aria-label="Remove ${f} filter">
          <span aria-hidden="true">✕</span> ${f}
        </button>`).join("")
    : `<span class="muted">None</span>`;

  dropdown.innerHTML = FOOD_FILTERS.map(f => {
    const on = foodFilters.includes(f);
    return `<li><button class="filter-option" type="button" data-toggle-filter="${f}" aria-pressed="${on}">
      <span class="check" aria-hidden="true">${on ? "✓" : ""}</span>${f}</button></li>`;
  }).join("");
}

function setFilterMenu(open, menu) {
  const dropdown = menu.querySelector(".filter-dropdown");
  dropdown.hidden = !open;
  menu.querySelector(".filter-toggle").setAttribute("aria-expanded", String(open));
}

function closeFoodFilterMenus() {
  document.querySelectorAll(".filter-menu").forEach(menu => setFilterMenu(false, menu));
}

function currentFoodCategory() {
  const parts = routeParts();
  return parts[0] === "food" && parts[1] === "category"
    ? FOOD_CATEGORIES.find(category => category.id === parts[2]) || null
    : null;
}

function renderFoodSearch() {
  renderFoodFilters("filter-dropdown", "applied-chips");

  const items = FOOD_ITEMS.filter(matchesFood);
  document.getElementById("food-list").innerHTML = items.length
      ? items.map(i => {
        const tag = isFoodVendor(i) ? "button" : "article";
        const action = isFoodVendor(i) ? `type="button" data-go="food/search/${i.id}"` : "";
        return `
        <li>
          <${tag} class="event-card" ${action}>
            <span class="event-thumb" aria-hidden="true">${foodItemThumbnail(i)}</span>
            <span class="event-text"><strong>${i.name}</strong><span>${i.tags.join(" • ")}</span></span>
          </${tag}>
        </li>`;
      }).join("")
    : `<li class="empty-state">No items match your search.</li>`;
}

function buildVendorPage(v) {
  if (v.vendorManaged) {
    const savedStall = loadStall();
    const photos = savedStall.photos.slice(1).map((photo, index) => photo
      ? `<span class="vendor-photo" role="img" aria-label="Stall photo ${index + 1}">${empEscape(photo)}</span>`
      : "").filter(Boolean).join("");
    const description = savedStall.description.trim()
      ? empEscape(savedStall.description)
      : "No description added yet.";

    document.getElementById("vendor-body").innerHTML = `
      <div class="vendor-photos${photos ? "" : " is-empty"}">
        ${photos || `<p class="vendor-photo-empty">No stall photos added yet.</p>`}
      </div>
      <section class="featured-prices" aria-label="Stall description">
        <h2>About ${empEscape(v.name)}</h2>
        <p class="vendor-description">${description}</p>
      </section>
      <section class="featured-prices" aria-label="Menu">
        <h2>Menu</h2>
        <ul class="stall-menu-list">${stallMenuHtml(savedStall.menu, false)}</ul>
      </section>
      <div class="vendor-buttons">
        <button class="grey-btn" type="button" data-go="food/search/${v.id}/menu">View Menu</button>
        <button class="grey-btn" type="button" data-go="map/${v.id}/vendor">Get Directions</button>
      </div>`;
    return;
  }

  document.getElementById("vendor-body").innerHTML = `
    <div class="vendor-photos">
      ${v.photos.map(p => `<span class="vendor-photo" aria-hidden="true">${p}</span>`).join("")}
    </div>
    <div class="vendor-buttons">
      <button class="grey-btn" type="button" data-action="more-photos">See more Photos</button>
      <button class="grey-btn" type="button" data-go="food/search/${v.id}/menu">Checkout Menu</button>
    </div>
    <section class="featured-prices" aria-label="Featured items with sample prices">
      <h2>Featured items · sample prices</h2>
      <ul>${FEATURED_ITEMS.map(item => `<li><span>${item.name}</span><strong>${item.price}</strong></li>`).join("")}</ul>
    </section>
    <button class="get-directions-btn" type="button" data-go="map/${v.id}/vendor">Get Directions</button>`;
}

function buildMenuPage(v) {
  if (v.vendorManaged) {
    const savedStall = loadStall();
    document.getElementById("menu-body").innerHTML = `
      <h2 class="section-title">${empEscape(v.name)} Menu</h2>
      <ul class="stall-menu-list">${stallMenuHtml(savedStall.menu, false)}</ul>
      <button class="get-directions-btn" type="button" data-go="map/${v.id}/menu">Get Directions</button>`;
    return;
  }

  document.getElementById("menu-body").innerHTML = `
    <img class="menu-img" src="${v.menu}"
         alt="${v.shortName}'s menu. Loaded fries and other items, prices not yet listed. All items are nut free.">
    <button class="get-directions-btn" type="button" data-go="map/${v.id}/menu">Get Directions</button>`;
}

/* ===== Navigation (hash-based so the browser back button works) ===== */
const SUBPAGES = { login: "Employee Login", settings: "Settings" };
const PAGES = [...NAV_ITEMS.map(n => n.id), ...Object.keys(SUBPAGES), "employee", "vendor"];
const DEFAULT_PAGE = "home";

/* The route is split on "/": #/schedule/15/add/magic-show -> ["schedule","15","add","magic-show"] */
function routeParts() {
  return location.hash.replace(/^#\//, "").split("?")[0].split("/");
}
function currentPage() {
  const id = routeParts()[0];
  return PAGES.includes(id) ? id : DEFAULT_PAGE;
}
function currentArg()  { return routeParts()[1] || null; }
function currentSub()  { return routeParts()[2] || null; }
function currentItem() { return routeParts()[3] || null; }

const DAY_VIEW_DAYS = CALENDAR.days.map(d => String(d.date));
const scheduleOrigins = new Map();
let lastRenderedRoute = null;

function rememberScheduleOrigin(destination, origin) {
  if (!origin || destination === origin) return;
  const path = destination.split("?")[0];
  const fromPath = origin.split("?")[0];
  const dayRoute = /^schedule\/\d+$/;
  const listRoute = /^schedule\/\d+\/add$/;
  const detailRoute = /^schedule\/\d+\/add\/[^/]+$/;
  if (listRoute.test(path) && path === fromPath && scheduleOrigins.has(origin)) {
    scheduleOrigins.set(destination, scheduleOrigins.get(origin));
    return;
  }
  // Only record entry from a parent screen, not a return from deeper details or the map.
  if ((dayRoute.test(path) && fromPath === "schedule") ||
      (listRoute.test(path) && (fromPath === "schedule" || dayRoute.test(fromPath))) ||
      (detailRoute.test(path) && (fromPath === "events" || listRoute.test(fromPath) || dayRoute.test(fromPath)))) {
    scheduleOrigins.set(destination, origin);
  }
}

function selectedSlotHour() {
  const value = new URLSearchParams(location.hash.split("?")[1] || "").get("hour");
  const hour = value === null ? null : Number(value);
  return Number.isInteger(hour) && hour >= START_HOUR && hour < START_HOUR + CALENDAR.hours.length ? hour : null;
}

function showPage(id, arg = null, sub = null, item = null) {
  const isSub  = id in SUBPAGES;
  const day    = (id === "schedule" && DAY_VIEW_DAYS.includes(arg)) ? Number(arg) : null;
  const adding = day !== null && sub === "add";
  const ev     = (adding && item) ? (SCHEDULE_EVENTS.find(e => e.id === item && e.day === day) || null) : null;
  const detail = ev !== null;
  const foodSearch = id === "food" && arg === "search";
  const foodCategory = id === "food" && arg === "category"
    ? FOOD_CATEGORIES.find(category => category.id === sub) || null
    : null;
  const vendor = (foodSearch && sub) ? (FOOD_ITEMS.find(i => i.id === sub && isFoodVendor(i)) || null) : null;
  const mapVendor = (id === "map" && (sub === "vendor" || sub === "menu")) ? (FOOD_ITEMS.find(i => i.id === arg && isFoodVendor(i)) || null) : null;
  const mapEventRoute = (id === "map" && arg === "place" && sub) ? sub : null;
  const mapEventPopup = id === "map" && new URLSearchParams(location.hash.split("?")[1] || "").get("popup") === "event";
  const stallEdit = id === "vendor" && arg === "edit";
  const view   = detail ? "event-detail" : adding ? "add-event" : vendor ? (item === "menu" ? "food-menu" : "food-vendor") : foodSearch ? "food-search" : id;   /* which <section> is shown */

  const app = document.querySelector(".app");
  app.classList.toggle("is-subpage", isSub);
  app.classList.toggle("is-dayview", day !== null);
  app.classList.toggle("is-adding", adding && !detail);
  app.classList.toggle("is-detail", detail);
  app.classList.toggle("is-vendor", view === "food-search" || view === "food-vendor" || view === "food-menu" || mapVendor !== null || mapEventRoute !== null);
  app.classList.toggle("is-category", foodCategory !== null);
  app.classList.toggle("is-route", mapVendor !== null || mapEventRoute !== null);
  app.classList.toggle("is-employee", id === "employee");
  app.classList.toggle("is-stall", id === "vendor");
  app.classList.toggle("is-stall-edit", stallEdit);

  /* Where the back arrow goes */
  const back = document.querySelector(".back-btn");
  if (isSub) {
    back.dataset.go = (id === "settings" && employee) ? (employee.role === "vendor" ? "vendor" : "employee") : "home";
    back.setAttribute("aria-label", "Back to home");
  } else if (mapVendor) {
    back.dataset.go = sub === "menu" ? `food/search/${mapVendor.id}/menu` : `food/search/${mapVendor.id}`;
    back.setAttribute("aria-label", sub === "menu" ? "Back to menu" : "Back to vendor page");
  } else if (mapEventRoute) {
    const sourceId = new URLSearchParams(location.hash.split("?")[1] || "").get("event");
    const srcEvent = eventById(sourceId) || WED15_EVENTS.find(e => e.mapPlaceId === mapEventRoute);
    back.dataset.go = srcEvent ? `schedule/${srcEvent.day}/add/${srcEvent.id}` : "schedule";
    back.setAttribute("aria-label", "Back to event details");
  } else if (view === "food-menu") {
    back.dataset.go = `food/search/${vendor.id}`;
    back.setAttribute("aria-label", "Back to vendor page");
  } else if (view === "food-vendor") {
    back.dataset.go = "food/search";
    back.setAttribute("aria-label", "Back to food search");
  } else if (view === "food-search") {
    back.dataset.go = "food";
    back.setAttribute("aria-label", "Back to food categories");
  } else if (foodCategory) {
    back.dataset.go = "food";
    back.setAttribute("aria-label", "Back to food categories");
  } else if (detail) {
    back.dataset.go = `schedule/${day}/add${selectedSlotHour() === null ? "" : `?hour=${selectedSlotHour()}`}`;
    back.setAttribute("aria-label", "Back to the event list");
  } else if (adding) {
    back.dataset.go = `schedule/${day}`;
    back.setAttribute("aria-label", "Back to the day schedule");
  } else {
    back.dataset.go = "schedule";
    back.setAttribute("aria-label", "Back to full schedule");
  }
  if (day !== null) {
    const origin = scheduleOrigins.get(location.hash.replace(/^#\//, ""));
    if (origin) {
      back.dataset.go = origin;
      back.setAttribute("aria-label", origin === "events" ? "Back to events" : origin === "schedule" ? "Back to full schedule" : "Back to previous view");
    }
  }

  document.getElementById("topbar-title").textContent =
    stallEdit ? "Editing Mode" : isSub ? SUBPAGES[id] : foodCategory ? foodCategory.name : detail ? ev.name : mapEventRoute ? (placeById(mapEventRoute)?.title || "Directions") : mapVendor ? mapVendor.name : view === "food-menu" ? `${vendor.shortName}'s Menu` : vendor ? vendor.name : "";

  if (view === "schedule") buildCalendar(day);
  if (view === "add-event") buildAddEventList(day, selectedSlotHour());
  if (view === "events") buildEvents();
  if (detail) buildEventDetail(ev);
  if (view === "food") renderFoodPage(foodCategory);
  if (view === "food-search") renderFoodSearch();
  if (view === "food-vendor") buildVendorPage(vendor);
  if (view === "food-menu") buildMenuPage(vendor);
  if (id === "employee") showEmployeeTab(arg, sub, item);
  if (id === "vendor") showStallTab(arg, sub, item);
  document.querySelector('[data-setting="logout"]').hidden = !employee;   /* only show Logout when logged in */

  document.querySelectorAll(".page").forEach(p => p.classList.toggle("is-active", p.dataset.page === view));
  document.querySelectorAll("#bottom-nav .nav-item").forEach(a => {
    if (a.dataset.nav === id) a.setAttribute("aria-current", "page");   /* Schedule stays highlighted */
    else a.removeAttribute("aria-current");
  });
  document.getElementById("topbar-actions").innerHTML = !foodCategory && TOPBAR[view] ? TOPBAR[view]() : "";
  document.querySelector(`.page[data-page="${view}"]`).scrollTop = 0;

  if (view === "map") {
    closeMapOverlays();
    requestAnimationFrame(() => onMapPageShown(mapVendor, sub, mapEventRoute, mapEventPopup));
  }
}

function renderRoute() {
  const destination = location.hash.replace(/^#\//, "") || DEFAULT_PAGE;
  rememberScheduleOrigin(destination, lastRenderedRoute);
  lastRenderedRoute = destination;
  closeModals();

  if (currentPage() !== "login") resetLoginForm();   /* leaving the login page clears it */

  const page = currentPage();
  const isVendorUser = Boolean(employee && employee.role === "vendor");
  if ((page === "employee" || page === "vendor") && !employee) {   /* not logged in: go to the login page */
    location.replace("#/login");
    return;
  }
  if (page === "employee" && isVendorUser) { location.replace("#/vendor"); return; }     /* vendors can't open the staff area */
  if (page === "vendor" && !isVendorUser) { location.replace("#/employee"); return; }    /* staff can't open the vendor area */

  closeFoodFilterMenus();
  showPage(currentPage(), currentArg(), currentSub(), currentItem());
}

document.addEventListener("click", e => {
  const scheduleArrow = e.target.closest("[data-schedule-step]");
  if (scheduleArrow) {
    schedulePage = Math.max(0, Math.min(1, schedulePage + Number(scheduleArrow.dataset.scheduleStep)));
    buildCalendar();
    return;
  }
  const go = e.target.closest("[data-go]");
  if (go) { location.hash = "#/" + go.dataset.go; return; }

  const filterToggle = e.target.closest(".filter-toggle");
  if (filterToggle) {
    const menu = filterToggle.closest(".filter-menu");
    setFilterMenu(menu.querySelector(".filter-dropdown").hidden, menu);
    return;
  }
  const filterOption = e.target.closest("[data-toggle-filter]");
  if (filterOption) {
    const menu = filterOption.closest(".filter-menu");
    toggleFoodFilter(filterOption.dataset.toggleFilter);
    setFilterMenu(false, menu);
    return;
  }
  const removeChip = e.target.closest("[data-remove-filter]");
  if (removeChip) {
    toggleFoodFilter(removeChip.dataset.removeFilter);
    return;
  }
  if (!e.target.closest(".filter-menu")) closeFoodFilterMenus();

  const dayBtn = e.target.closest(".day-btn");
  if (dayBtn && DAY_VIEW_DAYS.includes(dayBtn.dataset.day)) {
    location.hash = "#/schedule/" + dayBtn.dataset.day;
    return;
  }

  if (e.target.closest("#add-event-btn")) {
    location.hash = `#/schedule/${currentArg()}/add`;
    return;
  }

  if (e.target.closest('[data-action="add-to-schedule"]')) {
    const ev = eventById(currentItem());
    if (ev) addToSchedule(ev);
    return;
  }

  if (e.target.closest('[data-action="directions"]')) {
    const ev = eventById(currentItem());
    location.hash = (ev && ev.mapPlaceId) ? `#/map/place/${ev.mapPlaceId}?event=${ev.id}` : "#/map";
    return;
  }

  /* ===== Interactive Map Controls ===== */
  if (!e.target.closest("#map-search-wrap")) {
    const sBox = document.getElementById("map-search-box");
    const sTrig = document.getElementById("map-search-trigger");
    if (sBox && !sBox.hidden) {
      sBox.hidden = true;
      sTrig.hidden = false;
      sTrig.setAttribute("aria-expanded", "false");
    }
  }

  const pinBtn = e.target.closest("[data-pin-id]");
  if (pinBtn) {
    if (mapState.suppressNextClick) return;
    const place = placeById(pinBtn.dataset.pinId);
    if (place) focusOnPin(place, true, false);
    return;
  }

  if (e.target.closest("#map-toggle-icons")) {
    mapState.iconsVisible = !mapState.iconsVisible;
    renderMapMarkers();
    return;
  }

  if (e.target.closest("#map-zoom-in")) {
    const rect = document.getElementById("map-view").getBoundingClientRect();
    zoomAtScreenPoint(1.38, rect.width / 2, rect.height / 2, true);
    return;
  }
  if (e.target.closest("#map-zoom-out")) {
    const rect = document.getElementById("map-view").getBoundingClientRect();
    zoomAtScreenPoint(1 / 1.38, rect.width / 2, rect.height / 2, true);
    return;
  }
  if (e.target.closest("#map-recenter")) {
    resetMapView(true);
    return;
  }

  /* Map search */
  if (e.target.closest("#map-search-trigger")) {
    const trigger = document.getElementById("map-search-trigger");
    const box = document.getElementById("map-search-box");
    const input = document.getElementById("map-search-input");
    trigger.hidden = true;
    trigger.setAttribute("aria-expanded", "true");
    box.hidden = false;
    renderMapSearchResults(input.value);
    input.focus();
    return;
  }
  if (e.target.closest("#map-search-clear")) {
    const trigger = document.getElementById("map-search-trigger");
    const box = document.getElementById("map-search-box");
    const input = document.getElementById("map-search-input");
    input.value = "";
    box.hidden = true;
    trigger.hidden = false;
    trigger.setAttribute("aria-expanded", "false");
    return;
  }
  const searchResultBtn = e.target.closest("[data-search-pin]");
  if (searchResultBtn) {
    const place = placeById(searchResultBtn.dataset.searchPin);
    document.getElementById("map-search-box").hidden = true;
    document.getElementById("map-search-trigger").hidden = false;
    document.getElementById("map-search-trigger").setAttribute("aria-expanded", "false");
    if (place) {
      ensurePlaceVisible(place);
      focusOnPin(place, true, false);
    }
    return;
  }

  /* Filters Drawer */
  if (e.target.closest("#open-filters-btn")) {
    mapState.filtersOpen = !mapState.filtersOpen;
    if (!mapState.filtersOpen) mapState.activeSection = "";
    renderFilterDrawer();
    return;
  }
  if (e.target.closest("#close-filters-btn")) {
    mapState.filtersOpen = false;
    mapState.activeSection = "";
    renderFilterDrawer();
    return;
  }
  if (e.target.closest("#filter-back-btn")) {
    mapState.activeSection = "";
    renderFilterDrawer();
    return;
  }
  if (e.target.closest("#filter-quick-clear")) {
    mapState.checkedBoxes = [{ collection: "Amenities", category: "Venue" }];
    mapState.iconsVisible = true;
    renderMapMarkers();
    renderFilterDrawer();
    return;
  }
  const sectionBtn = e.target.closest("[data-filter-section]");
  if (sectionBtn) {
    const sec = sectionBtn.dataset.filterSection;
    mapState.activeSection = mapState.activeSection === sec ? "" : sec;
    renderFilterDrawer();
    return;
  }
  const selectAllBtn = e.target.closest("[data-select-all]");
  if (selectAllBtn) {
    const col = selectAllBtn.dataset.selectAll;
    const grp = MAP_DATA.filterGroups.find(g => g.type === col);
    if (grp) {
      mapState.checkedBoxes = mapState.checkedBoxes.filter(b => b.collection !== col);
      grp.values.forEach(v => mapState.checkedBoxes.push({ collection: col, category: v }));
      renderMapMarkers();
      renderFilterDrawer();
    }
    return;
  }
  const clearAllBtn = e.target.closest("[data-clear-all]");
  if (clearAllBtn) {
    const col = clearAllBtn.dataset.clearAll;
    mapState.checkedBoxes = mapState.checkedBoxes.filter(b => b.collection !== col);
    renderMapMarkers();
    renderFilterDrawer();
    return;
  }
  const jumpVenueBtn = e.target.closest("[data-jump-venue]");
  if (jumpVenueBtn) {
    const title = jumpVenueBtn.dataset.jumpVenue;
    const place = MAP_DATA.places.find(p => p.title === title);
    if (place) {
      ensurePlaceVisible(place);
      focusOnPin(place, true, true);
    }
    return;
  }

  /* Map Modal controls */
  if (e.target.closest("#map-modal-close") || e.target.closest("#map-overlay")) {
    closeMapOverlays();
    return;
  }
  if (e.target.closest("#map-modal-details-cta")) {
    mapState.detailsExpanded = !mapState.detailsExpanded;
    const details = document.getElementById("map-modal-details");
    const cta = document.getElementById("map-modal-details-cta");
    if (details) details.hidden = !mapState.detailsExpanded;
    if (cta) cta.textContent = mapState.detailsExpanded ? "Hide Venue Details ›" : "See Venue Details ›";
    return;
  }
  if (e.target.closest("#map-modal-schedule-cta")) {
    const place = placeById(mapState.selectedPinId);
    if (place && place.events && place.events.length) {
      renderPinModal(place, true);
    } else {
      const gmc = placeById("gmc-stadium");
      if (gmc) { ensurePlaceVisible(gmc); focusOnPin(gmc, true, true); }
    }
    return;
  }
  if (e.target.closest("#map-modal-directions-cta")) {
    const place = placeById(mapState.selectedPinId);
    if (place) {
      mapState.routeTargetId = place.id;
      mapState.navActive = false;
      closeMapOverlays();
      mapState.iconsVisible = true;
      renderMapMarkers();
      renderMapRoute();
      centerMapOn((MAP_DATA.userStart.x + place.x) / 2, (MAP_DATA.userStart.y + place.y) / 2, mapState.minScale * 1.55, true);
    }
    return;
  }
  const jumpPinBtn = e.target.closest("[data-jump-pin]");
  if (jumpPinBtn) {
    const target = placeById(jumpPinBtn.dataset.jumpPin);
    if (target) {
      ensurePlaceVisible(target);
      focusOnPin(target, true, false);
    }
    return;
  }
  const saveMapEvBtn = e.target.closest("[data-save-map-event]");
  if (saveMapEvBtn) {
    const schedId = saveMapEvBtn.dataset.scheduleId;
    const ev = schedId ? eventById(schedId) : null;
    if (ev) {
      if (schedule.includes(ev.id)) {
        schedule = schedule.filter(id => id !== ev.id);
        saveSchedule();
        const place = placeById(mapState.selectedPinId);
        if (place) renderPinModal(place, false);
      } else {
        const conflicts = scheduledOn(ev.day).filter(other => overlaps(ev, other));
        if (conflicts.length === 0) {
          schedule.push(ev.id);
          saveSchedule();
          const place = placeById(mapState.selectedPinId);
          if (place) renderPinModal(place, false);
        } else {
          openConflictModal(ev, conflicts);
        }
      }
    }
    return;
  }

  if (e.target.closest("#nav-banner-toggle")) {
    mapState.navActive = !mapState.navActive;
    if (mapState.navActive) mapState.iconsVisible = true;
    renderMapMarkers();
    renderFilterDrawer();
    renderMapRoute();
    return;
  }
  if (e.target.closest("#nav-banner-close")) {
    mapState.routeTargetId = null;
    mapState.navActive = false;
    renderMapMarkers();
    renderFilterDrawer();
    renderMapRoute();
    return;
  }

  /* Click an event on the calendar */
  const slotEvent = e.target.closest(".slot-event");
  if (slotEvent) {
    const ev = eventById(slotEvent.dataset.eventId);
    if (ev) openEventModal(ev);
    return;
  }

  /* Popup buttons */
  if (e.target.closest("[data-close-modal]")) { closeModals(); return; }

  if (viewing && e.target.closest("#event-delete")) {
    deleteEvent(viewing);
    return;
  }
  if (viewing && e.target.closest("#event-directions")) {
    const ev = viewing;
    closeModals();
    location.hash = `#/map/place/${ev.mapPlaceId}?event=${ev.id}`;
    return;
  }
  if (pending && e.target.closest("#conflict-replace")) {
    const { ev, conflicts } = pending;
    closeModals();
    commitAdd(ev, conflicts);
    return;
  }
  if (pending && e.target.closest("#conflict-keep")) {
    const { ev } = pending;
    closeModals();
    commitAdd(ev, []);
  }
});

document.addEventListener("change", e => {
  const filterCheckbox = e.target.closest("[data-filter-group]");
  if (filterCheckbox) {
    const col = filterCheckbox.dataset.filterGroup;
    const val = filterCheckbox.dataset.filterValue;
    const idx = mapState.checkedBoxes.findIndex(b => b.collection === col && b.category === val);
    if (idx !== -1) mapState.checkedBoxes.splice(idx, 1);
    else mapState.checkedBoxes.push({ collection: col, category: val });
    renderMapMarkers();
    renderFilterDrawer();
  }
});

document.addEventListener("keydown", e => {
  if (e.key === "Escape") { closeModals(); closeFoodFilterMenus(); closeMapOverlays(); }
  if (e.key === "Tab") {
    const modal = document.querySelector(".modal-backdrop.is-open");
    if (!modal) return;
    const focusable = [...modal.querySelectorAll('button:not([disabled]), a[href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])')];
    const first = focusable[0], last = focusable[focusable.length - 1];
    if (!first) return;
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }
});

document.getElementById("login-form").addEventListener("submit", e => {
  e.preventDefault();
  const username = document.getElementById("login-username").value.trim();
  const password = document.getElementById("login-password").value;
  const found = EMPLOYEES.find(x => x.username === username && x.password === password);

  if (found) {
    employee = found;
    location.hash = found.role === "vendor" ? "#/vendor" : "#/employee";   /* renderRoute then clears the form */
  } else {
    setLoginError(true);
    document.getElementById("login-password").value = "";
    document.getElementById("login-username").focus();
  }
});
document.getElementById("forgot-password").addEventListener("click", () => {
  const modal = document.getElementById("forgot-password-modal");
  modal.classList.add("is-open");
  modal.querySelector(".modal-close").focus();
});
document.querySelectorAll("[data-event-search]").forEach(input => input.addEventListener("input", e => {
  eventQuery = e.target.value;
  document.querySelectorAll("[data-event-search]").forEach(other => { other.value = eventQuery; });
  if (currentPage() === "events") buildEvents();
  else buildAddEventList(Number(currentArg()), selectedSlotHour());
}));
document.querySelectorAll("[data-kids-filter]").forEach(input => input.addEventListener("change", e => {
  kidsOnly = e.target.checked;
  document.querySelectorAll("[data-kids-filter]").forEach(other => { other.checked = kidsOnly; });
  if (currentPage() === "events") buildEvents();
  else buildAddEventList(Number(currentArg()), selectedSlotHour());
}));

document.getElementById("emp-events-search").addEventListener("input", e => { empQuery.events = e.target.value; renderEmpEvents(); });
document.getElementById("emp-tickets-search").addEventListener("input", e => { empQuery.tickets = e.target.value; renderEmpTickets(); });
document.getElementById("emp-vendors-search").addEventListener("input", e => { empQuery.vendors = e.target.value; renderEmpVendors(); });

window.addEventListener("hashchange", renderRoute);

document.getElementById("food-search-input").addEventListener("input", e => {
  foodQuery = e.target.value;
  renderFoodSearch();
});

buildNav();
buildEmployeeNav();
buildVendorNav();
initNewEventForm();
initEmpEventPopup();
initEditVendorForm();
initStall();
buildFood();
buildEvents();
buildLiveEvents();
buildAddEventList();
buildMap();
renderRoute();
