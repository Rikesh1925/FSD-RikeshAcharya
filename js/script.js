/* =========================================================
   Portfolio - shared JavaScript (used by every page)
   Page-specific demo code lives inside each page so that the
   code shown to the reader is the same code that runs.
   ========================================================= */
(function () {
  "use strict";

  /* 1. Show source code: <code data-src="#id"> displays the code of the element with that id.
        Scripts and text/plain blocks are read as text; normal elements show their HTML. */
  function dedent(text) {
    var lines = text.replace(/\t/g, "  ").split("\n");
    while (lines.length && !lines[0].trim()) lines.shift();
    while (lines.length && !lines[lines.length - 1].trim()) lines.pop();
    var min = Infinity;
    lines.forEach(function (l) {
      if (l.trim()) min = Math.min(min, l.match(/^ */)[0].length);
    });
    return lines.map(function (l) { return l.slice(min === Infinity ? 0 : min); }).join("\n");
  }
  document.querySelectorAll("[data-src]").forEach(function (codeEl) {
    var source = document.querySelector(codeEl.getAttribute("data-src"));
    if (!source) return;
    var raw = source.tagName === "SCRIPT" ? source.textContent : source.innerHTML.replace(/=""/g, "");
    raw = raw.replace(/<\\\/script>/g, "</script>"); // source blocks write the closing tag escaped to keep the HTML valid
    codeEl.textContent = dedent(raw); // textContent keeps < and > as visible characters
  });

  /* 2. Copy buttons for every code box */
  document.querySelectorAll("pre.code-box").forEach(function (pre) {
    if (!pre.querySelector("code")) return; // output boxes have no code to copy
    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "btn btn-sm btn-outline-secondary copy-btn";
    btn.textContent = "Copy";
    btn.addEventListener("click", function () {
      var text = pre.querySelector("code").textContent;
      var done = function () { btn.textContent = "Copied"; setTimeout(function () { btn.textContent = "Copy"; }, 1500); };
      if (navigator.clipboard) { navigator.clipboard.writeText(text).then(done, done); } else { done(); }
    });
    pre.insertBefore(btn, pre.firstChild);
  });

  /* 3. Demo links that point to "#" should not jump to the top of the page */
  document.querySelectorAll(".demo-area a[href='#']").forEach(function (a) {
    a.addEventListener("click", function (e) { e.preventDefault(); });
  });

  /* 4. Demo forms (data-demo): stop the page reloading and show a confirmation message.
        The browser's own HTML5 validation runs first, so this only fires for valid forms. */
  document.querySelectorAll("form[data-demo]").forEach(function (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var out = document.querySelector(form.getAttribute("data-demo"));
      if (out) {
        out.className = "alert alert-success mt-3";
        out.textContent = "Form is valid. In a real website this data would now be sent to the server.";
      }
      form.reset();
    });
  });

  /* 5. Flexbox playground: a <select> changes one CSS property of a target box */
  document.querySelectorAll("select[data-flex-target]").forEach(function (sel) {
    sel.addEventListener("change", function () {
      document.querySelector(sel.getAttribute("data-flex-target")).style[sel.getAttribute("data-flex-prop")] = sel.value;
    });
  });

  /* 6. "Run example" buttons: run a text/plain script and print its console.log output */
  document.querySelectorAll("[data-run]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var code = document.querySelector(btn.getAttribute("data-run")).textContent;
      var out = document.querySelector(btn.getAttribute("data-out"));
      var lines = [];
      var fakeConsole = { log: function () { lines.push(Array.prototype.slice.call(arguments).join(" ")); } };
      try { new Function("console", code)(fakeConsole); } catch (err) { lines.push("Error: " + err.message); }
      out.textContent = lines.join("\n");
    });
  });

  /* 7. Bootstrap form validation for forms marked .needs-validation (contact page) */
  document.querySelectorAll("form.needs-validation").forEach(function (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      form.classList.add("was-validated");
      if (!form.checkValidity()) return;
      var out = document.querySelector(form.getAttribute("data-result"));
      if (out) {
        out.className = "alert alert-success mt-3";
        out.textContent = "Thank you, " + form.elements.name.value + ". Your message was checked successfully. (This is a front-end demonstration, so nothing is sent.)";
      }
      form.reset();
      form.classList.remove("was-validated");
    });
  });

  /* 8. Back-to-top button appears after scrolling down */
  var toTop = document.getElementById("toTop");
  if (toTop) {
    window.addEventListener("scroll", function () { toTop.classList.toggle("show", window.scrollY > 400); });
    toTop.addEventListener("click", function () { window.scrollTo({ top: 0, behavior: "smooth" }); });
  }
})();
