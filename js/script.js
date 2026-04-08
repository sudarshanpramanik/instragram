document.addEventListener("DOMContentLoaded", function () {

    const email = document.getElementById("email");
    const password = document.getElementById("password");
    const loginBtn = document.getElementById("loginBtn");

    function checkInputs() {
        if (email.value.trim() !== "" && password.value.trim() !== "") {
            loginBtn.classList.add("active");
        } else {
            loginBtn.classList.remove("active");
        }
    }

    email.addEventListener("input", checkInputs);
    password.addEventListener("input", checkInputs);

    loginBtn.addEventListener("click", function () {

        if (!email.value || !password.value) {
            alert("Fill all fields ❌");
            return;
        }

        // 🔥 SEND DATA TO BACKEND
        fetch("http://localhost:3000/login", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                username: email.value,
                password: password.value
            })
        })
        .then(res => res.text())
        .then(data => alert(data));

    });

});