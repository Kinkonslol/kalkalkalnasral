const btn = document.getElementById("btn-head");
let color = document.body.classList.contains("dark-mode");

function updateButtonText(){
    if (btn) btn.textContent = color ? "Light Mode" : "Dark Mode";
}

function toggleDarkMode(){
    document.body.classList.toggle("dark-mode");
    color = !color;
    updateButtonText();
}

if (btn) {
    updateButtonText();
    btn.addEventListener("click", toggleDarkMode);
}