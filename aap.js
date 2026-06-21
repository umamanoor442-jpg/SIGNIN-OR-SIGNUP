function signUp(){
var email=document.getElementById("s-email").value
var pass=document.getElementById("s-pass").value
localStorage.setItem("Email",email)
localStorage.setItem("Password",pass)
location.href="./signin.html"
}
function signIn(){
    var email=document.getElementById("l-email").value
var pass=document.getElementById("l-pass").value
if(localStorage.getItem("Email")==email && localStorage.getItem("Password")==pass ){
    alert("welcome User")
}
else{
    alert("signup kar ke aao")
}
}
