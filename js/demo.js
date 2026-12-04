(() => {
  const loginForm = document.getElementById("login-form");
  const registerForm = document.getElementById("register-form");

  if (loginForm) {
    const feedback = document.getElementById("login-feedback");
    loginForm.addEventListener("submit", (event) => {
      event.preventDefault();
      feedback.textContent = "";
      feedback.classList.remove("error");
      if (!loginForm.reportValidity()) return;
      feedback.textContent = "O formulário está válido. A autenticação real não está disponível nesta demonstração.";
    });
  }

  if (registerForm) {
    const feedback = document.getElementById("register-feedback");
    const password = document.getElementById("new-password");
    const confirmation = document.getElementById("confirm-password");

    registerForm.addEventListener("submit", (event) => {
      event.preventDefault();
      feedback.textContent = "";
      feedback.classList.remove("error");
      if (!registerForm.reportValidity()) return;

      if (password.value !== confirmation.value) {
        feedback.classList.add("error");
        feedback.textContent = "As palavras-passe não coincidem. Verifica os dois campos.";
        confirmation.focus();
        return;
      }

      feedback.textContent = "Os campos foram validados. A criação de conta real não está disponível nesta demonstração.";
    });
  }
})();