function goLogin() {
  window.location.href = "login.html";
}

function goDashboard() {
  window.location.href = "dashboard.html";
}

function goProfile() {
  window.location.href = "profile.html";
}
function login() {
  let email = document.getElementById("email").value;

  if (email === "") {
    document.getElementById("message").innerText = "Enter email";
  } else {
    // store user info in browser
    localStorage.setItem("user", email);

    window.location.href = "dashboard.html";
  }
}