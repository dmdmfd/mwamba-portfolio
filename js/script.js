(function () {
    var form = document.getElementById("contact-form");
    var status = document.getElementById("form-status");
    if (!form || !status) return;

    form.addEventListener("submit", function (event) {
        event.preventDefault();
        if (!form.checkValidity()) {
            form.reportValidity();
            return;
        }

        var button = form.querySelector('button[type="submit"]');
        var original = button.textContent;
        // Disabling the focused button sends focus to the page. Restore it
        // when the request ends, unless the visitor has already moved on.
        var restoreFocus = document.activeElement === button;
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
                if (restoreFocus && document.activeElement === document.body) {
                    button.focus({ focusVisible: true });
                }
            });
    });
})();
