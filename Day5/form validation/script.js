let form = document.getElementById("loginForm");
let username = document.getElementById("username");
let password = document.getElementById("password");
let userError = document.getElementById("userError");
let passError = document.getElementById("passError");


form.addEventListener("submit", function (e) {
e.preventDefault(); 


let isValid = true;
if (username.value === "") {
userError.innerText = "Username cannot be empty";
isValid = false;
} else {
userError.innerText = "";
}

if (password.value === "") {
passError.innerText = "Password cannot be empty";
isValid = false;
} else {
passError.innerText = "";
}


if (isValid) {
alert("Login Successful!");
}
});