let username = document.querySelector("#username")
let email = document.querySelector("#email")
let password = document.querySelector("#password")

let btn = document.querySelector("#sign_up")

btn.addEventListener("click", function (x){
    x.preventDefault()

    if (username.value === "" || email.value === "" || password.value === "") {
        alert("Complet All Input Pleas : ")
    } else {
        localStorage.setItem("username", username.value)
        localStorage.setItem("email", email.value)
        localStorage.setItem("password", password.value)
        btn.style.backgroundColor = "#d4af37";
        btn.style.color = "#121212";
        btn.style.borderColor = "#121212";
        setTimeout(() => {
            window.location = "signin.html"
        }, 1200)
    }
})

// mohamad
// moo@gmail.com
// 125125