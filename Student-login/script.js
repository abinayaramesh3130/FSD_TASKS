


function validateLogin() {

    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;

    if (username === "A@2008" && password === "30068") {

        document.getElementById("message").innerHTML =
            "Login Successful! Welcome Student.";

        document.getElementById("message").style.color = "Blue";

    } else {

        document.getElementById("message").innerHTML =
            "Invalid Username or Password.";

        document.getElementById("message").style.color = "Yellow";
    }

    return false;
}



