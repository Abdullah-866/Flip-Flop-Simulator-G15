/* =========================================
   FLIP-FLOP SIMULATOR
   LAB 9: Feature 2 (JK flip-flop) + history table
   ========================================= */

/* ---------- Variables ---------- */
let dValue = 0;
let dQ    = 0;

let jValue = 0;
let kValue = 0;
let jkQ   = 0;

let clockCount = 0;

/* ---------- Page elements ---------- */
const dInput  = document.getElementById("d-input");
const dClock  = document.getElementById("d-clock");
const dQOut   = document.getElementById("d-q");
const dQbarOut= document.getElementById("d-qbar");

const jInput  = document.getElementById("j-input");
const kInput  = document.getElementById("k-input");
const jkClock = document.getElementById("jk-clock");
const jkQOut  = document.getElementById("jk-q");
const jkQbarOut=document.getElementById("jk-qbar");

const historyBody = document.getElementById("history-body");

/* ---------- D flip-flop rule ----------
   Replace body with Ali Hassan's function if he wrote one. */
function dFlipFlop(d) {
  return d;
}

/* ---------- JK flip-flop rule ----------
   Replace body with Ali Hassan's function if he wrote one. */
function jkFlipFlop(j, k, q) {
  if (j === 0 && k === 0) return q;       // Hold
  if (j === 0 && k === 1) return 0;       // Reset
  if (j === 1 && k === 0) return 1;       // Set
  if (j === 1 && k === 1) return q === 0 ? 1 : 0; // Toggle
}

/* ---------- Helper: add a row to the history table ---------- */
function addHistoryRow(flipflop, inputs, dQval, jkQval) {
  clockCount++;
  const tr = document.createElement("tr");
  tr.innerHTML =
    "<td>" + clockCount + "</td>" +
    "<td>" + dValue    + "</td>" +
    "<td>" + jValue    + "</td>" +
    "<td>" + kValue    + "</td>" +
    "<td>" + dQval     + "</td>" +
    "<td>" + jkQval    + "</td>";
  historyBody.appendChild(tr);
}

/* ---------- D button: toggles 0 and 1 ---------- */
dInput.addEventListener("click", function () {
  dValue = dValue === 0 ? 1 : 0;
  dInput.textContent = dValue;
});

/* ---------- D Clock: only here does D Q change ---------- */
dClock.addEventListener("click", function () {
  dQ = dFlipFlop(dValue);
  dQOut.textContent    = dQ;
  dQbarOut.textContent = dQ === 0 ? 1 : 0;
  addHistoryRow("D", "D=" + dValue, dQ, jkQ);
});

/* ---------- J button: toggles 0 and 1 ---------- */
jInput.addEventListener("click", function () {
  jValue = jValue === 0 ? 1 : 0;
  jInput.textContent = jValue;
});

/* ---------- K button: toggles 0 and 1 ---------- */
kInput.addEventListener("click", function () {
  kValue = kValue === 0 ? 1 : 0;
  kInput.textContent = kValue;
});

/* ---------- JK Clock: only here does JK Q change ---------- */
jkClock.addEventListener("click", function () {
  jkQ = jkFlipFlop(jValue, kValue, jkQ);
  jkQOut.textContent    = jkQ;
  jkQbarOut.textContent = jkQ === 0 ? 1 : 0;
  addHistoryRow("JK", "J=" + jValue + " K=" + kValue, dQ, jkQ);
});
