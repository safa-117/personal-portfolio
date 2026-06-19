console.log("script.js loaded");

// ===============================
// LOAD PROJECTS (ROW STYLE)
// ===============================
async function loadProjects() {
    const container = document.getElementById("project-container");

    try {
        const response = await fetch("http://localhost:5000/projects");
        const projects = await response.json();

        container.innerHTML = "";

        projects.forEach((p) => {
            const item = document.createElement("span");
            item.className = "project-item";

            item.textContent = p.title;

            container.appendChild(item);
        });

    } catch (err) {
        console.error(err);
        container.innerHTML = "<p>Failed to load projects</p>";
    }
}

// run on page load
document.addEventListener("DOMContentLoaded", loadProjects);

// ===============================
// CONTACT FORM
// ===============================
document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("contactForm");

    if (!form) return;

    form.addEventListener("submit", async (e) => {
        e.preventDefault();

        const name = document.getElementById("name").value;
        const email = document.getElementById("email").value;
        const message = document.getElementById("message").value;

        try {
            const res = await fetch("http://localhost:5000/contact", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ name, email, message })
            });

            const data = await res.json();
            alert(data.message);
            form.reset();

        } catch (err) {
            alert("Failed to send message");
        }
    });
});