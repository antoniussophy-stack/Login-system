// ~ HTML Elements
// sign in 
var signInEmail = document.getElementById("signInEmail");
var signInPassword = document.getElementById("signInPassword");
var signInBtn = document.querySelector(".signInBtn")

var emailRegex = /^((?!\.)[\w-_.]*[^.])(@\w+)(\.\w+(\.\w+)?[^.\W])$/;
var passwordRegex = /[0-9]{8,}/

// ~ App varibales
var users = [];
if (localStorage.getItem("users") != null) {
    users = JSON.parse(localStorage.getItem("users"))
}

// ~ functions
function validate(Regex, elemnet) {
    if (Regex.test(elemnet.value)) {
        Correct()
        return true;
    }
    else {
        inCorrect()
        return false;
    }
}

function resetAllinput() {
    signUpName.value = "",
        signUpEmail.value = "",
        signUpPassword.value = ""
}

function inCorrect() {
    var VarIncorrect = document.querySelector(".check");
    VarIncorrect.innerText = ''
    VarIncorrect.append("incorrect email or password")
    VarIncorrect.classList.remove("d-none", "text-success")
    VarIncorrect.classList.add("d-block", "text-danger")
}

function Correct() {
    var Varcorrect = document.querySelector(".check");
    Varcorrect.innerText = ''
    Varcorrect.append("succes")
    Varcorrect.classList.remove("d-none", "text-danger")
    Varcorrect.classList.add("d-block", "text-success")
}

// ~ Event
signInBtn.addEventListener("click", function () {
    if (validate(emailRegex, signInEmail) &&
        validate(passwordRegex, signInPassword)) {
        var users = JSON.parse(localStorage.getItem("users")) || [];

        // console.log(users);

        for (var i = 0; i < users.length; i++) {

            if (signInEmail.value === users[i].email && signInPassword.value === users[i].password) {
                window.location.href = "./html/home.html"
                Correct()
            } else {
                inCorrect();
            }
        }
    }

}
)






