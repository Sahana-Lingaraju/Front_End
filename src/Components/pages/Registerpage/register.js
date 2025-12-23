document.addEventListener("DOMContentLoaded", () => {
  const page = window.location.pathname.split("/").pop();


  const getUsers = () => JSON.parse(localStorage.getItem("stm_users")) || [];
  const setUsers = (users) => localStorage.setItem("stm_users", JSON.stringify(users));
  const setLoggedIn = (user) => localStorage.setItem("stm_logged_in", JSON.stringify(user));


  if (page === "register.html") {
    const registerForm = document.getElementById("registerForm");
    const clearBtn = document.getElementById("clearBtn");
    const regMsg = document.getElementById("regMsg");

    registerForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const name = document.getElementById("regName").value.trim();
      const email = document.getElementById("regEmail").value.trim();
      const password = document.getElementById("regPassword").value.trim();

      const users = getUsers();

      
      if (users.some((u) => u.email === email)) {
        regMsg.textContent = "Account already exists with this email!";
        regMsg.style.color = "red";
        return;
      }

    
      users.push({ name, email, password });
      setUsers(users);

      
      window.location.href = "index.html";
    });

   
    clearBtn.addEventListener("click", () => {
      document.getElementById("regName").value = "";
      document.getElementById("regEmail").value = "";
      document.getElementById("regPassword").value = "";
      regMsg.textContent = "";
    });
  }
});