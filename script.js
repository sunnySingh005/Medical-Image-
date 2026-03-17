function showSection(id, el) {
    document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
    document.getElementById(id).classList.add('active');
    document.querySelectorAll('nav a').forEach(a => a.classList.remove('active'));
    if (el) el.classList.add('active');
}

function openModal(id) {
    document.getElementById(id).classList.add('active');
}

function closeModal(id) {
    document.getElementById(id).classList.remove('active');
}

function login() {
    const email = document.getElementById("loginEmail").value;
    const pass = document.getElementById("loginPassword").value;
    if (email && pass) {
        alert(`Login successful for: ${email}`);
        closeModal('loginModal');
        showSection('scanSection');
    }
}

function signup() {
    const fn = document.getElementById("firstName").value;
    const ln = document.getElementById("lastName").value;
    const em = document.getElementById("signupEmail").value;
    const pw = document.getElementById("signupPassword").value;
    if (fn && ln && em && pw) {
        alert(`Welcome, ${fn} ${ln}!`);
        closeModal('signupModal');
        showSection('scanSection');
    }
}

// Contact Form (simple demo)
function sendMessage(e) {
    e.preventDefault();
    alert("✅ Message sent successfully!");
    e.target.reset();
}

// Scan Image
const imageInput = document.getElementById("imageInput");
const preview = document.getElementById("preview");
const scanBtn = document.getElementById("scanBtn");
const resultBox = document.getElementById("resultBox");
const resultText = document.getElementById("resultText");
let selectedFile = null;

imageInput.addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (file) {
        selectedFile = file;
        const reader = new FileReader();
        reader.onload = (ev) => {
            preview.innerHTML = `<img src="${ev.target.result}" alt="Preview">`;
            scanBtn.disabled = false;
        };
        reader.readAsDataURL(file);
    }
});

scanBtn.addEventListener("click", () => {
    if (!selectedFile) return;
    scanBtn.textContent = "🔄 Scanning...";
    scanBtn.disabled = true;
    resultBox.style.display = "none";
    setTimeout(() => {
        resultText.textContent = "✅ No abnormality detected. Image looks normal.";
        resultBox.style.display = "block";
        scanBtn.textContent = "🔍 Scan Image";
        scanBtn.disabled = false;
    }, 2000);
});