const { test } = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const vm = require('node:vm');

function fixture(saved = null) {
  const context = vm.createContext({
    localStorage: { getItem: () => saved, setItem() {} },
  });
  const read = name => readFileSync(join(__dirname, '..', name), 'utf8');
  vm.runInContext(read('data.js'), context);
  // Calendar helpers have no browser dependencies; stop before map initialization.
  vm.runInContext(read('app.js').split('/* ===== Interactive Calgary Stampede Park Map')[0], context);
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

test('overview blocks show event titles rather than emojis', () => {
  const run = fixture();
  run('schedule = ["magic-show"]');
  const html = run('eventBlocks(scheduledOn(15), false, 10, eventLanes(15))');
  assert.match(html, /class="slot-event-title">Magic Show<\/span>/);
  assert.ok(!html.includes('🎩'));
  assert.match(html, /aria-label="Magic Show, July 15/);
});

test('week browsing handles month boundaries without repeating prototype events', () => {
  const run = fixture();
  assert.equal(run('scheduleWeek(0).map(d => d.date).join(",")'), '13,14,15,16,17,18,19');
  assert.equal(run('scheduleWeek(-1).map(d => d.date).join(",")'), '6,7,8,9,10,11,12');
  assert.equal(run('scheduleWeek(2).map(d => d.date).join(",")'), '27,28,29,30,31,1,2');
  assert.equal(run('scheduleWeek(0).filter(d => d.available).length'), 4);
  assert.equal(run('scheduleWeek(1).some(d => d.available)'), false);
});

test('walkthrough events and the 2pm FUNtier visit are available on July 15', () => {
  const run = fixture();
  assert.equal(run('["magic-show", "motorcycle-performance", "dog-bowl", "concert", "dino-stomp-showdown", "great-funtier-14"].every(id => eventById(id).day === 15)'), true);
  assert.equal(run('eventById("dino-stomp-showdown").start'), 12);
  assert.equal(run('eventById("great-funtier-14").start'), 14);
  assert.equal(run('eventById("great-funtier-14").end'), 15);
});
