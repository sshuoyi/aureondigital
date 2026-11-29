/* Shared header actions for EN/AR full editions */
(function () {
  function toggleFullscreen() {
    try {
      if (!document.fullscreenElement) {
        if (document.documentElement.requestFullscreen) document.documentElement.requestFullscreen();
      } else if (document.exitFullscreen) {
        document.exitFullscreen();
      }
    } catch (e) {}
  }
  document.querySelectorAll("[data-present]").forEach(function (btn) {
    btn.addEventListener("click", toggleFullscreen);
  });
  document.querySelectorAll("[data-cinema-lang]").forEach(function (link) {
    link.addEventListener("click", function () {
      var lang = link.getAttribute("data-cinema-lang");
      if (lang === "en" || lang === "ar") {
        localStorage.setItem("cinema-lang", lang);
      }
    });
  });
})();
