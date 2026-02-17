// let sname = document.getElementById("username").value;
//  let pass = document.getElementById("password").value;

//   let data = {
//      username: sname,
//      password: pass,
//   };


//   function sendData() {
//     fetch("http://localhost:3000/info/add", {
//       method: "POST",

//       headers: {
//         "content-type": "aplication/json",
//       },

//       body: JSON.stringify(data),
//     })
//       .then((res) => res.json())

//       .then((data) => console.log(data));
//   }




function login() {
  let sname = document.getElementById("username").value;
  let pass = document.getElementById("password").value;

  console.log(sname , pass)

  let data = {
    username: sname,
    password: pass,
  };

 
    fetch("http://localhost:3000/info/add", {
      method: "POST",

      headers: {
        "content-type": "application/json",
      },

      body: JSON.stringify(data),
    })
      .then((res) => res.json())

      .then((data) => console.log(data));

      if(data.success){
        alert("user added")
      }   
}
