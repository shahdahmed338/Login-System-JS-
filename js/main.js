//signup variable
var nameSign = document.getElementById("nameSign");
var emailSign = document.getElementById("emailSign");
var passSign = document.getElementById("passSign");
var signUp = document.getElementById("signUp");
var inputRequire = document.querySelector(".inputRequire");
//login variable
var emailLogin = document.getElementById("emailLogin");
var passLogin = document.getElementById("passLogin");
var login = document.getElementById("login");
var allUsers = [];

if (localStorage.getItem("users") !== null) {
  allUsers = JSON.parse(localStorage.getItem("users"));
}

function signUpUser() {
      var user = {
    name: nameSign.value,
    email: emailSign.value,
    password: passSign.value,
  };
  if (nameSign.value == "" || emailSign.value == "" || passSign.value == "") {
    document.getElementById("exist").innerHTML =
      '<p class="text-danger text-center  mb-3 inputRequire"> All Inputs is Required</p>';
    return;
  }
  if (isEmailExist() == false) {
    document.getElementById("exist").innerHTML =
      '<p class="text-danger text-center  mb-3 inputRequire">email already exists</p>';
  }

else{
      allUsers.push(user);
  console.log(allUsers);
  localStorage.setItem("users", JSON.stringify(allUsers));
   document.getElementById("exist").innerHTML =
      '<p class="text-success text-center  mb-3 inputRequire">Success</p>';
}
  
}


////////////////////login

// check email exist
function isEmailExist() {
  for (var i = 0; i < allUsers.length; i++) {
    if (emailSign.value == allUsers[i].email) {
      return false;
    }
  }
}
// welcome user
var userName=localStorage.getItem('userName');
if(userName){
document.getElementById('welcome').innerHTML="Welcome  "+ userName;
}
//for check inputs is empty or not
function isLoginEmpty() {

    if (emailLogin.value == "" || passLogin.value == "") {
        return false
    } else {
        return true
    }
}
function loginUser() {
      if (isLoginEmpty() == false) {
        document.getElementById('incorrect').innerHTML = '<p class="text-danger m-3">All inputs is required</p>'
        return false
    }
  for (var i = 0; i < allUsers.length; i++) {
    if ( emailLogin.value == allUsers[i].email && passLogin.value == allUsers[i].password ) {
localStorage.setItem('userName',allUsers[i].name);
 window.location.href = "home.html";
    }
    else{
 document.getElementById('incorrect').innerHTML = '<p class="text-danger m-3">Invalid email or password </p>'
 
    }
   
  }
}

//log out
function logOut(){
    localStorage.removeItem('userName');
     window.location.href = "index.html";
}




