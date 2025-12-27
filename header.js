let signin = document.getElementById("signin");
  

signin.addEventListener("click", (e) => {
    e.preventDefault();
    window.location.href = "signup.html";
});

// let greet = document.getElementById("greet");
// let user = JSON.parse(localStorage.getItem("loggedInUser"))

// if(user && greet) {
//     greet.innerText =`${user.name}`;
// }

let welcome = document.getElementById("welcome"); // span inside #welcome
let signinBtn = document.getElementById("signin");

let loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));

if (loggedInUser) {
    welcome.innerText = `Welcome! ${loggedInUser.name}` // Show logged-in name
    signinBtn.style.display = "none";      // when user login successfully then I want that signin button will disappear
    signinBtn.innerText = "Logout";
    signinBtn.style.display = "inline-block";
    // window.localStorage.clear();
    signinBtn.addEventListener("click", () => {
        localStorage.removeItem("loggedUser");
        window.location.href = "login.html";
    });
} else {
    welcome.innerText = "Welcome! Chai Lover..."; // Default text
    signinBtn.style.display = "inline-block"; // Show Sign In
}