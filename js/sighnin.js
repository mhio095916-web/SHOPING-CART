let username = document.querySelector("#username");
let password = document.querySelector("#password");
let btn = document.querySelector("#sign_in");

btn.addEventListener("click", function (e) {
    // 1. منع إعادة تحميل الصفحة الافتراضية للنموذج
    e.preventDefault();

    if (username.value === "" || password.value === "") {
        alert("Complet All Input Please: ");
    } else {
        // 2. جلب القيم من الـ LocalStorage داخل الحدث لضمان قراءة أحدث قيمة مخزنة
        let getUser = localStorage.getItem("username");
        let getPassword = localStorage.getItem("password");

        // 3. المقارنة بالشكل الصحيح
        if (getUser && getUser.trim() === username.value.trim() && getPassword && getPassword.trim() === password.value.trim()) {
            btn.style.backgroundColor = "#d4af37";
            btn.style.color = "#121212";
            btn.style.borderColor = "#121212";
            
            setTimeout(() => {
                window.location = "index.html";
                btn.style.display = "none"
            }, 900);
        } else {
            alert("username or password is wrong ");
        }
    }
});