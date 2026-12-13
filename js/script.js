(function () {
    var form = document.getElementById("contact-form");
    var status = document.getElementById("form-status");
    if (!form || !status) return;

    form.addEventListener("submit", function (event) {
        event.preventDefault();
        // required counts spaces as filled, so a blank name or message was
        // posted and shown as sent.
        ["cf-name", "cf-email", "cf-subject", "cf-message"].forEach(function (id) {
            var field = document.getElementById(id);
            if (field) field.value = field.value.trim();
        });
        if (!form.checkValidity()) {
            form.reportValidity();
            return;
        }

        var button = form.querySelector('button[type="submit"]');
        var original = button.textContent;
        button.disabled = true;
        button.textContent = "Sending…";
        status.textContent = "";
        status.className = "form-status";

        fetch("/", {
            method: "POST",
            headers: { "Content-Type": "application/x-www-form-urlencoded" },
            body: new URLSearchParams(new FormData(form)).toString()
        })
            .then(function (response) {
                if (!response.ok) {
                    throw new Error("Request failed");
                }
                form.reset();
                status.className = "form-status success";
                status.textContent = "Sent. I'll get back to you soon.";
            })
            .catch(function () {
                status.className = "form-status error";
                status.textContent = "Not sent. Please try again, or email mwambamule06@gmail.com.";
            })
            .finally(function () {
                button.disabled = false;
                button.textContent = original;
            });
    });
})();
