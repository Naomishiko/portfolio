(function () {
  function closeMenus(except) {
    document.querySelectorAll(".article-share__menu").forEach(function (menu) {
      if (menu === except) return;
      menu.hidden = true;
      var button = menu.parentElement.querySelector(".article-share__button");
      if (button) button.setAttribute("aria-expanded", "false");
    });
  }

  function fallbackCopy(text) {
    try {
      var area = document.createElement("textarea");
      area.value = text;
      area.setAttribute("readonly", "");
      area.style.position = "fixed";
      area.style.top = "-1000px";
      area.style.opacity = "0";
      document.body.appendChild(area);
      area.select();
      var copied = document.execCommand("copy");
      document.body.removeChild(area);
      return copied;
    } catch (error) {
      return false;
    }
  }

  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text).then(
        function () {
          return true;
        },
        function () {
          return fallbackCopy(text);
        }
      );
    }
    return Promise.resolve(fallbackCopy(text));
  }

  document.addEventListener("click", function (event) {
    var button = event.target.closest(".article-share__button");
    if (button) {
      event.preventDefault();
      var wrap = button.closest(".article-share");
      var menu = wrap.querySelector(".article-share__menu");
      var opening = menu.hidden;
      closeMenus(menu);
      menu.hidden = !opening;
      button.setAttribute("aria-expanded", opening ? "true" : "false");
      if (opening) {
        var first = menu.querySelector(".article-share__item:not([hidden])");
        if (first) first.focus();
      }
      return;
    }

    var copyButton = event.target.closest(".article-share__copy");
    if (copyButton) {
      event.preventDefault();
      var copyWrap = copyButton.closest(".article-share");
      var url = copyWrap.getAttribute("data-article-url");
      var label = copyButton.getAttribute("data-label") || copyButton.textContent;
      copyButton.setAttribute("data-label", label);
      copyText(url).then(function (copied) {
        if (!copied) return;
        copyButton.textContent = "Link copied";
        window.setTimeout(function () {
          copyButton.textContent = label;
        }, 2400);
      });
      return;
    }

    if (event.target.closest(".article-share__item")) {
      closeMenus();
      return;
    }

    if (!event.target.closest(".article-share")) {
      closeMenus();
    }
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") closeMenus();
  });
})();
