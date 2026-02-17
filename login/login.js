const form = document.querySelector(".login-form");

form.addEventListener("submit", async function (e) {
  e.preventDefault(); // page reload थांबवतो

  const email = document.querySelector('input[type="email"]').value.trim();
  const password = document.querySelector('input[type="password"]').value.trim();
  const rememberMe = document.querySelector('input[type="checkbox"]').checked;

  // Validation
  if (!email || !password) {
    alert("Email आणि Password दोन्ही भर");
    return;
  }

  const loginData = {
    email: email,
    password: password
  };

  try {
    const res = await fetch("http://localhost:4000/api/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(loginData)
    });

    const data = await res.json();

    if (!res.ok) {
      throw new Error(data.message || "Login Failed");
    }

    // ✅ Login success
    alert("Login Successful");

    // token असेल तर
    if (rememberMe && data.token) {
      localStorage.setItem("token", data.token);
    }

    window.location.href = "dashboard.html";

  } catch (error) {
    alert(error.message);
  }
});
