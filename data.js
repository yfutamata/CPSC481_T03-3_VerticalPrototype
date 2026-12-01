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
  { id: "barbecue", name: "Barbecue", emoji: "🍖" },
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
  // Ten prototype dates, preserving the July 15 walkthrough (not official festival dates).
  days: [
    { name: "Fri", date: 10 }, { name: "Sat", date: 11 },
    { name: "Sun", date: 12 }, { name: "Mon", date: 13 },
    { name: "Tue", date: 14 }, { name: "Wed", date: 15 },
    { name: "Thu", date: 16 }, { name: "Fri", date: 17 },
    { name: "Sat", date: 18 }, { name: "Sun", date: 19 },
  ],
  hours: ["9am", "10am", "11am", "12pm", "1pm", "2pm", "3pm", "4pm"],
};

const START_HOUR = 9;

const WED15_EVENTS = [
  { id: "magic-show",             name: "Magic Show",             category: "Show",        emoji: "🎩", day: 15, start: 10, end: 11, colour: "#8db8ee", dateTime: "July 15, 10am-11am", location: "BMO Centre - Stage of Wonders", mapPlaceId: "bmo-centre-stage-of-wonders", fee: "$10"  },
  { id: "motorcycle-performance", name: "Motorcycle Performance", category: "Performance", emoji: "🏍️", day: 15, start: 11, end: 12, colour: "#eca39a", dateTime: "July 15, 11am-12pm", location: "Monster Energy Compound",       mapPlaceId: "monster-energy-compound",     fee: "$5"   },
  { id: "dog-bowl",               name: "Dog Bowl",               category: "Show",        emoji: "🐕", day: 15, start: 11, end: 12, colour: "#f08fd6", dateTime: "July 15, 11am-12pm", location: "Dog Bowl Arena",                mapPlaceId: "dog-bowl-arena-in-community-park-south", fee: "Free" },
  { id: "concert",                name: "Concert",                category: "Music",       emoji: "🎤", day: 15, start: 13, end: 14, colour: "#c9f08a", dateTime: "July 15, 1pm-2pm",   location: "Coca-Cola Stage",               mapPlaceId: "coca-cola-stage",             fee: "Free" },
  { id: "dog-bowl-afternoon", name: "Dog Bowl", category: "Show", emoji: "🐕", day: 15, start: 15.5, end: 16.5, colour: "#f08fd6", dateTime: "July 15, 3:30pm-4:30pm", location: "Dog Bowl Arena", mapPlaceId: "dog-bowl-arena-in-community-park-south", fee: "Free", kidFriendly: true },
  { id: "dino-stomp-showdown", name: "Dino Stomp Showdown", category: "Kids show", emoji: "🦖", day: 15, start: 12, end: 13, colour: "#f5d08a", dateTime: "July 15, 12pm-1pm", location: "BMO Centre", mapPlaceId: "bmo-centre", fee: "Free", kidFriendly: true },
  ...Array.from({ length: 8 }, (_, i) => ({ id: `great-funtier-${9 + i}`, name: "The Great FUNtier", category: "Kids activities", emoji: "🎠", day: 15, start: 9 + i, end: 10 + i, colour: "#d6f58a", location: "Midway Rides & Games", mapPlaceId: "midway-rides-games", fee: "Free", kidFriendly: true, openingHours: "Open 9am–5pm. Choose a one-hour visit." })),
];

/* Prototype showings recur on each displayed day; Wednesday IDs stay compatible with map links. */
const SCHEDULE_EVENTS = CALENDAR.days.flatMap(({ date }) => WED15_EVENTS.map(ev => ({
  ...ev,
  id: date === 15 ? ev.id : `${ev.id}-${date}`,
  day: date,
  kidFriendly: ev.kidFriendly || ev.id === "magic-show" || ev.id === "dog-bowl",
  dateTime: `July ${date}, ${formatHour(ev.start)}–${formatHour(ev.end)}`,
})));

function formatHour(hour) {
  const whole = Math.floor(hour);
  const minutes = Math.round((hour - whole) * 60);
  return `${whole % 12 || 12}${minutes ? `:${String(minutes).padStart(2, "0")}` : ""}${whole < 12 ? "am" : "pm"}`;
}

/* Real, removable sample appointments replace the old painted calendar cells. */
const DEFAULT_SCHEDULE = [
  "magic-show-13", "dog-bowl-13", "motorcycle-performance-13", "concert-13",
  "dino-stomp-showdown-14", "great-funtier-14-14", "concert-14",
  "magic-show", "motorcycle-performance", "concert",
  "dino-stomp-showdown-16", "great-funtier-14-16", "dog-bowl-afternoon-16",
];

/* ===== Food search ===== */
const FOOD_FILTERS = ["Nut Free", "Vegetarian", "Vegan", "Gluten Free"];

/* Sample vendors for the food prototype. Filters match the vendor tags. */
const FOOD_ITEMS = [
  { id: "tunreef",        name: "Tunreef Foods",       shortName: "Tunreef",       category: "fries",    emoji: "🍟", tags: ["Sides", "Classic", "Nut Free"], photos: ["🍟", "🍔", "🥤"], menu: "images/Food_menu.svg", mapPlaceId: "tunreef-foods" },
  { id: "big-ts-barbeque", name: "Big T's Barbecue", shortName: "Big T's", category: "barbecue", emoji: "🍖", tags: ["BBQ", "Brisket", "Pulled pork", "Midway"], vendorManaged: true, mapPlaceId: "big-ts-barbeque" },
  { id: "golden-fries",   name: "Golden Kettle Fries", category: "fries",    emoji: "🍟", tags: ["Sides", "Nut Free", "Vegan"] },
  { id: "prairie-burger", name: "Prairie Burger Co.",  category: "burgers",  emoji: "🍔", tags: ["Beef", "Quick bite"] },
  { id: "garden-stack",   name: "Garden Stack",        category: "burgers",  emoji: "🍔", tags: ["Vegetarian", "Vegan", "Gluten Free"] },
  { id: "stampede-lemonade", name: "Stampede Lemonade", category: "drinks", emoji: "🥤", tags: ["Beverages", "Nut Free", "Vegan", "Gluten Free"] },
  { id: "prairie-cold-brew", name: "Prairie Cold Brew", category: "drinks", emoji: "🥤", tags: ["Beverages", "Vegetarian", "Gluten Free"] },
  { id: "pizza-wheel",   name: "Pizza Wheel",          category: "pizza",    emoji: "🍕", tags: ["Shareable", "Nut Free", "Vegetarian"] },
  { id: "veggie-patch",  name: "Veggie Patch Pizza",   category: "pizza",    emoji: "🍕", tags: ["Vegan", "Vegetarian"] },
  { id: "rodeo-chicken", name: "Rodeo Chicken Shack",  category: "chicken",  emoji: "🍗", tags: ["Handheld", "Nut Free", "Gluten Free"] },
  { id: "spicy-bird",    name: "The Spicy Bird",       category: "chicken",  emoji: "🍗", tags: ["Handheld", "Spicy options"] },
  { id: "sugar-wheel",   name: "Sugar Wheel Sweets",   category: "desserts", emoji: "🍰", tags: ["Sweet", "Vegetarian", "Nut Free"] },
  { id: "fruit-cups",    name: "Fresh Fruit Cups",     category: "desserts", emoji: "🍰", tags: ["Vegan", "Vegetarian", "Gluten Free"] },
];

const FEATURED_ITEMS = [
  { name: "Loaded fries", price: "$9.50" },
  { name: "Allerton Poutine", price: "$11.00" },
  { name: "Stampede milkshake", price: "$7.00" },
  { name: "Tomato Burger", price: "$10.00" },
];

/* ===== Employee accounts (no real security: this is a prototype) ===== */
const EMPLOYEES = [
  { username: "Bill.Doors", password: "123D00rs", firstName: "Bill" },
  { username: "Carl.Gary",  password: "Gary321",  firstName: "Carl", role: "vendor" },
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

const EMP_EVENTS = [
  { id: "magic-show", title: "Magic Show",
    description: "Join the opening procession through downtown Calgary featuring floats, marching bands, and community groups.",
    location: "BMO Centre - Stage of Wonders",
    showings: [{ date: "07/15/2027", start: "10:00 AM", end: "11:00 AM" }],
    images: [] },
  { id: "concert", title: "Concert",
    description: "Watch the top riders and ropers compete for the championship buckle in the evening rodeo performance.",
    location: "Coca-Cola Stage",
    showings: [{ date: "07/15/2027", start: "1:00 PM", end: "2:00 PM" }],
    images: [] },
  { id: "motorcycle-performance", title: "Motorcycle Performance",
    description: "Description coming soon.",
    location: "Monster Energy Compound",
    showings: [{ date: "07/15/2027", start: "11:00 AM", end: "12:00 PM" }],
    images: [] },
  { id: "dog-bowl", title: "Dog Bowl",
    description: "Description coming soon.",
    location: "Dog Bowl Arena",
    showings: [
      { date: "07/15/2027", start: "11:00 AM", end: "12:00 PM" },
      { date: "07/15/2027", start: "3:30 PM", end: "4:30 PM" },
    ],
    images: [] },
];

const EMP_TICKETS = [
  { id: "bundle-10", name: "$10 Bundle", tickets: 14 },
  { id: "bundle-30", name: "$30 Bundle", tickets: 58 },
  { id: "bundle-60", name: "$60 Bundle", tickets: 136 },
];

const EMP_VENDORS = [
  { id: "big-ts-barbeque", name: "Big T's barbeque",
    description: "Slow-smoked brisket, pulled pork and classic barbeque sides.",
    location: "Midway • Stall M12",
    menu: [
      { id: "brisket-sandwich",      name: "Brisket sandwich",      price: "$16.00" },
      { id: "pulled-pork-sandwich",  name: "Pulled pork sandwich",  price: "$14.00" },
    ] },
  { id: "prairie-lemonade", name: "Prairie Lemonade",
    description: "Fresh lemonade & iced drinks",
    location: "Midway • Stall M18",
    menu: [
      { id: "classic-lemonade",      name: "Classic lemonade",      price: "$6.00" },
      { id: "strawberry-iced-tea",   name: "Strawberry iced tea",   price: "$6.50" },
    ] },
  { id: "trailside-tacos", name: "Trailside Tacos",
    description: "Tacos, bowls & fresh salsa",
    location: "Food Row • Stall F04",
    menu: [
      { id: "street-tacos",          name: "Street tacos (3)",      price: "$12.00" },
      { id: "burrito-bowl",          name: "Burrito bowl",          price: "$13.50" },
    ] },
  { id: "sweet-frontier", name: "Sweet Frontier",
    description: "Mini doughnuts & sweet treats",
    location: "Food Row • Stall F09",
    menu: [
      { id: "mini-doughnuts",        name: "Mini doughnuts (12)",   price: "$9.00" },
      { id: "cinnamon-churros",      name: "Cinnamon sugar churros", price: "$8.00" },
    ] },
];

/* ===== Vendor stall ===== */
/* Fake photos for the prototype. The popup on the Edit stall page offers these. */
const STALL_PHOTOS = [
  { emoji: "T", name: "Big T's logo" },
  { emoji: "🥩", name: "Cut of meat" },
  { emoji: "🍔", name: "Hamburger" },
  { emoji: "🌭", name: "Hot dog" },
  { emoji: "🍟", name: "Fries" },
  { emoji: "🍗", name: "Chicken leg" },
  { emoji: "🍖", name: "Meat on the bone" },
  { emoji: "🥓", name: "Bacon" },
  { emoji: "🌽", name: "Corn on the cob" },
];

/* Vendor bottom navigation: Home and Edit stall */
const VENDOR_NAV_ITEMS = [
  NAV_ITEMS.find(n => n.id === "home"),
  { id: "edit", label: "Edit stall",
    svg: '<svg viewBox="0 0 24 24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 4H5a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h13a2 2 0 0 0 2-2v-6"/><path d="M17.5 2.5a2.1 2.1 0 0 1 3 3L12 14l-4 1 1-4 8.5-8.5z"/></svg>' },
];