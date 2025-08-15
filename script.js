document.addEventListener("DOMContentLoaded", () => {

    const forms = document.querySelectorAll("form");

    forms.forEach(form => {
        form.addEventListener("submit", (e) => {
            const username = form.querySelector("input[name='username']").value.trim();
            const password = form.querySelector("input[name='password']").value.trim();

            if (username.length < 3) {
                alert("Username must be at least 3 characters long.");
                e.preventDefault(); // stop form from submitting
            }

            if (password.length < 6) {
                alert("Password must be at least 6 characters long.");
                e.preventDefault();
            }
        });
    });

});