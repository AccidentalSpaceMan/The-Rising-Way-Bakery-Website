// Ordering switch: set ORDERS_OPEN to true to accept orders, false to show the "closed" message.
// Change it, save, and push to publish.
window.ORDERS_OPEN = false;

// Optional weekly cutoff, in your local time, as "YYYY-MM-DDTHH:MM" (e.g. "2026-12-12T18:00").
// While ordering is open, the site counts down to it and closes ordering automatically when it passes.
// Leave it as "" for no cutoff.
window.ORDERS_CLOSE_AT = "";

window.ORDERS_CLOSED_MESSAGE =
  "Thank you for visiting! The Rising Way Bakery is no longer accepting orders for this week's bake. " +
  "I've officially started prepping the dough and starters, but I'll be back with a fresh menu soon! " +
  "Thank you for supporting my small-batch journey.";

// ── No need to edit below this line ──
window.ordersCloseTime = function () {
  if (!window.ORDERS_CLOSE_AT) return null;
  const time = new Date(window.ORDERS_CLOSE_AT).getTime();
  return Number.isNaN(time) ? null : time;
};

window.ordersAreOpen = function () {
  if (window.ORDERS_OPEN !== true) return false;
  const closeAt = window.ordersCloseTime();
  return closeAt === null || Date.now() < closeAt;
};
