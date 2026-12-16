(function () {
  var toggle = document.querySelector("[data-menu]");
  var menu = document.querySelector("[data-nav]");
  if (toggle && menu) {
    toggle.addEventListener("click", function () {
      var open = menu.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.textContent = open ? "Close" : "Menu";
    });
  }

  document.querySelectorAll("[data-filter]").forEach(function (button) {
    button.addEventListener("click", function () {
      var value = button.getAttribute("data-filter");
      document.querySelectorAll("[data-filter]").forEach(function (item) {
        item.setAttribute("aria-pressed", item === button ? "true" : "false");
      });
      var shown = 0;
      document.querySelectorAll("[data-category]").forEach(function (card) {
        var match = value === "All" || card.getAttribute("data-category") === value;
        card.hidden = !match;
        if (match) shown += 1;
      });
      var count = document.querySelector("[data-count]");
      if (count) count.textContent = shown + (shown === 1 ? " service" : " services") + (value === "All" ? "" : " in " + value);
    });
  });

  var badge = document.querySelector("[data-open]");
  if (badge) {
    var parts = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Africa/Johannesburg",
      weekday: "short",
      hour: "2-digit",
      minute: "2-digit",
      hourCycle: "h23",
    }).formatToParts(new Date());
    var map = {};
    parts.forEach(function (part) { map[part.type] = part.value; });
    var windows = { Mon: [480, 1080], Tue: [480, 1080], Wed: [480, 1080], Thu: [480, 1080], Fri: [480, 1080], Sat: [480, 780], Sun: null };
    var now = Number(map.hour) * 60 + Number(map.minute);
    var window = windows[map.weekday];
    var text = "Closed today · opens Monday 08:00";
    var open = false;
    if (window) {
      if (now >= window[0] && now < window[1]) {
        open = true;
        var end = String(Math.floor(window[1] / 60)).padStart(2, "0") + ":" + String(window[1] % 60).padStart(2, "0");
        text = "Open now · closes " + end;
      } else if (now < window[0]) text = "Closed · opens today 08:00";
      else if (map.weekday === "Fri") text = "Closed · opens Saturday 08:00";
      else if (map.weekday === "Sat") text = "Closed · opens Monday 08:00";
      else text = "Closed · opens tomorrow 08:00";
    }
    badge.textContent = text;
    if (open) badge.classList.add("open");
  }

  var form = document.querySelector("#brief");
  if (!form) return;
  var params = new URLSearchParams(location.search);
  var preset = params.get("service");
  if (preset && form.service.querySelector('option[value="' + preset + '"]')) form.service.value = preset;
  var error = form.querySelector("[data-error]");
  form.addEventListener("submit", function (event) {
    event.preventDefault();
    var name = form.name.value.trim();
    var message = form.message.value.trim();
    if (name.length < 2 || message.length < 4) {
      error.hidden = false;
      return;
    }
    error.hidden = true;
    var label = form.service.options[form.service.selectedIndex].text;
    var phone = form.tel.value.trim();
    var text = "Hello C-NAMI, my name is " + name + ". I need help with: " + label + "." + (phone ? " My number is " + phone + "." : "") + " " + message;
    window.open("https://wa.me/27710492585?text=" + encodeURIComponent(text), "_blank", "noopener");
  });
})();
