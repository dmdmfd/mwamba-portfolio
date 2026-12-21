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
        button.disabled = true;
        button.textContent = "Sending…";
        status.textContent = "";
        status.className = "form-status";

        // A request that never finishes never reaches finally, so the button
        // stayed disabled on "Sending…". Stop it and show the same failure.
        fetch("/", {
            method: "POST",
            headers: { "Content-Type": "application/x-www-form-urlencoded" },
            body: new URLSearchParams(new FormData(form)).toString(),
            signal: AbortSignal.timeout(20000)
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
