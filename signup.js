

// let form = document.getElementById("form");
// form.addEventListener("submit", async (e) => {
//     e.preventDefault();
//     let userData = {
//         name : document.getElementById("name").value,
//         email : document.getElementById("email").value,
//         password : document.getElementById("password").value
//     };
//     try{
        
//         let response = await fetch("http://localhost:3000/users",{
//             method:"POST",
//             headers: {
//                 "Content-Type":"application/json"
//             },
//             body:JSON.stringify(userData)
//         }
//         );
//         if(!response.ok){
//             throw new Error("Failed to save data");
//         }
        
//         // else if(userData.email == email){
//         //     alert("user already register")
//         // }
//         let result = await response.json();
//         alert("User Registerd Successfully");
        
//         form.reset();
        
//         console.log(result);
        
//     } catch (error){
//         console.error("Error: ", error);
//         alert("something went wrong")
        
//     }
    
// });


let form = document.getElementById("form");

form.addEventListener("submit", async (e) => {
    e.preventDefault();

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;

    try {
        // Check if user already exists
        let checkResponse = await fetch(`http://localhost:3000/users?email=${email}`);
        let existingUsers = await checkResponse.json();

        if (existingUsers.length > 0) {
            alert("User already registered!");
            return; // stop further execution
        }

        // If not exists, register user
        let userData = { name, email, password };

        let response = await fetch("http://localhost:3000/users", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(userData)
        });

        if (!response.ok) {
            throw new Error("Failed to save data");
        }

        let result = await response.json();
        alert("User Registered Successfully");
        form.reset();
        location.href = "./login.html";
        console.log(result);

    } catch (error) {
        console.error("Error:", error);
        alert("Something went wrong");
    }
});
