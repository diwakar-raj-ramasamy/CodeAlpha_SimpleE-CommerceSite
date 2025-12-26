
document.addEventListener("DOMContentLoaded", function () {
    // 1. Create the overlay div
    const overlay = document.createElement("div");
    overlay.id = "global-loader-overlay";
    overlay.className = "loader-overlay";

    // 2. Create the spinner div
    const spinner = document.createElement("div");
    spinner.className = "loader-spinner";

    // 3. Assemble and append
    overlay.appendChild(spinner);
    document.body.appendChild(overlay);

    // 4. Hide logic
    window.addEventListener("load", function () {
        // Slight delay to ensure it's visible for a moment if load is too fast, 
        // or just hide immediately. Let's hide immediately for responsiveness.
        overlay.classList.add("hidden");

        // Remove from DOM after transition
        setTimeout(() => {
            if (overlay.parentNode) overlay.parentNode.removeChild(overlay);
        }, 500);
    });
});
