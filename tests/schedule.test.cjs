const { test } = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const vm = require('node:vm');

const appSource = readFileSync(join(__dirname, '..', 'app.js'), 'utf8');

function extractAppFunction(name, endMarker) {
  const start = appSource.indexOf(`function ${name}(`);
  const end = appSource.indexOf(endMarker, start);
  assert.notEqual(start, -1, `${name} should exist`);
  assert.notEqual(end, -1, `end marker for ${name} should exist`);
  return appSource.slice(start, end);
}

function fixture(saved = null) {
  const context = vm.createContext({
    localStorage: { getItem: () => saved, setItem() {} },
  });
  const read = name => readFileSync(join(__dirname, '..', name), 'utf8');
  vm.runInContext(read('data.js'), context);
  // Calendar helpers have no browser dependencies; stop before map initialization.
  vm.runInContext(read('app.js').split('/* ===== Interactive Calgary Stampede Park Map')[0], context);
  const navigation = read('app.js');
  vm.runInContext(navigation.slice(navigation.indexOf('const DAY_VIEW_DAYS'), navigation.indexOf('function selectedSlotHour')), context);
  vm.runInContext(read('map-data.js'), context);
  return expression => vm.runInContext(expression, context);
}

test('every displayed day has showings and every default appointment resolves', () => {
  const run = fixture();
  assert.equal(run('CALENDAR.days.every(d => SCHEDULE_EVENTS.some(ev => ev.day === d.date))'), true);
  assert.equal(run('DEFAULT_SCHEDULE.every(id => !!eventById(id))'), true);
  assert.equal(run('new Set(SCHEDULE_EVENTS.map(ev => ev.id)).size === SCHEDULE_EVENTS.length'), true);
  assert.equal(run('SCHEDULE_EVENTS.every(ev => MAP_DATA.places.some(p => p.id === ev.mapPlaceId))'), true);
});

test("Big T's Barbecue is represented as a food venue on the map", () => {
  const run = fixture();
  assert.equal(run('MAP_DATA.places.filter(p => p.id === "big-ts-barbeque").length'), 1);
  assert.equal(run('MAP_DATA.places.find(p => p.id === "big-ts-barbeque").title'), "Big T's Barbecue");
  assert.equal(run('["Food & Drinks", "Venue"].every(type => MAP_DATA.places.find(p => p.id === "big-ts-barbeque").placeTypes.includes(type))'), true);
  assert.equal(run('MAP_DATA.places.find(p => p.id === "big-ts-barbeque").categories.includes("Food & Drinks")'), true);
  assert.equal(run('MAP_DATA.places.find(p => p.id === "big-ts-barbeque").details.vendorId'), "big-ts-barbeque");
});

test('live event cards link to their venue and request its event popup', () => {
  const list = { innerHTML: '' };
  const context = vm.createContext({
    MAP_DATA: {
      places: [{
        id: 'rodeo-ground',
        title: 'Rodeo Grounds',
        events: [{
          id: 'stampede-rodeo',
          title: 'Stampede Rodeo',
          time: '1:00 PM',
          category: 'Rodeo',
        }],
      }],
    },
    document: { getElementById: () => list },
  });
  vm.runInContext(extractAppFunction('buildLiveEvents', 'function buildEvents()'), context);
  vm.runInContext('buildLiveEvents()', context);

  assert.match(list.innerHTML, /href="#\/map\/place\/rodeo-ground\?event=stampede-rodeo&amp;popup=event"/);
  assert.match(list.innerHTML, /Stampede Rodeo/);
  assert.match(list.innerHTML, /Rodeo Grounds/);
});

test('map event routes open the venue popup only when requested', () => {
  const place = { id: 'rodeo-ground', x: 0.6, y: 0.4 };
  const calls = [];
  const context = vm.createContext({
    mapState: { minScale: 1 },
    MAP_DATA: { userStart: { x: 0.2, y: 0.8 } },
    updateScaleBounds() {},
    placeById: () => place,
    renderMapMarkers() {},
    renderMapRoute() {},
    ensurePlaceVisible: target => calls.push(['ensurePlaceVisible', target.id]),
    focusOnPin: (...args) => calls.push(['focusOnPin', ...args.slice(1)]),
    centerMapOn: (...args) => calls.push(['centerMapOn', ...args]),
  });
  vm.runInContext(extractAppFunction('onMapPageShown', '/* ===== Food search ===== */'), context);

  vm.runInContext('onMapPageShown(null, null, "rodeo-ground", true)', context);
  assert.deepEqual(calls, [
    ['ensurePlaceVisible', 'rodeo-ground'],
    ['focusOnPin', true, true],
  ]);

  calls.length = 0;
  vm.runInContext('onMapPageShown(null, null, "rodeo-ground")', context);
  assert.equal(calls[0][0], 'centerMapOn');
});

test("Big T's Barbecue is listed under a food category with searchable menu terms", () => {
  const run = fixture();
  assert.equal(run('FOOD_CATEGORIES.some(category => category.id === "barbecue")'), true);
  assert.equal(run('FOOD_ITEMS.filter(item => item.id === "big-ts-barbeque").length'), 1);
  assert.equal(run('FOOD_ITEMS.find(item => item.id === "big-ts-barbeque").category'), "barbecue");
  assert.equal(run('FOOD_ITEMS.find(item => item.id === "big-ts-barbeque").vendorManaged'), true);
  assert.equal(run('FOOD_ITEMS.find(item => item.id === "big-ts-barbeque").mapPlaceId'), "big-ts-barbeque");
  assert.equal(run(`["Big T's Barbecue", "BBQ", "Brisket", "Pulled pork"].every(term => { const item = FOOD_ITEMS.find(food => food.id === "big-ts-barbeque"); return [item.name, ...item.tags].some(text => text.toLowerCase().includes(term.toLowerCase())); })`), true);
});

test('storage preserves an empty schedule and removes duplicate or unknown IDs', () => {
  assert.equal(fixture('[]')('schedule.length'), 0);
  assert.equal(fixture('["magic-show","magic-show","unknown"]')('schedule.join(",")'), 'magic-show');
  assert.equal(fixture('{broken')('schedule.length === DEFAULT_SCHEDULE.length'), true);
});

test('touching showings are not conflicts; simultaneous showings are', () => {
  const run = fixture();
  assert.equal(run('overlaps(eventById("magic-show"), eventById("motorcycle-performance"))'), false);
  assert.equal(run('overlaps(eventById("dog-bowl"), eventById("motorcycle-performance"))'), true);
});

test('three overlapping events have separate stable lanes; standalone events use full width', () => {
  const run = fixture();
  run('schedule = ["dog-bowl", "motorcycle-performance", "great-funtier-11", "concert"]');
  assert.equal(run('eventLanes(15).counts.get("dog-bowl")'), 3);
  assert.equal(run('new Set(["dog-bowl", "motorcycle-performance", "great-funtier-11"].map(id => eventLanes(15).lanes.get(id))).size'), 3);
  assert.equal(run('eventLanes(15).counts.get("concert")'), 1);
  assert.equal(run('eventLanes(15).lanes.get("concert")'), 0);
});

test('half-hour showings render in both intersecting hourly cells', () => {
  const run = fixture();
  run('schedule = ["dog-bowl-afternoon"]');
  const html = hour => run(`eventBlocks(scheduledOn(15), true, ${hour}, eventLanes(15))`);
  assert.match(html(15), /top:50%;height:50%/);
  assert.match(html(16), /top:0%;height:50%/);
});

test('overview blocks show text-presentation symbols; day blocks retain event titles', () => {
  const run = fixture();
  run('schedule = ["magic-show"]');
  const html = run('eventBlocks(scheduledOn(15), false, 10, eventLanes(15))');
  assert.match(html, /class="slot-event-symbol" aria-hidden="true">🎩\uFE0E<\/span>/);
  assert.ok(!html.includes('class="slot-event-title"'));
  assert.match(html, /aria-label="Magic Show, July 15/);
  const dayHtml = run('eventBlocks(scheduledOn(15), true, 10, eventLanes(15))');
  assert.match(dayHtml, /class="slot-event-title">Magic Show<\/span>/);
  assert.ok(!dayHtml.includes('slot-event-symbol'));
  run('schedule = ["motorcycle-performance"]');
  const motorcycle = run('eventBlocks(scheduledOn(15), false, 11, eventLanes(15))');
  assert.ok(!motorcycle.includes('\uFE0F'));
  assert.ok(motorcycle.includes('\uFE0E'));
});

test('festival browsing contains exactly ten dates on two five-day pages', () => {
  const run = fixture();
  assert.equal(run('CALENDAR.days.length'), 10);
  assert.equal(run('scheduleDays(0).map(d => d.date).join(",")'), '10,11,12,13,14');
  assert.equal(run('scheduleDays(1).map(d => d.date).join(",")'), '15,16,17,18,19');
  assert.equal(run('scheduleDays(2).length'), 0);
  assert.equal(run('new Set([...scheduleDays(0), ...scheduleDays(1)].map(d => d.date)).size'), 10);
});

test('schedule back destinations preserve the entry screen and time-slot filter', () => {
  const run = fixture();
  run('rememberScheduleOrigin("schedule/15/add/magic-show", "events")');
  assert.equal(run('scheduleOrigins.get("schedule/15/add/magic-show")'), 'events');
  run('rememberScheduleOrigin("schedule/15/add?hour=10", "schedule")');
  assert.equal(run('scheduleOrigins.get("schedule/15/add?hour=10")'), 'schedule');
  run('rememberScheduleOrigin("schedule/15/add/magic-show?hour=10", "schedule/15/add?hour=10")');
  assert.equal(run('scheduleOrigins.get("schedule/15/add/magic-show?hour=10")'), 'schedule/15/add?hour=10');
  run('rememberScheduleOrigin("schedule/15/add?hour=10", "schedule/15/add/magic-show?hour=10")');
  assert.equal(run('scheduleOrigins.get("schedule/15/add?hour=10")'), 'schedule');
  run('rememberScheduleOrigin("schedule/15/add", "schedule/15/add?hour=10")');
  assert.equal(run('scheduleOrigins.get("schedule/15/add")'), 'schedule');
  run('rememberScheduleOrigin("schedule/15", "schedule")');
  assert.equal(run('scheduleOrigins.get("schedule/15")'), 'schedule');
});

test('walkthrough events and the 2pm FUNtier visit are available on July 15', () => {
  const run = fixture();
  assert.equal(run('["magic-show", "motorcycle-performance", "dog-bowl", "concert", "dino-stomp-showdown", "great-funtier-14"].every(id => eventById(id).day === 15)'), true);
  assert.equal(run('eventById("dino-stomp-showdown").start'), 12);
  assert.equal(run('eventById("great-funtier-14").start'), 14);
  assert.equal(run('eventById("great-funtier-14").end'), 15);
});
