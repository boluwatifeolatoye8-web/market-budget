// Remember the chosen appearance in this browser and apply it on both pages.
(function () {
  var themeOptions = document.querySelectorAll('input[name="mb-theme"]');
  if (!themeOptions.length) return;

  var savedTheme = localStorage.getItem('marketBudgetTheme');
  if (savedTheme === 'light' || savedTheme === 'dark') {
    themeOptions.forEach(function (option) {
      option.checked = option.value === savedTheme;
    });
  }

  themeOptions.forEach(function (option) {
    option.addEventListener('change', function () {
      if (option.checked) {
        localStorage.setItem('marketBudgetTheme', option.value);
      }
    });
  });
})();
