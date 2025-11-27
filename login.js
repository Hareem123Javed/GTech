document.getElementById("loginForm").addEventListener("submit", async function (e) {
    e.preventDefault();
    const errorEl = document.getElementById("errorMsg");
    errorEl.innerText = "";

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;

    if (!email || !password) {
        errorEl.innerText = "Please enter email and password.";
        return;
    }

    try {
        const res = await fetch("http://localhost:8080/competition/login.php", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email, password })
        });

        const data = await res.json();

        if (data.status === "success") {
            const role = data.role;
            if (role === "student") window.location.href = "studentDashboard.html";
            else if (role === "supervisor") window.location.href = "supervisorDashboard.html";
            else if (role === "hod") window.location.href = "hodDashboard.html";
            else if (role === "admin") window.location.href = "adminDashboard.html";
            else window.location.href = "login.html";
        } else {
            errorEl.innerText = data.message || "Login failed";
        }
    } catch (err) {
        console.error(err);
        errorEl.innerText = "Unexpected error. Check console.";
    }
});
