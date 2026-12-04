(() => {
  const loginForm = document.querySelector('[data-demo="login"]');
  const registerForm = document.querySelector('[data-demo="register"]');
  if (loginForm) {
    const feedback = document.getElementById("login-feedback");
    loginForm.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!loginForm.reportValidity()) return;
      feedback.textContent = "Demonstração: a autenticação não está implementada. Nenhum dado foi enviado.";
    });
  }
  if (registerForm) {
    const feedback = document.getElementById("register-feedback");
    const password = document.getElementById("new-password");
    const confirmation = document.getElementById("confirm-password");
    registerForm.addEventListener("submit", (event) => {
      event.preventDefault();
      feedback.textContent = "";
      if (!registerForm.reportValidity()) return;
      if (password.value !== confirmation.value) {
        feedback.textContent = "As palavras-passe não coincidem. Verifica os dois campos.";
        confirmation.focus();
        return;
      }
      feedback.textContent = "Demonstração: os campos foram validados localmente. A conta não foi criada e nenhum dado foi enviado.";
    });
  }
})();