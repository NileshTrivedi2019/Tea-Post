let form = document.getElementById("loginform");
// console.log(form)
form.addEventListener("submit", async(e) => {
    e.preventDefault();
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;

    try{
        let response = await fetch("http://localhost:3000/users");
        let users = await response.json();

        let matchedUser = users.find(
            user => user.email === email && user.password === password
        );

        if(matchedUser){
            alert("Login Successful...");

            //^ store logged in 
            localStorage.setItem("loggedInUser", JSON.stringify(matchedUser));

            //^ store loggedInUser to local storage 

            // localStorage.setItem("loggedInUser", JSON.stringify(matchedUser));
            

            //^ redirect
            window.location.href = "header.html";
        } else {
            alert("Oops... User Not Found! Please Create An Account");
        }

        
    } catch (error) {
        console.error(error);
        alert("Server error")
        
    }
})