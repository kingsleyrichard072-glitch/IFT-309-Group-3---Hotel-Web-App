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

// The design has no backend or confirmation state yet, so the form doesn't navigate anywhere.
// Replace this with your real submit handler.
var form = document.getElementById("enquiry-form");
if (form) {
  form.addEventListener("submit", function (e) {
    e.preventDefault();
  });
}
