(function () {
  var WORKER = "https://mainsound-trial.mainsound-worker.workers.dev/feedback";
  var form = document.getElementById("feedback-form");
  if (!form) return;

  var message = document.getElementById("feedback-message");
  var counter = document.getElementById("feedback-count");
  var status = document.getElementById("feedback-status");
  var button = document.getElementById("feedback-submit");

  function attr(name) {
    return form.getAttribute(name) || "";
  }

  function setStatus(kind, text) {
    status.className = "feedback-status" + (kind ? " " + kind : "");
    status.textContent = text;
  }

  function updateCount() {
    counter.textContent = String(message.value.length) + " / 4000";
  }

  function field(id) {
    var el = document.getElementById(id);
    return el ? el.value : "";
  }

  message.addEventListener("input", updateCount);
  updateCount();

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    if (!message.value.trim()) {
      setStatus("error", attr("data-msg-empty"));
      return;
    }
    button.disabled = true;
    setStatus("", "");
    fetch(WORKER, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        message: message.value,
        category: field("feedback-category"),
        name: field("feedback-name"),
        email: field("feedback-email"),
        device: field("feedback-device"),
        version: field("feedback-version"),
        website: field("website"),
        lang: attr("data-lang") || "en"
      })
    }).then(function (res) {
      if (res.status === 200) {
        form.reset();
        updateCount();
        setStatus("ok", attr("data-msg-success"));
        return;
      }
      if (res.status === 429) {
        setStatus("error", attr("data-msg-rate"));
        return;
      }
      if (res.status === 413) {
        setStatus("error", attr("data-msg-large"));
        return;
      }
      if (res.status === 400) {
        setStatus("error", attr("data-msg-invalid"));
        return;
      }
      setStatus("error", attr("data-msg-error"));
    }).catch(function () {
      setStatus("error", attr("data-msg-error"));
    }).then(function () {
      button.disabled = false;
    });
  });
})();
