const number = document.getElementById("number");
const firstName = document.getElementById("first-name");
const lastName = document.getElementById("last-name");
const btnSignUp = document.getElementById("signup");
const signIn = document.getElementById("signin");
const registerForm = document.querySelector(".registerForm");
const title = document.querySelector(".title");
const welcome = document.querySelector(".welcome");
const inputGroup = document.querySelectorAll(".input-group");

console.log(inputGroup);
signIn.addEventListener("click", () => {
  let islogin = "";
  fetch("https://1ae8644a4ad4.ngrok-free.app/api/auth/verify-code")
    .then((res) => res.json())
    .then((dataPhone) => (islogin = dataPhone.phone));
  if (islogin == number.value) {
    registerForm.classList.add("hidden");
    signIn.style.display = "none";
    title.style.display = "none";
    welcome.classList.add("show");
  } else {
    inputGroup.forEach((input) => {
      input.classList.remove("hidden");
    });
    signIn.style.display = "none";
    btnSignUp.classList.remove("hidden");
    title.innerText = "Sign up";

    btnSignUp.addEventListener("click", () => {
      console.log(number.value);
      console.log(firstName.value);
      console.log(lastName.value);
      fetch("https://1ae8644a4ad4.ngrok-free.app/api/auth/verify-code", {
        method: "POST",
        body: JSON.stringify({
          phone: number.value,
          firstname: firstName.value,
          lastname: lastName.value,
        }),
        headers: {
          "Content-type": "application/json; charset=UTF-8",
        },
      });
    });
  }
});
