(function () {
  var measurementId = "G-MQD603YK7V";

  window.dataLayer = window.dataLayer || [];
  window.gtag =
    window.gtag ||
    function () {
      window.dataLayer.push(arguments);
    };

  window.gtag("js", new Date());
  window.gtag("config", measurementId);

  var script = document.createElement("script");
  script.async = true;
  script.src = "https://www.googletagmanager.com/gtag/js?id=" + measurementId;
  document.head.appendChild(script);

  var chromeScript = document.createElement("script");
  chromeScript.src = "/site-chrome.js";
  chromeScript.defer = true;
  document.head.appendChild(chromeScript);
})();
