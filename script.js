
"use strict";

// RenderのURL
const API_URL =
  "https://clientlogger-api.onrender.com/api/log";

const consentCheckbox = document.getElementById("consent");
const sendButton = document.getElementById("sendButton");
const statusText = document.getElementById("status");

consentCheckbox.addEventListener("change", () => {
  sendButton.disabled = !consentCheckbox.checked;

  statusText.textContent = consentCheckbox.checked
    ? "送信に同意しました。"
    : "同意すると送信できます。";
});

sendButton.addEventListener("click", async () => {
  if (!consentCheckbox.checked) {
    return;
  }

  sendButton.disabled = true;
  statusText.textContent = "送信中...";

  const payload = {
    consent: true,
    language: navigator.language,
    timezone:
      Intl.DateTimeFormat().resolvedOptions().timeZone,
    screen_width: screen.width,
    screen_height: screen.height,
    page: location.pathname
  };

  try {
    const response = await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(payload)
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(
        result.error || `HTTP ${response.status}`
      );
    }

    statusText.textContent = "送信に成功しました。";
    sendButton.textContent = "送信完了";
    consentCheckbox.disabled = true;

  } catch (error) {
    console.error("ClientLogger:", error);

    statusText.textContent =
      "送信に失敗しました。時間をおいて再度お試しください。";

    sendButton.disabled = false;
  }
});
