const { test } = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const vm = require('node:vm');

const app = readFileSync(join(__dirname, '..', 'app.js'), 'utf8');

function extractFunction(name, endMarker) {
  const start = app.indexOf(`function ${name}(`);
  const end = app.indexOf(endMarker, start);
  assert.notEqual(start, -1, `${name} should exist`);
  assert.notEqual(end, -1, `end marker for ${name} should exist`);
  return app.slice(start, end);
}

function itemFormHarness({ menu, editingIndex, name, price }) {
  const input = (id, value) => ({
    id,
    value,
    classList: { add() {} },
    setAttribute() {},
    focus() {},
  });
  const errors = {
    'item-name-error': { hidden: true, textContent: '' },
    'item-price-error': { hidden: true, textContent: '' },
  };
  const elements = {
    'item-name': input('item-name', name),
    'item-price': input('item-price', price),
  };
  const context = vm.createContext({
    document: { getElementById: id => elements[id] || errors[id] },
    location: { hash: '' },
    stallDraft: { menu },
    itemDraft: { photo: '🍕', tags: ['Vegetarian'] },
    itemEditingIndex: editingIndex,
    stallEditNotice: '',
  });
  vm.runInContext(extractFunction('submitItemForm', 'function initStall()'), context);
  return { context, errors };
}

test('menu editor links to item editing and renders no edit control on the public stall', () => {
  const menuSource = extractFunction('stallMenuHtml', 'function renderStallHome()');
  const menu = [{ name: 'Taco', price: '$12.00', photo: '🌮', tags: [] }];

  const editableContext = vm.createContext({ empEscape: text => String(text), menu });
  vm.runInContext(menuSource, editableContext);
  const editable = vm.runInContext('stallMenuHtml(menu, true)', editableContext);
  const publicContext = vm.createContext({
    empEscape: text => String(text),
    menu,
  });
  vm.runInContext(menuSource, publicContext);
  const publicMenu = vm.runInContext('stallMenuHtml(menu, false)', publicContext);

  assert.match(editable, /data-go="vendor\/edit\/item\/0"/);
  assert.match(editable, /aria-label="Edit Taco"/);
  assert.doesNotMatch(publicMenu, /data-stall-edit-item/);
});

test('editing a menu item preloads all its fields and changes the form labels', () => {
  const controls = {
    'item-form': { reset() {} },
    'item-name': { value: '' },
    'item-price': { value: '' },
    'item-title': { textContent: '' },
    'item-confirm': { textContent: '' },
  };
  const context = vm.createContext({
    document: {
      getElementById: id => controls[id],
      querySelectorAll: () => [],
    },
    stallDraft: {
      menu: [{ photo: '🌮', name: 'Taco', price: '$12.50', tags: ['Vegetarian'] }],
    },
    itemDraft: null,
    itemEditingIndex: null,
    setTagMenu() {},
    renderItemPhoto() {},
    renderItemTags() {},
  });
  vm.runInContext(extractFunction('resetItemForm', '/* Shows the vendor home'), context);
  vm.runInContext('resetItemForm(0)', context);

  assert.equal(controls['item-name'].value, 'Taco');
  assert.equal(controls['item-price'].value, '12.50');
  assert.equal(controls['item-title'].textContent, 'Editing Food');
  assert.equal(controls['item-confirm'].textContent, 'Save Changes');
  assert.equal(vm.runInContext('JSON.stringify(itemDraft)', context), '{"photo":"🌮","name":"Taco","price":"12.50","tags":["Vegetarian"]}');
});

test('editing saves the item in place and announces that the stall still needs saving', () => {
  const { context } = itemFormHarness({
    menu: [{ photo: null, name: 'Old name', price: '$10.00', tags: [] }],
    editingIndex: 0,
    name: ' New name ',
    price: '14.5',
  });
  vm.runInContext('submitItemForm()', context);

  assert.equal(vm.runInContext('stallDraft.menu.length', context), 1);
  assert.equal(vm.runInContext('JSON.stringify(stallDraft.menu[0])', context), '{"photo":"🍕","name":"New name","price":"$14.50","tags":["Vegetarian"]}');
  assert.equal(vm.runInContext('location.hash', context), '#/vendor/edit');
  assert.equal(vm.runInContext('stallEditNotice', context), '"New name" was updated. Save your stall to keep the change.');
});

test('an edit can keep its own name but cannot take another menu item name', () => {
  const { context, errors } = itemFormHarness({
    menu: [
      { photo: null, name: 'First item', price: '$10.00', tags: [] },
      { photo: null, name: 'Second item', price: '$11.00', tags: [] },
    ],
    editingIndex: 0,
    name: 'second ITEM',
    price: '14.00',
  });
  vm.runInContext('submitItemForm()', context);

  assert.equal(errors['item-name-error'].hidden, false);
  assert.equal(vm.runInContext('stallDraft.menu[0].name', context), 'First item');
  assert.equal(vm.runInContext('location.hash', context), '');
});

test('the food search links to the managed stall profile', () => {
  const list = { innerHTML: '' };
  const context = vm.createContext({
    document: { getElementById: () => list },
    renderFoodFilters() {},
    matchesFood: () => true,
    isFoodVendor: item => Boolean(item.photos || item.vendorManaged),
    FOOD_ITEMS: [{
      id: 'big-ts-barbeque',
      name: "Big T's Barbecue",
      emoji: '🍖',
      tags: ['BBQ', 'Brisket'],
      vendorManaged: true,
    }],
  });
  vm.runInContext(extractFunction('renderFoodSearch', 'function buildVendorPage(v)'), context);
  vm.runInContext('renderFoodSearch()', context);

  assert.match(list.innerHTML, /<button class="event-card" type="button" data-go="food\/search\/big-ts-barbeque">/);
});

test('the stall profile and menu render saved photos, description, and menu items', () => {
  const elements = {
    'vendor-body': { innerHTML: '' },
    'menu-body': { innerHTML: '' },
  };
  const savedStall = {
    photos: ['T', '🍔', null, null],
    description: 'Slow-smoked brisket.',
    menu: [{ photo: '🥩', name: 'Brisket sandwich', price: '$16.00', tags: ['BBQ'] }],
  };
  const context = vm.createContext({
    document: { getElementById: id => elements[id] },
    loadStall: () => savedStall,
    empEscape: text => String(text),
    stallMenuHtml: menu => menu.map(item => `<li>${item.photo} ${item.name} ${item.price}</li>`).join(''),
    vendor: {
      id: 'big-ts-barbeque',
      name: "Big T's Barbecue",
      vendorManaged: true,
    },
  });
  vm.runInContext(extractFunction('buildVendorPage', 'function buildMenuPage(v)'), context);
  vm.runInContext('buildVendorPage(vendor)', context);

  assert.match(elements['vendor-body'].innerHTML, /aria-label="Big T's logo">T<\/span>/);
  assert.match(elements['vendor-body'].innerHTML, /Slow-smoked brisket\./);
  assert.match(elements['vendor-body'].innerHTML, /Brisket sandwich \$16\.00/);
  assert.match(elements['vendor-body'].innerHTML, /data-go="food\/search\/big-ts-barbeque\/menu"/);
  assert.match(elements['vendor-body'].innerHTML, /data-go="map\/big-ts-barbeque\/vendor"/);

  vm.runInContext(extractFunction('buildMenuPage', '/* ===== Navigation'), context);
  vm.runInContext('buildMenuPage(vendor)', context);
  assert.match(elements['menu-body'].innerHTML, /Brisket sandwich \$16\.00/);
  assert.match(elements['menu-body'].innerHTML, /data-go="map\/big-ts-barbeque\/menu"/);
});

test('the map uses the saved vendor description and the vendor page empty-state wording', () => {
  const context = vm.createContext({
    loadStall: () => ({ description: 'Our updated barbecue description.' }),
  });
  vm.runInContext(extractFunction('getMapPlaceDescription', 'function renderPinModal('), context);
  context.vendorPlace = { details: { vendorId: 'big-ts-barbeque' }, description: 'Static map description.' };
  context.otherPlace = { details: {}, description: 'Static venue description.' };

  assert.equal(vm.runInContext('getMapPlaceDescription(vendorPlace)', context), 'Our updated barbecue description.');
  assert.equal(vm.runInContext('getMapPlaceDescription(otherPlace)', context), 'Static venue description.');

  const emptyContext = vm.createContext({
    loadStall: () => ({ description: '   ' }),
  });
  vm.runInContext(extractFunction('getMapPlaceDescription', 'function renderPinModal('), emptyContext);
  emptyContext.vendorPlace = context.vendorPlace;
  assert.equal(vm.runInContext('getMapPlaceDescription(vendorPlace)', emptyContext), 'No description added yet.');
});
