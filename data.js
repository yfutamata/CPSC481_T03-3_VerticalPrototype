/* Placeholder data. Replace with real content as each screen gets built. */

const NAV_ITEMS = [
  { id: "map", label: "Map", parts: [
  { src: "images/Navigation_map.svg", active: "black-keep-white" },]},
  { id: "food",     label: "Food",     icon: "images/Navigation_food.svg" },
  { id: "home", label: "Home", frame: { w: 30, h: 28 }, parts: [
    { src: "images/House.svg", active: "black", x: 5,  y: 12, w: 20, h: 15 },
    { src: "images/Roof.svg",  active: "black", x: 0,  y: 0,  w: 30, h: 14 },
    { src: "images/Door.svg",  active: "keep",  x: 12, y: 18, w: 6,  h: 9 },
  ]},
  { id: "schedule", label: "Schedule", parts: [
  { src: "images/Navigation_schedule.svg", active: "black-keep-white" },]},
  { id: "events",   label: "Events",   icon: "images/Navigation_events.svg" },
];

const FOOD_CATEGORIES = [
  { id: "fries",    name: "Fries",    emoji: "🍟" },
  { id: "burgers",  name: "Burgers",  emoji: "🍔" },
  { id: "drinks",   name: "Drinks",   emoji: "🥤" },
  { id: "pizza",    name: "Pizza",    emoji: "🍕" },
  { id: "chicken",  name: "Chicken",  emoji: "🍗" },
  { id: "desserts", name: "Desserts", emoji: "🍰" },
];

const EVENTS = [
  { id: 1, name: "Event 1", category: "Rodeo", place: "Stampede Park" },
  { id: 2, name: "Event 2", category: "Rodeo", place: "Grandstand" },
  { id: 3, name: "Event 3", category: "Rodeo", place: "Afternoon" },
  { id: 4, name: "Event 4", category: "Rodeo", place: "Arena" },
  { id: 5, name: "Event 5", category: "Rodeo", place: "Evening" },
  { id: 6, name: "Event 6", category: "Rodeo", place: "Finals" },
];

const CALENDAR = {
  days: [
    { name: "Mon", date: 13 }, { name: "Tue", date: 14 },
    { name: "Wed", date: 15 }, { name: "Thu", date: 16 },
  ],
  hours: ["10am", "11am", "12pm", "1pm", "2pm", "3pm", "4pm"],
  /* "dayIndex,hourIndex": [colour, optional second colour for a split cell] */
  entries: {
    "0,1": ["#f5d08a", "#8db8ee"],
    "0,2": ["#f08fd6"],
    "1,2": ["#f5d08a"],
    "3,2": ["#f5d08a"],
    "0,3": ["#c9f08a"],
    "1,3": ["#c9f08a"],
    "1,4": ["#f08fd6"],
    "3,4": ["#d6f58a"],
    "3,5": ["#f08fd6", "#eca39a"],
  },
};

const START_HOUR = 10;   /* the first row of the calendar is 10am */

const WED15_EVENTS = [
  { id: "magic-show",             name: "Magic Show",             category: "Show",        emoji: "🎩", day: 15, start: 10, end: 11, colour: "#8db8ee", dateTime: "July 15, 10am-11am", location: "BMO Centre - Stage of Wonders", mapPlaceId: "bmo-centre-stage-of-wonders", fee: "$10"  },
  { id: "motorcycle-performance", name: "Motorcycle Performance", category: "Performance", emoji: "🏍️", day: 15, start: 11, end: 12, colour: "#eca39a", dateTime: "July 15, 11am-12pm", location: "Monster Energy Compound",       mapPlaceId: "monster-energy-compound",     fee: "$5"   },
  { id: "dog-bowl",               name: "Dog Bowl",               category: "Show",        emoji: "🐕", day: 15, start: 11, end: 12, colour: "#f08fd6", dateTime: "July 15, 11am-12pm", location: "Dog Bowl Arena",                mapPlaceId: "dog-bowl-arena-in-community-park-south", fee: "Free" },
  { id: "concert",                name: "Concert",                category: "Music",       emoji: "🎤", day: 15, start: 13, end: 14, colour: "#c9f08a", dateTime: "July 15, 1pm-2pm",   location: "Coca-Cola Stage",               mapPlaceId: "coca-cola-stage",             fee: "Free" },
];

/* ===== Food search ===== */
const FOOD_FILTERS = ["Nut Free"];

/* A filter matches when the item's tags include it. Order here = order on screen. */
const FOOD_ITEMS = [
  { id: "burgers",  name: "Burgers",       emoji: "🍔", tags: ["Main", "Beef", "Quick bite"] },
  { id: "drinks",   name: "Drinks",        emoji: "🥤", tags: ["Beverages", "Cold", "Refreshment"] },
  { id: "tunreef",  name: "Tunreef Foods", shortName: "Tunreef", emoji: "🍟", tags: ["Sides", "Classic", "Nut Free"], photos: ["🍟", "🍔", "🥤"], menu: "images/Food_menu.svg", mapPlaceId: "tunreef-foods" },
  { id: "pizza",    name: "Pizza",         emoji: "🍕", tags: ["Shareable", "Savory", "Crowd favorite"] },
  { id: "chicken",  name: "Chicken",       emoji: "🍗", tags: ["Protein", "Handheld", "Spicy options"] },
  { id: "desserts", name: "Desserts",      emoji: "🍰", tags: ["Sweet", "Treat", "Finisher"] },
];

/* ===== Employee accounts (no real security: this is a prototype) ===== */
const EMPLOYEES = [
  { username: "Bill.Doors", password: "123D00rs", firstName: "Bill" },
];

/* Placeholders: the 3rd and 4th events (and their text and times) are made up so the page
   has enough content to scroll. Replace them with your real wording. */
const EMPLOYEE_EVENTS = [
  { id: "kickoff-parade", title: "Stampede Kickoff Parade",
    description: "Join the opening procession through downtown Calgary featuring floats, marching bands, and community groups.",
    time: "9:00 AM — 12:00 PM" },
  { id: "rodeo-finals", title: "Rodeo Finals",
    description: "Watch the top riders and ropers compete for the championship buckle in the evening rodeo performance.",
    time: "1:30 PM — 4:30 PM" },
  { id: "grandstand-show", title: "Evening Grandstand Show",
    description: "Description coming soon.",
    time: "7:00 PM — 9:00 PM" },
  { id: "fireworks-finale", title: "Fireworks Finale",
    description: "Description coming soon.",
    time: "9:30 PM — 10:00 PM" },
];

/* Employee bottom navigation. Home and Events reuse your existing icons.
   Vendors and Tickets are simple stand-in icons: send me your Figma SVGs to replace them. */
const EMPLOYEE_NAV_ITEMS = [
  NAV_ITEMS.find(n => n.id === "home"),
  NAV_ITEMS.find(n => n.id === "events"),
  { id: "vendors", label: "Vendors",
    svg: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill-rule="evenodd" d="M3 4h18l1 5H2l1-5zM4 11h16v9H4v-9zm5 3v6h6v-6H9z"/></svg>' },
  { id: "tickets", label: "Tickets",
    svg: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6h18v4a2 2 0 100 4v4H3v-4a2 2 0 100-4V6z"/></svg>' },
];