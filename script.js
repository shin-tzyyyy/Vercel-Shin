const chatBox = document.getElementById("chatBox");
const userInput = document.getElementById("userInput");
const sendBtn = document.getElementById("sendBtn");
const loading = document.getElementById("loading");
const themeToggle = document.getElementById("themeToggle");
const clearBtn = document.getElementById("clearBtn");
const notifSound = document.getElementById("notifSound");

// ====== Load Theme ======
if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark");
}

// ====== Load Saved Chat ======
if (localStorage.getItem("chat")) {
    chatBox.innerHTML = localStorage.getItem("chat");
    chatBox.scrollTop = chatBox.scrollHeight;
}

// ====== Send Message ======
function addMessage(text, sender) {
    const bubble = document.createElement("div");
    bubble.className = `msg ${sender}`;
    bubble.textContent = text;
    chatBox.appendChild(bubble);

    // Save chat
    localStorage.setItem("chat", chatBox.innerHTML);

    // Auto scroll
    chatBox.scrollTop = chatBox.scrollHeight;
}

// ====== Fetch AI GET API ======
async function askAI(query) {
    loading.classList.remove("hidden");

    try {
        // GANTI API KAMU DI SINI
        const url = `https://domain-ai-kamu.com/chat?message=${encodeURIComponent(query)}`;

        const res = await fetch(url);
        const data = await res.json();

        addMessage(data.response, "ai");
        notifSound.play();
    } catch (err) {
        addMessage("Error: gagal mengambil jawaban", "ai");
    }

    loading.classList.add("hidden");
}

// ====== Handle Send ======
sendBtn.onclick = () => {
    const msg = userInput.value.trim();
    if (!msg) return;

    addMessage(msg, "user");
    askAI(msg);

    userInput.value = "";
};

userInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") sendBtn.onclick();
});

// ====== Dark Mode ======
themeToggle.onclick = () => {
    document.body.classList.toggle("dark");
    localStorage.setItem("theme",
        document.body.classList.contains("dark") ? "dark" : "light"
    );
};

// ====== Clear Chat ======
clearBtn.onclick = () => {
    chatBox.innerHTML = "";
    localStorage.removeItem("chat");
};
