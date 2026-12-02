import { test } from "node:test";
import assert from "node:assert/strict";
import { addToCart } from "./cartQuantity.js";
import { cartCalories, isCaloriesComplete, lineCalories, formatKcal } from "./calories.js";
import { dishes } from "../data.js";

const bruschetta = { id: 1, name: "Bruschetta", price: 6.5, kcal: 250 };
const burger = { id: 5, name: "Classic Burger", price: 14, kcal: 750 };
const mystery = { id: 99, name: "Chef's special", price: 10 };

test("an empty cart has 0 kcal", () => {
  assert.equal(cartCalories([]), 0);
  assert.equal(isCaloriesComplete([]), true);
});

test("a line multiplies kcal by quantity", () => {
  const cart = addToCart(addToCart([], bruschetta), bruschetta);
  assert.equal(lineCalories(cart[0]), 500);
});

test("Bruschetta x2 + Classic Burger = 1250 kcal", () => {
  const cart = addToCart(addToCart(addToCart([], bruschetta), bruschetta), burger);
  assert.equal(cartCalories(cart), 1250);
});

test("removing a dish updates the total", () => {
  const cart = addToCart(addToCart(addToCart([], bruschetta), bruschetta), burger);
  assert.equal(cartCalories(cart.filter((item) => item.id !== burger.id)), 500);
});

test("a dish without kcal does not break the total and marks it incomplete", () => {
  const cart = addToCart(addToCart([], burger), mystery);
  assert.equal(lineCalories(cart[1]), null);
  assert.equal(cartCalories(cart), 750);
  assert.equal(isCaloriesComplete(cart), false);
});

test("kcal are formatted with a thousands separator", () => {
  assert.equal(formatKcal(250), "250 kcal");
  assert.equal(formatKcal(1250), "1,250 kcal");
});

test("every dish on the menu has a positive integer kcal value", () => {
  assert.equal(dishes.length, 12);
  for (const dish of dishes) {
    assert.ok(Number.isInteger(dish.kcal) && dish.kcal > 0, `${dish.name} has no valid kcal`);
  }
});
