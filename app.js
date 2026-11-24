/* ===== Icons (simple stand-ins; swap for your Figma exports in /assets later) ===== */
const ICONS = {
  search:   '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><circle cx="10" cy="10" r="6.5"/><path d="M15 15l6 6"/></svg>',
};

/* ===== Top bar content per page ===== */
const TOPBAR = {
  home: () => `
  <button class="employee-login" type="button" data-go="login">employee<br>login</button>
  <button class="icon-btn" type="button" data-go="settings" aria-label="Settings">
    <img src="images/Settings.svg" alt="" width="30" height="30">
  </button>`,
  food:   () => `<button class="icon-btn" type="button" data-go="food/search" aria-label="Search food">${ICONS.search}</button>`,
  "food-search": () => "",
  events: () => `<button class="icon-btn" type="button" aria-label="Search events">${ICONS.search}</button>`,
  "add-event": () => `<button class="icon-btn" type="button" aria-label="Search events">${ICONS.search}</button>`,
  schedule: () => "",
  map:      () => "",
};

/* ===== Build the screens from data ===== */
function buildNav() {
  const nav = document.getElementById("bottom-nav");
  nav.innerHTML = NAV_ITEMS.map(item => {
    const parts = item.parts || [{ src: item.icon, active: "black" }];
    const layers = parts.map(p => {
      const cls = p.active === "keep" ? "" : `to-${p.active}`;
      const f = item.frame;
      const pos = f
      ? `style="inset:auto;left:${p.x / f.w * 100}%;top:${p.y / f.h * 100}%;width:${p.w / f.w * 100}%;height:${p.h / f.h * 100}%"`
    : "";
  return `<img class="icon-part ${cls}" src="${p.src}" alt="" ${pos}>`;
}).join("");
    return `
      <a class="nav-item" href="#/${item.id}" data-nav="${item.id}">
        <span class="nav-icon">${layers}</span>
        <span class="nav-label">${item.label}</span>
      </a>`;
  }).join("");
}

function buildFood() {
  document.getElementById("category-grid").innerHTML = FOOD_CATEGORIES.map(c => `
    <button class="category-card" type="button" data-category="${c.id}">
      <span class="emoji" aria-hidden="true">${c.emoji}</span>${c.name}
    </button>`).join("");
}

function buildEvents() {
  document.getElementById("event-list").innerHTML = EVENTS.map(e => `
    <li>
      <button class="event-card" type="button" data-event="${e.id}">
        <span class="event-thumb" aria-hidden="true">🐎</span>
        <span class="event-text"><strong>${e.name}</strong><span>${e.category} • ${e.place}</span></span>
      </button>
    </li>`).join("");
}

function buildAddEventList() {
  document.getElementById("add-event-list").innerHTML = WED15_EVENTS.map(e => `
    <li>
      <button class="event-card" type="button" data-event="${e.id}" data-go="schedule/15/add/${e.id}">
        <span class="event-thumb" aria-hidden="true">${e.emoji}</span>
        <span class="event-text"><strong>${e.name}</strong><span>${e.category} • ${e.location || "Location TBD"}</span></span>
      </button>
    </li>`).join("");
}

function buildEventDetail(ev) {
  const tile = `<span class="detail-img">${ev.emoji}</span>`;
  document.getElementById("event-detail").innerHTML = `
    <div class="detail-body">
      <div class="detail-images" aria-hidden="true">${tile}${tile}${tile}</div>
      <p class="detail-field"><span class="detail-label">Date and time:</span> ${ev.dateTime}</p>
      <p class="detail-field"><span class="detail-label">Location:</span> ${ev.location}</p>
      <p class="detail-field"><span class="detail-label">Entry Fee:</span> ${ev.fee}</p>
    </div>
    <div class="detail-actions">
      <button class="detail-btn" type="button" data-action="directions">Get Directions</button>
      <button class="detail-btn" type="button" data-action="add-to-schedule">Add to Schedule</button>
    </div>`;
}

/* ===== Schedule: the list of added event ids, saved in localStorage ===== */
const SCHEDULE_KEY = "stampede-schedule";

function loadSchedule() {
  try {
    const saved = JSON.parse(localStorage.getItem(SCHEDULE_KEY));
    return Array.isArray(saved) ? saved.filter(id => WED15_EVENTS.some(e => e.id === id)) : [];
  } catch {
    return [];
  }
}
function saveSchedule() {
  try { localStorage.setItem(SCHEDULE_KEY, JSON.stringify(schedule)); } catch {}
}

let schedule = loadSchedule();

const eventById = id => WED15_EVENTS.find(e => e.id === id);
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
  schedule = schedule.filter(id => !toRemove.some(o => o.id === id));
  schedule.push(ev.id);
  saveSchedule();
  location.hash = `#/schedule/${ev.day}`;
}

/* ===== Popups ===== */
let pending = null;   /* { ev, conflicts } while the conflict popup is open */
let viewing = null;   /* the event shown in the event popup */

function openConflictModal(ev, conflicts) {
  pending = { ev, conflicts };
  const names = conflicts.map(c => c.name).join(" and ");
  document.getElementById("conflict-text").textContent =
    `${ev.name}'s time conflicts with ${names}, replace ${names} with ${ev.name}?`;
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
}

function deleteEvent(ev) {
  schedule = schedule.filter(id => id !== ev.id);
  saveSchedule();
  renderRoute();   /* closes the popup and redraws the calendar */
}

/* Hard-stop gradient so 2+ events in one cell show side by side */
function fillStyle(colours) {
  if (!colours || colours.length === 0) return "";
  if (colours.length === 1) return `background:${colours[0]}`;
  const n = colours.length;
  const stops = colours.map((c, i) => `${c} ${i * 100 / n}% ${(i + 1) * 100 / n}%`).join(",");
  return `background:linear-gradient(to right,${stops})`;
}

/* The coloured, clickable blocks for events in one cell */
function eventBlocks(events, showNames) {
  return `<div class="slot-events">${events.map(ev =>
    `<button class="slot-event" type="button" data-event-id="${ev.id}" ` +
    `aria-label="${ev.name}, ${ev.dateTime}" style="background:${ev.colour}">` +
    `${showNames ? ev.name : ""}</button>`).join("")}</div>`;
}

function buildCalendar(selectedDay = null) {
  const { days, hours, entries } = CALENDAR;

  const head = `<thead><tr><th class="corner" scope="col">C<br>S</th>${
    days.map(d => {
      const selected = d.date === selectedDay;
      return `<th scope="col"${selected ? ' class="is-selected"' : ""}>` +
        `<button class="day-btn" type="button" data-day="${d.date}"${selected ? ' aria-current="date"' : ""}>` +
        `${d.name}<small>${d.date}</small></button></th>`;
    }).join("")}</tr></thead>`;

  let body;
  if (selectedDay === null) {
    /* Full view: all days side by side. Added events are colour blocks (names don't fit). */
    body = hours.map((h, hi) => `<tr><td class="hour">${h}</td>${
      days.map((d, di) => {
        const hour = START_HOUR + hi;
        const here = scheduledOn(d.date).filter(ev => ev.start <= hour && hour < ev.end);
        if (here.length) return `<td class="slot">${eventBlocks(here, false)}</td>`;
        return `<td class="slot" style="${fillStyle(entries[`${di},${hi}`])}"></td>`;
      }).join("")}</tr>`).join("");
  } else {
    /* Day view: one wide slot per hour, with the event names inside */
    body = hours.map((h, hi) => {
      const hour = START_HOUR + hi;
      const here = scheduledOn(selectedDay).filter(ev => ev.start <= hour && hour < ev.end);
      return `<tr><td class="hour">${h}</td>` +
        `<td class="slot" colspan="${days.length}" data-day="${selectedDay}" data-hour="${hour}">` +
        (here.length ? eventBlocks(here, true) : "") +
        `</td></tr>`;
    }).join("");
  }

  document.getElementById("calendar").innerHTML = head + `<tbody>${body}</tbody>`;
}

/* The map image, plus a "route" group (cone, dotted route, blue dot, pin) that is only
   visible on the /map/tunreef/vendor and /map/tunreef/menu pages.
   Coordinate space is 293 x 523 (the size of the map area in Figma). */
function buildMap() {
  document.getElementById("map-view").innerHTML = `
    <svg viewBox="0 0 293 523" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <image href="images/Map_image.svg" x="0" y="0" width="293" height="523" preserveAspectRatio="xMidYMid slice"/>

      <g class="map-route">
        <!-- heading cone -->
        <path d="M55 162 L55 125 A37 37 0 0 1 92 162 Z" fill="#8db8ee" fill-opacity="0.75"/>

        <!-- dotted walking route -->
        <path d="M55 162 Q 120 172 186 190" fill="none" stroke="#1f46f0" stroke-width="4"
              stroke-dasharray="0.1 8" stroke-linecap="round"/>

        <!-- current location -->
        <circle cx="55" cy="162" r="7" fill="#1f46f0" stroke="#fff" stroke-width="2"/>

        <!-- destination pin -->
        <path d="M195 204 c0 0 -13 -13 -13 -23 a13 13 0 0 1 26 0 c0 10 -13 23 -13 23z" fill="#d93a2f"/>
        <circle cx="195" cy="181" r="4" fill="#fff"/>
      </g>
    </svg>`;
}

/* ===== Food search ===== */
let foodQuery = "";
let foodFilters = [];   /* active filters, e.g. ["Nut Free"] */

function matchesFood(item) {
  const q = foodQuery.trim().toLowerCase();
  const text = [item.name, ...item.tags].join(" ").toLowerCase();
  return (!q || text.includes(q)) && foodFilters.every(f => item.tags.includes(f));
}

function toggleFoodFilter(filter) {
  foodFilters = foodFilters.includes(filter)
    ? foodFilters.filter(f => f !== filter)
    : [...foodFilters, filter];
  renderFoodSearch();
}

function setFilterMenu(open) {
  document.getElementById("filter-dropdown").hidden = !open;
  document.getElementById("filter-toggle").setAttribute("aria-expanded", String(open));
}

function renderFoodSearch() {
  document.getElementById("applied-chips").innerHTML = foodFilters.length
    ? foodFilters.map(f => `
        <button class="chip" type="button" data-remove-filter="${f}" aria-label="Remove ${f} filter">
          <span aria-hidden="true">✕</span> ${f}
        </button>`).join("")
    : `<span class="muted">None</span>`;

  document.getElementById("filter-dropdown").innerHTML = FOOD_FILTERS.map(f => {
    const on = foodFilters.includes(f);
    return `<li><button class="filter-option" type="button" data-toggle-filter="${f}" aria-pressed="${on}">
      <span class="check" aria-hidden="true">${on ? "✓" : ""}</span>${f}</button></li>`;
  }).join("");

  const items = FOOD_ITEMS.filter(matchesFood);
  document.getElementById("food-list").innerHTML = items.length
      ? items.map(i => `
        <li>
          <button class="event-card" type="button" ${i.photos ? `data-go="food/search/${i.id}"` : ""}>
            <span class="event-thumb" aria-hidden="true">${i.emoji}</span>
            <span class="event-text"><strong>${i.name}</strong><span>${i.tags.join(" • ")}</span></span>
          </button>
        </li>`).join("")
    : `<li class="empty-state">No items match your search.</li>`;
}

function buildVendorPage(v) {
  document.getElementById("vendor-body").innerHTML = `
    <div class="vendor-photos">
      ${v.photos.map(p => `<span class="vendor-photo" aria-hidden="true">${p}</span>`).join("")}
    </div>
    <div class="vendor-buttons">
      <button class="grey-btn" type="button" data-action="more-photos">See more Photos</button>
      <button class="grey-btn" type="button" data-go="food/search/${v.id}/menu">Checkout Menu</button>
    </div>
    <img class="vendor-featured" src="images/Featured_items.svg"
         alt="Featured items: Loaded fries, Allerton Poutine, Stampede milkshake, Tomato Burger. Prices not yet listed.">
    <button class="get-directions-btn" type="button" data-go="map/${v.id}/vendor">Get Directions</button>`;
}

function buildMenuPage(v) {
  document.getElementById("menu-body").innerHTML = `
    <img class="menu-img" src="${v.menu}"
         alt="${v.shortName}'s menu. Loaded fries and other items, prices not yet listed. All items are nut free.">
    <button class="get-directions-btn" type="button" data-go="map/${v.id}/menu">Get Directions</button>`;
}

/* ===== Navigation (hash-based so the browser back button works) ===== */
const SUBPAGES = { login: "Employee Login", settings: "Settings" };
const PAGES = [...NAV_ITEMS.map(n => n.id), ...Object.keys(SUBPAGES)];
const DEFAULT_PAGE = "home";

/* The route is split on "/": #/schedule/15/add/magic-show -> ["schedule","15","add","magic-show"] */
function routeParts() {
  return location.hash.replace(/^#\//, "").split("/");
}
function currentPage() {
  const id = routeParts()[0];
  return PAGES.includes(id) ? id : DEFAULT_PAGE;
}
function currentArg()  { return routeParts()[1] || null; }
function currentSub()  { return routeParts()[2] || null; }
function currentItem() { return routeParts()[3] || null; }

const DAY_VIEW_DAYS = ["15"];   /* only Wednesday 15 has a day view so far */

function showPage(id, arg = null, sub = null, item = null) {
  const isSub  = id in SUBPAGES;
  const day    = (id === "schedule" && DAY_VIEW_DAYS.includes(arg)) ? Number(arg) : null;
  const adding = day !== null && sub === "add";
  const ev     = (adding && item) ? (WED15_EVENTS.find(e => e.id === item) || null) : null;
  const detail = ev !== null;
  const foodSearch = id === "food" && arg === "search";
  const vendor = (foodSearch && sub) ? (FOOD_ITEMS.find(i => i.id === sub && i.photos) || null) : null;
  const mapVendor = (id === "map" && (sub === "vendor" || sub === "menu")) ? (FOOD_ITEMS.find(i => i.id === arg && i.photos) || null) : null;
  const view   = detail ? "event-detail" : adding ? "add-event" : vendor ? (item === "menu" ? "food-menu" : "food-vendor") : foodSearch ? "food-search" : id;   /* which <section> is shown */

  const app = document.querySelector(".app");
  app.classList.toggle("is-subpage", isSub);
  app.classList.toggle("is-dayview", day !== null);
  app.classList.toggle("is-adding", adding && !detail);
  app.classList.toggle("is-detail", detail);
  app.classList.toggle("is-vendor", view === "food-search" || view === "food-vendor" || view === "food-menu" || mapVendor !== null);
  app.classList.toggle("is-route", mapVendor !== null);

  /* Where the back arrow goes */
  const back = document.querySelector(".back-btn");
  if (isSub) {
    back.dataset.go = "home";
    back.setAttribute("aria-label", "Back to home");
  } else if (mapVendor) {
    back.dataset.go = sub === "menu" ? `food/search/${mapVendor.id}/menu` : `food/search/${mapVendor.id}`;
    back.setAttribute("aria-label", sub === "menu" ? "Back to menu" : "Back to vendor page");
  } else if (view === "food-menu") {
    back.dataset.go = `food/search/${vendor.id}`;
    back.setAttribute("aria-label", "Back to vendor page");
  } else if (view === "food-vendor") {
    back.dataset.go = "food/search";
    back.setAttribute("aria-label", "Back to food search");
  } else if (view === "food-search") {
    back.dataset.go = "food";
    back.setAttribute("aria-label", "Back to food categories");
  } else if (detail) {
    back.dataset.go = `schedule/${day}/add`;
    back.setAttribute("aria-label", "Back to the event list");
  } else if (adding) {
    back.dataset.go = `schedule/${day}`;
    back.setAttribute("aria-label", "Back to the day schedule");
  } else {
    back.dataset.go = "schedule";
    back.setAttribute("aria-label", "Back to full schedule");
  }

  document.getElementById("topbar-title").textContent =
    isSub ? SUBPAGES[id] : detail ? ev.name : view === "food-menu" ? `${vendor.shortName}'s Menu` : vendor ? vendor.name : "";

  if (view === "schedule") buildCalendar(day);
  if (detail) buildEventDetail(ev);
  if (view === "food-search") renderFoodSearch();
  if (view === "food-vendor") buildVendorPage(vendor);
  if (view === "food-menu") buildMenuPage(vendor);

  document.querySelectorAll(".page").forEach(p => p.classList.toggle("is-active", p.dataset.page === view));
  document.querySelectorAll(".nav-item").forEach(a => {
    if (a.dataset.nav === id) a.setAttribute("aria-current", "page");   /* Schedule stays highlighted */
    else a.removeAttribute("aria-current");
  });
  document.getElementById("topbar-actions").innerHTML = TOPBAR[view] ? TOPBAR[view]() : "";
  document.querySelector(`.page[data-page="${view}"]`).scrollTop = 0;
}

function renderRoute() {
  closeModals();
  setFilterMenu(false);
  showPage(currentPage(), currentArg(), currentSub(), currentItem());
}

document.addEventListener("click", e => {
  const go = e.target.closest("[data-go]");
  if (go) { location.hash = "#/" + go.dataset.go; return; }

  if (e.target.closest("#filter-toggle")) {
    setFilterMenu(document.getElementById("filter-dropdown").hidden);
    return;
  }
  const filterOption = e.target.closest("[data-toggle-filter]");
  if (filterOption) {
    toggleFoodFilter(filterOption.dataset.toggleFilter);
    setFilterMenu(false);
    return;
  }
  const removeChip = e.target.closest("[data-remove-filter]");
  if (removeChip) {
    toggleFoodFilter(removeChip.dataset.removeFilter);
    return;
  }
  if (!e.target.closest(".filter-menu")) setFilterMenu(false);   /* a click elsewhere closes the dropdown */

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

document.addEventListener("keydown", e => {
  if (e.key === "Escape") { closeModals(); setFilterMenu(false); }
});

/* Login form: no real login yet, so just stop the page from reloading. */
document.getElementById("login-form").addEventListener("submit", e => e.preventDefault());

window.addEventListener("hashchange", renderRoute);

document.getElementById("food-search-input").addEventListener("input", e => {
  foodQuery = e.target.value;
  renderFoodSearch();
});

buildNav();
buildFood();
buildEvents();
buildAddEventList();
buildMap();
renderRoute();
