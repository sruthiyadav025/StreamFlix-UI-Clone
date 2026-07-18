document.querySelector(".signin").addEventListener("click", function () {
    alert("Sign In feature coming soon!");
});

document.querySelector(".email-box button").addEventListener("click", function () {

    const email = document.querySelector(".email-box input").value;

    if(email === ""){
        alert("Please enter your email address.");
    }
    else{
        alert("Welcome to StreamFlix!");
    }

});