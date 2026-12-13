// Without JS the form posts straight to Formspree, which shows its own
// confirmation page (or redirects to /thanks.html if configured there).
document.addEventListener("DOMContentLoaded", function () {
  var form = document.getElementById("pilot-form");
  if (!form || !window.fetch || !window.FormData) return;

  var button = form.querySelector('button[type="submit"]');
  var buttonText = button.textContent;
  var errorBox = form.querySelector(".form-error");
  var success = document.querySelector(".form-success");

  function showError(message) {
    errorBox.textContent = message;
    errorBox.hidden = false;
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    errorBox.hidden = true;
    button.disabled = true;
    button.textContent = "Sending...";

    fetch(form.action, {
      method: "POST",
      body: new FormData(form),
      headers: { Accept: "application/json" }
    })
      .then(function (response) {
        if (response.ok) {
          form.reset();
          form.hidden = true;
          success.hidden = false;
          success.focus();
          return;
        }
        return response.json().then(
          function (data) {
            var messages = data && data.errors
              ? data.errors.map(function (e) { return e.message; }).join(" ")
              : "";
            showError(messages || "Sorry, something went wrong. Please try again in a moment.");
          },
          function () {
            showError("Sorry, something went wrong. Please try again in a moment.");
          }
        );
      })
      .catch(function () {
        showError("We couldn't send your details. Check your connection and try again.");
      })
      .then(function () {
        button.disabled = false;
        button.textContent = buttonText;
      });
  });
});
