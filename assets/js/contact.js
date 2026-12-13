/* Contact form — same EmailJS service, template and public key as the original portfolio,
   sent through the official EmailJS browser SDK (emailjs-com@3), exactly as before. */
(() => {
  const EMAILJS_PUBLIC_KEY = "cmxo1-ZrPBxZifeuM";
  const EMAILJS_SERVICE_ID = "service_3dl402w";
  const EMAILJS_TEMPLATE_ID = "template_zqi103p";

  const form = document.getElementById("contact-form");
  if (!form) return;
  const status = document.getElementById("contactStatus");
  const submitButton = form.querySelector('button[type="submit"]');
  const originalLabel = submitButton ? submitButton.innerHTML : "";

  const setStatus = (message, state) => {
    if (!status) return;
    status.textContent = message;
    status.classList.remove("is-error", "is-success");
    if (state) status.classList.add(state);
  };

  if (window.emailjs) window.emailjs.init(EMAILJS_PUBLIC_KEY);

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    if (!window.emailjs) {
      setStatus("The email library could not load. Check your connection or use the direct email link.", "is-error");
      return;
    }
    if (submitButton) { submitButton.disabled = true; submitButton.innerHTML = "<span>Sending message…</span>"; }
    setStatus("Sending your message…");

    window.emailjs.sendForm(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, form).then(
      () => {
        form.reset();
        setStatus("Your message has been sent. Thank you for reaching out.", "is-success");
      },
      (error) => {
        const detail = (error && (error.text || error.message)) || "";
        console.error("EmailJS error:", error);
        setStatus("Could not send" + (detail ? " (" + detail + ")" : "") + ". Please use the direct email link instead.", "is-error");
      }
    ).finally(() => {
      if (submitButton) { submitButton.disabled = false; submitButton.innerHTML = originalLabel; }
    });
  });
})();
