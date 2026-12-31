// Contact form.
//
// SETUP: get a free access key at https://web3forms.com using
// cowleselectric@yahoo.com (the key arrives in that inbox) and paste it below.
// Messages then go straight to that inbox. The key is safe to be public.
//
// Until a key is set, "Send" opens the visitor's own email app with the
// message already filled in and addressed to Cowles Electric.
const ACCESS_KEY = "";

const EMAIL = "cowleselectric@yahoo.com";
const form = document.querySelector("#contact-form");
const status = document.querySelector("#form-status");
const button = form.querySelector("button[type=submit]");

function show(message, isError) {
  status.textContent = message;
  status.classList.toggle("error", Boolean(isError));
}

function openEmailApp(data) {
  const lines = ["Name", "Phone", "Email", "Property type", "Message"].map(
    (label) => `${label}: ${data.get(label === "Property type" ? "property" : label.toLowerCase()) || "-"}`
  );
  const subject = encodeURIComponent("Electrical evaluation request");
  window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${encodeURIComponent(lines.join("\r\n"))}`;
  show(`Your email app should open with the message ready. Press send there to finish. If nothing opens, call 714-519-8445 or email ${EMAIL}.`);
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  const data = new FormData(form);

  if (!ACCESS_KEY) {
    openEmailApp(data);
    return;
  }

  data.append("access_key", ACCESS_KEY);
  data.append("subject", "Electrical evaluation request from the website");
  data.append("from_name", "Cowles Electric website");

  button.disabled = true;
  show("Sending your message.");
  try {
    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: { Accept: "application/json" },
      body: data,
    });
    const result = await response.json();
    if (!response.ok || !result.success) throw new Error(result.message);
    form.reset();
    show("Message sent. We will get back to you to set up a time.");
  } catch (error) {
    show("Your message did not go through. Please try again, or call 714-519-8445.", true);
  } finally {
    button.disabled = false;
  }
});
