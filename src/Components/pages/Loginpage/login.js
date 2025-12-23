document.addEventListener("DOMContentLoaded", () => {
  const page = window.location.pathname.split("/").pop();


  const getUsers = () => JSON.parse(localStorage.getItem("stm_users")) || [];
  const setLoggedIn = (user) => localStorage.setItem("stm_logged_in", JSON.stringify(user));
  const getLoggedIn = () => JSON.parse(localStorage.getItem("stm_logged_in"));
 
  if (page === "login.html" || page === "") {
    const loginForm = document.getElementById("loginForm");
    const loginMsg = document.getElementById("loginMsg");

    const loggedIn = getLoggedIn();
    if (loggedIn) window.location.href = "register.html";

    loginForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const email = document.getElementById("loginEmail").value.trim();
      const password = document.getElementById("loginPassword").value.trim();
      const users = getUsers();

      const validUser = users.find(
        (u) => u.email === email && u.password === password
      );

      if (validUser) {
        setLoggedIn(validUser);
        loginMsg.textContent = "Login successful! Redirecting...";
        loginMsg.style.color = "green";
        setTimeout(() => (window.location.href = "register.html"), 1000);
      } else {
        loginMsg.textContent = "Invalid credentials! Try again.";
        loginMsg.style.color = "red";
      }
    });
  }
});