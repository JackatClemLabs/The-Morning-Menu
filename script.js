// main javascript file

const WEBHOOK_URL = "https://clemjack.app.n8n.cloud/webhook/morning-menu";

const inputEl = document.getElementById("input");
const userOutputEl = document.getElementById("userOutput");
const aiOutputEl = document.getElementById("AIsOutput");

// ===== Send to n8n =====
async function callWebhook(question) {
  const res = await fetch(WEBHOOK_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ question })
  });

  if (!res.ok) throw new Error("Webhook failed");

  return await res.json();
}

// ===== Auto resize =====
function autoResize(el) {
  el.style.height = "auto";
  el.style.height = el.scrollHeight + "px";
}

// ===== Main =====
async function getValue() {
  const msg = inputEl.value.trim();
  if (!msg) return;

  userOutputEl.value = msg;
  aiOutputEl.value = "";  // clear AI box

  autoResize(userOutputEl);
  autoResize(aiOutputEl);

  inputEl.value = "";
  inputEl.focus();

  // SHOW loader
  loader(aiOutputEl);

  try {
    const data = await callWebhook(msg);

    aiOutputEl.value = data.response;
    autoResize(aiOutputEl);

    // HIDE loader
    loader(aiOutputEl);

  } catch (err) {
    console.error(err);

    aiOutputEl.value = "Error contacting AI";
    autoResize(aiOutputEl);

    loader(aiOutputEl);
  }
}

// ===== Enter to send =====
inputEl.addEventListener("keydown", function (e) {
  if (e.key === "Enter" && !e.shiftKey) {
    e.preventDefault();
    getValue();
  }
});
