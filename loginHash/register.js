const form = document.getElementById("registerForm");

form.addEventListener("submit",(e) => {
  e.preventDefault(); 

  let fromData = new FormData(form)

  const name = fromData.get("name");
  const email = fromData.get("email");
  const password = fromData.get("password");

  const userData = {
    name: name,
    email: email,
    password: password
  };

  console.log(userData)

  fetch("http://localhost:4000/api/add", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(userData)
  })
    .then(res => res.json())

    .then(data => {

      if (data.success) {

        alert("Registration Successfull");
        window.location.href = "./register.html";
      } 
      else {
        alert("Registration Failed");
      }
    })
});


