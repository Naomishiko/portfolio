(function () {
  var menuCounter = 0;

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, function (char) {
      return {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
      }[char];
    });
  }

  function getShareUrl(el) {
    var explicit = el.getAttribute("url");
    if (explicit) return explicit;
    var canonical = document.querySelector('link[rel="canonical"]');
    return canonical && canonical.href ? canonical.href : window.location.href;
  }

  function getShareTitle(el) {
    var explicit = el.getAttribute("title");
    if (explicit) return explicit;
    var heading = document.querySelector("article h1, main h1, h1");
    if (heading) return heading.textContent.trim();
    return document.title;
  }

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

  function shareLink(href, label) {
    return (
      '<a href="' + escapeHtml(href) + '" target="_blank" rel="noreferrer" role="menuitem" class="article-share__item">' +
      escapeHtml(label) +
      '<span aria-hidden="true" class="article-share__arrow">&#8599;</span></a>'
    );
  }

  function buildMarkup(el) {
    var url = getShareUrl(el);
    var title = getShareTitle(el);
    var label = el.getAttribute("label") || "Share this article";
    var menuId = "article-share-menu-" + (++menuCounter);
    var encodedUrl = encodeURIComponent(url);
    var encodedTitle = encodeURIComponent(title);

    var x = "https://twitter.com/intent/tweet?text=" + encodedTitle + "&url=" + encodedUrl + "&via=naomisshiko";
    var facebook = "https://www.facebook.com/sharer/sharer.php?u=" + encodedUrl + "&quote=" + encodedTitle;
    var linkedin = "https://www.linkedin.com/sharing/share-offsite/?url=" + encodedUrl + "&title=" + encodedTitle;
    var pinterest = "https://pinterest.com/pin/create/button/?url=" + encodedUrl +
      "&media=" + encodeURIComponent("https://www.naomistudio.tech/og-image.jpg") +
      "&description=" + encodedTitle;
    var whatsapp = "https://wa.me/?text=" + encodeURIComponent(title + " " + url);
    var email = "mailto:?subject=" + encodedTitle + "&body=" + encodedUrl;

    return (
      '<div class="article-share" data-article-url="' + escapeHtml(url) + '" data-article-title="' + escapeHtml(title) + '">' +
        '<button type="button" class="article-share__button" aria-expanded="false" aria-haspopup="menu" aria-controls="' + menuId + '">' +
          '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" focusable="false" aria-hidden="true" class="shrink-0">' +
            '<circle cx="18" cy="5" r="2.6"></circle>' +
            '<circle cx="6" cy="12" r="2.6"></circle>' +
            '<circle cx="18" cy="19" r="2.6"></circle>' +
            '<path d="M8.3 10.8 15.7 6.2"></path>' +
            '<path d="M8.3 13.2l7.4 4.6"></path>' +
          '</svg>' +
          '<span class="article-share__label">' + escapeHtml(label) + '</span>' +
        '</button>' +
        '<div id="' + menuId + '" class="article-share__menu" hidden role="menu" aria-label="' + escapeHtml(label) + '">' +
          '<div class="article-share__native-wrap" hidden>' +
            '<button type="button" role="menuitem" class="article-share__item article-share__native">Share&#8230;</button>' +
            '<div class="article-share__rule"></div>' +
          '</div>' +
          '<div class="article-share__grid">' +
            shareLink(x, "X") +
            shareLink(facebook, "Facebook") +
            shareLink(linkedin, "LinkedIn") +
            shareLink(pinterest, "Pinterest") +
            shareLink(whatsapp, "WhatsApp") +
            shareLink(email, "Email") +
          '</div>' +
          '<div class="article-share__rule"></div>' +
          '<button type="button" role="menuitem" class="article-share__item article-share__copy" aria-live="polite">Copy link</button>' +
        '</div>' +
      '</div>'
    );
  }

  class ArticleShare extends HTMLElement {
    connectedCallback() {
      if (this.getAttribute("data-rendered") === "true") return;
      this.setAttribute("data-rendered", "true");
      this.innerHTML = buildMarkup(this);

      var nativeWrap = this.querySelector(".article-share__native-wrap");
      if (nativeWrap && typeof navigator.share === "function") {
        nativeWrap.hidden = false;
      }
    }
  }

  if (!customElements.get("article-share")) {
    customElements.define("article-share", ArticleShare);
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
        var items = menu.querySelectorAll(".article-share__item:not([hidden])");
        for (var i = 0; i < items.length; i++) {
          if (items[i].offsetParent !== null) {
            items[i].focus();
            break;
          }
        }
      }
      return;
    }

    var nativeButton = event.target.closest(".article-share__native");
    if (nativeButton) {
      event.preventDefault();
      var nativeWrap = nativeButton.closest(".article-share");
      var nativeUrl = nativeWrap.getAttribute("data-article-url");
      var nativeTitle = nativeWrap.getAttribute("data-article-title");
      closeMenus();
      if (typeof navigator.share === "function") {
        navigator.share({ title: nativeTitle, text: nativeTitle, url: nativeUrl }).catch(function () {});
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
