// ===============================
// PASSWORD TOGGLE
// ===============================

function togglePassword(id, icon) {

    const input = document.getElementById(id);

    if (input.type === "password") {

        input.type = "text";

        icon.innerHTML =
        '<i class="fa-solid fa-eye-slash"></i>';

    }

    else {

        input.type = "password";

        icon.innerHTML =
        '<i class="fa-solid fa-eye"></i>';

    }
}

// ===============================
// DARK MODE
// ===============================

const themeToggle =
document.getElementById("themeToggle");

if (themeToggle) {

    const darkMode =
    localStorage.getItem("darkMode");

    if (darkMode === "enabled") {

        document.body.classList.add("dark");

        themeToggle.innerHTML =
        '<i class="fa-solid fa-sun"></i>';

    }

    themeToggle.addEventListener("click", () => {

        document.body.classList.toggle("dark");

        if (
            document.body.classList.contains("dark")
        ) {

            localStorage.setItem(
                "darkMode",
                "enabled"
            );

            themeToggle.innerHTML =
            '<i class="fa-solid fa-sun"></i>';

        }

        else {

            localStorage.setItem(
                "darkMode",
                "disabled"
            );

            themeToggle.innerHTML =
            '<i class="fa-solid fa-moon"></i>';

        }

    });

}

// ===============================
// PASSWORD STRENGTH METER
// ===============================

const passwordInput =
document.getElementById("password");

if (passwordInput) {

    passwordInput.addEventListener(
        "input",
        checkPasswordStrength
    );

}

function checkPasswordStrength() {

    const password =
    document.getElementById("password").value;

    const strengthFill =
    document.getElementById("strengthFill");

    const strengthText =
    document.getElementById("strengthText");

    let score = 0;

    const hasLength =
    password.length >= 8;

    const hasUpper =
    /[A-Z]/.test(password);

    const hasLower =
    /[a-z]/.test(password);

    const hasNumber =
    /[0-9]/.test(password);

    const hasSpecial =
    /[^A-Za-z0-9]/.test(password);

    updateRule(
        "ruleLength",
        hasLength
    );

    updateRule(
        "ruleUpper",
        hasUpper
    );

    updateRule(
        "ruleLower",
        hasLower
    );

    updateRule(
        "ruleNumber",
        hasNumber
    );

    updateRule(
        "ruleSpecial",
        hasSpecial
    );

    if (hasLength) score++;
    if (hasUpper) score++;
    if (hasLower) score++;
    if (hasNumber) score++;
    if (hasSpecial) score++;

    if (score <= 2) {

        strengthFill.style.width = "33%";
        strengthFill.style.background = "#ff5252";

        strengthText.innerText =
        "Weak Password";

    }

    else if (score <= 4) {

        strengthFill.style.width = "66%";
        strengthFill.style.background = "#ffc107";

        strengthText.innerText =
        "Medium Password";

    }

    else {

        strengthFill.style.width = "100%";
        strengthFill.style.background = "#00e676";

        strengthText.innerText =
        "Strong Password";

    }

}

function updateRule(id, valid) {

    const rule =
    document.getElementById(id);

    if (!rule) return;

    rule.innerHTML = valid
        ? "✅ " + rule.innerText.substring(2)
        : "❌ " + rule.innerText.substring(2);

}

// ===============================
// SIGNUP
// ===============================

const signupForm =
document.getElementById("signupForm");

if (signupForm) {

    signupForm.addEventListener(
        "submit",
        function (e) {

            e.preventDefault();

            const fullName =
            document.getElementById("fullName")
            .value.trim();

            const email =
            document.getElementById("email")
            .value.trim()
            .toLowerCase();

            const phone =
            document.getElementById("phone")
            .value.trim();

            const password =
            document.getElementById("password")
            .value;

            const confirmPassword =
            document.getElementById(
                "confirmPassword"
            ).value;

            const message =
            document.getElementById(
                "signupMessage"
            );

            const passwordRegex =
            /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/;

            if (
                !passwordRegex.test(password)
            ) {

                message.className =
                "error";

                message.innerText =
                "Password does not meet requirements.";

                return;

            }

            if (
                password !== confirmPassword
            ) {

                message.className =
                "error";

                message.innerText =
                "Passwords do not match.";

                return;

            }

            let users =
            JSON.parse(
                localStorage.getItem("users")
            ) || [];

            const existingUser =
            users.find(
                user =>
                user.email === email
            );

            if (existingUser) {

                message.className =
                "error";

                message.innerText =
                "Email already registered.";

                return;

            }

            const user = {

                fullName,
                email,
                phone,
                password

            };

            users.push(user);

            localStorage.setItem(
                "users",
                JSON.stringify(users)
            );

            message.className =
            "success";

            message.innerText =
            "Registration successful!";

            const modal =
            document.getElementById(
                "successModal"
            );

            modal.style.display =
            "flex";

        }
    );

}

// ===============================
// CONTINUE BUTTON
// ===============================

const continueBtn =
document.getElementById(
    "continueBtn"
);

if (continueBtn) {

    continueBtn.addEventListener(
        "click",
        () => {

            window.location.href = "index.html";
        }
    );

}

// ===============================
// LOGIN
// ===============================

const loginForm =
document.getElementById("loginForm");

if (loginForm) {

    loginForm.addEventListener(
        "submit",
        function (e) {

            e.preventDefault();

            const email =
            document.getElementById(
                "loginEmail"
            )
            .value
            .trim()
            .toLowerCase();

            const password =
            document.getElementById(
                "loginPassword"
            ).value;

            const message =
            document.getElementById(
                "loginMessage"
            );

            const loginBtnText =
            document.getElementById(
                "loginBtnText"
            );

            loginBtnText.innerText =
            "Logging In...";

            setTimeout(() => {

                const users =
                JSON.parse(
                    localStorage.getItem(
                        "users"
                    )
                ) || [];

                const user =
                users.find(
                    u =>
                    u.email === email &&
                    u.password === password
                );

                if (user) {

                    message.className =
                    "success";

                    message.innerText =
                    "Login Successful";

                    const welcomeUser =
                    document.getElementById(
                        "welcomeUser"
                    );

                    welcomeUser.innerText =
                    `Welcome Back, ${user.fullName}!`;

                    document
                    .getElementById(
                        "loginSuccessModal"
                    )
                    .style.display =
                    "flex";

                    if (
                        document.getElementById(
                            "rememberMe"
                        ).checked
                    ) {

                        localStorage.setItem(
                            "rememberedUser",
                            email
                        );

                    }

                }

                else {

                    message.className =
                    "error";

                    message.innerText =
                    "Invalid Email or Password";

                }

                loginBtnText.innerText =
                "Login";

            }, 1200);

        }
    );

}

// ===============================
// LOGIN MODAL
// ===============================

function closeLoginModal() {

    document.getElementById(
        "loginSuccessModal"
    ).style.display = "none";

}

// ===============================
// REMEMBER ME
// ===============================

window.addEventListener(
    "load",
    () => {

        const rememberedEmail =
        localStorage.getItem(
            "rememberedUser"
        );

        const loginEmail =
        document.getElementById(
            "loginEmail"
        );

        if (
            rememberedEmail &&
            loginEmail
        ) {

            loginEmail.value =
            rememberedEmail;

        }

    }
);

// ===============================
// FORGOT PASSWORD
// ===============================

function forgotPassword() {

    const email = prompt(
        "Enter your registered email:"
    );

    if (!email) return;

    const users =
    JSON.parse(
        localStorage.getItem("users")
    ) || [];

    const user =
    users.find(
        u =>
        u.email ===
        email.toLowerCase()
    );

    if (user) {

        alert(
            "Demo Project:\n\nYour password is: " +
            user.password
        );

    }

    else {

        alert(
            "No account found with that email."
        );

    }

}