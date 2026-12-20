const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const schemaPath = path.join(__dirname, '..', 'database', 'tail_town_schema.sql');
const schema = fs.readFileSync(schemaPath, 'utf8');
const normalised = schema.replace(/`/g, '').toLowerCase();

test('schema declares all five Tail Town tables', () => {
  for (const table of ['products', 'customers', 'orders', 'order_items', 'contact_messages']) {
    assert.match(normalised, new RegExp(`create\\s+table\\s+(?:if\\s+not\\s+exists\\s+)?${table}\\b`), `Missing table: ${table}`);
  }
});

test('orders table references customers', () => {
  const orders = normalised.match(/create\s+table\s+(?:if\s+not\s+exists\s+)?orders\s*\(([\s\S]*?)\);/);
  assert.ok(orders, 'orders table definition should exist');
  assert.match(orders[1], /foreign\s+key\s*\(customer_id\)\s*references\s+customers\s*\(id\)/);
});

test('order_items references both orders and products', () => {
  const items = normalised.match(/create\s+table\s+(?:if\s+not\s+exists\s+)?order_items\s*\(([\s\S]*?)\);/);
  assert.ok(items, 'order_items table definition should exist');
  assert.match(items[1], /foreign\s+key\s*\(order_id\)\s*references\s+orders\s*\(id\)/);
  assert.match(items[1], /foreign\s+key\s*\(product_id\)\s*references\s+products\s*\(id\)/);
});
