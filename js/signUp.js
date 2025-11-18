// sign up 
var signUpName = document.getElementById("signUpName")
var signUpEmail = document.getElementById("signUpEmail");
var signUpPassword = document.getElementById("signUpPassword");
var signUpBtn = document.querySelector(".signUpBtn")

// document.querySelector(".wel").innerHTML = `welcaome ${signUpName.value}`;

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
    VarIncorrect.append("email already exists")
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
signUpBtn.addEventListener("click", function () {
    if (validate(emailRegex, signUpEmail) &&
        validate(passwordRegex, signUpPassword)) {
        var user = {
            name: signUpName.value,
            email: signUpEmail.value,
            password: signUpPassword.value
        }

        var emailExists = users.some(function (e) {
            return e.email === user.email;
        });

        if (emailExists) {
            inCorrect();
        } else {
            users.push(user);
            localStorage.setItem("users", JSON.stringify(users));
            resetAllinput();
            Correct();
        }

        // var users = JSON.parse(localStorage.getItem("users")) || [];

        // var user = {
        //     name: signUpName.value,
        //     email: signUpEmail.value,
        //     password: signUpPassword.value
        // }

        // if (users.length == 0) {
        //     users.push(user);
        //     localStorage.setItem("users", JSON.stringify(users));
        //     resetAllinput();
        //     Correct()
        // } else {
        //     for (var i = 0; i < users.length; i++) {
        //         if (signUpEmail.value === users[i].email && signUpPassword.value === users[i].password) {
        //             inCorrect();
        //         } else {
        //             users.push(user);
        //             localStorage.setItem("users", JSON.stringify(users));
        //             resetAllinput();
        //             Correct()
        //         }
        //     }
        // }

        console.log(users);

    }
})




