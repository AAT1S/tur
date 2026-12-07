// Впишите свой номер WhatsApp в международном формате, только цифры (например, 77011234567)
var WHATSAPP = "77719651717";

(function () {
  var d = document;

  // появление блоков при прокрутке
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add("v"); io.unobserve(e.target); }
    });
  }, { threshold: 0.12 });
  d.querySelectorAll(".card,.grid4 div,.tl li,details,h2").forEach(function (el) {
    el.classList.add("rv"); io.observe(el);
  });

  // счётчики
  var cio = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (!e.isIntersecting) return;
      var el = e.target, n = +el.dataset.n, t0 = null;
      function step(t) {
        if (!t0) t0 = t;
        var p = Math.min((t - t0) / 1200, 1);
        el.textContent = Math.round(n * (1 - Math.pow(1 - p, 3)));
        if (p < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
      cio.unobserve(el);
    });
  }, { threshold: 0.6 });
  d.querySelectorAll("[data-n]").forEach(function (el) { cio.observe(el); });

  // форма -> WhatsApp
  d.getElementById("f").addEventListener("submit", function (ev) {
    ev.preventDefault();
    var f = ev.target, msg = d.getElementById("msg");
    var text = "Здравствуйте! Хочу записаться на экскурсию «Когда история выходит на сцену». " +
      "Имя: " + f.n.value + ". Дата: " + (f.d.value || "не указана") + ". Человек: " + f.c.value + ".";
    if (WHATSAPP === "77000000000") {
      msg.textContent = "Сначала впишите номер WhatsApp в начале файла promo.js.";
      return;
    }
    msg.textContent = "Открываем WhatsApp…";
    window.open("https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(text), "_blank");
  });
})();
