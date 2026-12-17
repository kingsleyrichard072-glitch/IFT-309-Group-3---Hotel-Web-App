// Number of guests dropdown (the Figma design uses a custom list, so a native <select> can't match it).
(function () {
  var select = document.querySelector("[data-select]");
  if (!select) return;

  var control = select.querySelector(".select__control");
  var list = select.querySelector(".select__list");
  var valueEl = select.querySelector(".select__value");
  var hiddenInput = select.querySelector('input[type="hidden"]');
  var options = Array.prototype.slice.call(list.querySelectorAll('[role="option"]'));

  function setOpen(isOpen) {
    list.hidden = !isOpen;
    control.setAttribute("aria-expanded", String(isOpen));
  }

  function choose(option) {
    options.forEach(function (o) {
      o.setAttribute("aria-selected", String(o === option));
    });
    valueEl.textContent = option.textContent.trim();
    hiddenInput.value = option.getAttribute("data-value");
    setOpen(false);
    control.focus();
  }

  control.addEventListener("click", function () {
    setOpen(list.hidden);
  });

  control.addEventListener("keydown", function (e) {
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      setOpen(true);
      options[e.key === "ArrowDown" ? 0 : options.length - 1].focus();
    } else if (e.key === "Escape") {
      setOpen(false);
    }
  });

  options.forEach(function (option, index) {
    option.addEventListener("click", function () {
      choose(option);
    });

    option.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        choose(option);
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        options[Math.min(index + 1, options.length - 1)].focus();
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        options[Math.max(index - 1, 0)].focus();
      } else if (e.key === "Escape") {
        setOpen(false);
        control.focus();
      } else if (e.key === "Tab") {
        setOpen(false);
      }
    });
  });

  document.addEventListener("click", function (e) {
    if (!select.contains(e.target)) setOpen(false);
  });
})();


// ---------- Date pickers ----------

// Today's date as yyyy-mm-dd in the user's local time zone
function todayString() {
  var d = new Date();
  var month = String(d.getMonth() + 1).padStart(2, "0");
  var day = String(d.getDate()).padStart(2, "0");
  return d.getFullYear() + "-" + month + "-" + day;
}

var arrival = document.getElementById("arrival");
var departure = document.getElementById("departure");

// Open the browser's calendar for a given input
function openPicker(input) {
  input.focus();
  if (typeof input.showPicker === "function") {
    try { input.showPicker(); } catch (e) { /* already open or not allowed */ }
  }
}

// Mark an input as filled or empty (controls the grey/dark text colour)
function updateFilledState(input) {
  input.classList.toggle("has-value", input.value !== "");
}

[arrival, departure].forEach(function (input) {
  if (!input) return;

  // Clicking anywhere on the field opens the calendar
  input.addEventListener("click", function () { openPicker(input); });

  // Keep the text colour in sync with whether a date is chosen
  input.addEventListener("input", function () { updateFilledState(input); });
  updateFilledState(input);
});

// Clicking the calendar icon opens the calendar for its field
document.querySelectorAll("[data-date-trigger]").forEach(function (button) {
  var input = document.getElementById(button.getAttribute("data-date-trigger"));
  button.addEventListener("click", function () { openPicker(input); });
});

// Date rules: arrival can't be in the past, departure can't be before arrival
if (arrival && departure) {
  arrival.min = todayString();
  departure.min = todayString();

  arrival.addEventListener("change", function () {
    if (arrival.value) {
      departure.min = arrival.value;
      if (departure.value && departure.value < arrival.value) {
        departure.value = "";
        updateFilledState(departure);
      }
    } else {
      departure.min = todayString();
    }
  });
}


// The design has no backend or confirmation state yet, so the form doesn't navigate anywhere.
// Replace this with your real submit handler.
var form = document.getElementById("enquiry-form");
if (form) {
  form.addEventListener("submit", function (e) {
    e.preventDefault();
  });
}
