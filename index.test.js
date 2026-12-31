const test = require("node:test");
const assert = require("node:assert/strict");
const { add } = require("./index.js");

test("adds two numbers", () => {
  assert.equal(add(2, 3), 5);
});

test("rejects string inputs", () => {
  assert.throws(
    () => add("2", "3"),
    TypeError
  );
});
  
test("rejects null inputs", () => {
  assert.throws(
    () => add("2", 3),
    TypeError
  );
});