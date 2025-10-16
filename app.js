const number = document.getElementById('number')
const firstName = document.getElementById('first-name')
const lastName = document.getElementById('last-name')
const btnSignUp = document.getElementById('signup')

btnSignUp.addEventListener('click' , () => {
    fetch('')
})




document.getElementById("loginForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const email = document.getElementById("number").value;
  const password = passwordInput.value;

  console.log("Email:", email);
  console.log("Password:", password);

  alert("Login successful! (Demo only)");
});

document.getElementById("btn").addEventListener("click", () => {
  const isverify = fetch(
    "https://1ae8644a4ad4.ngrok-free.app/api/auth/verify-code"
  )
    .then((res) => res.json())
    .then((data) => console.log(data));

  if (data.error == "not found") {
  }
});
