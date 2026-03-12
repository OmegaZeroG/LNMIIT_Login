window.addEventListener("load", () => {
  setTimeout(() => {
    const USERNAME = username;
    const PASSWORD = password;

    const usernameInput = document.querySelector(
      'input[type="text"], input[name="username"]',
    );
    const passwordInput = document.querySelector('input[type="password"]');
    const loginButton = document.querySelector('input[type="submit"], button');

    if (!usernameInput || !passwordInput || !loginButton) return;

    usernameInput.value = USERNAME;
    passwordInput.value = PASSWORD;

    loginButton.click();

    setTimeout(() => {
      chrome.runtime.sendMessage({ action: "closeTab" });
    }, 200);
  }, 1500);
});
