const chatBox = document.getElementById("chatBox");
const input = document.getElementById("userInput");

/* ADD MESSAGE */
function addMessage(sender, text, typing = false) {
    const div = document.createElement("div");
    div.className = `message ${sender} ${typing ? "typing" : ""}`;
    div.innerText = text;

    if (sender === "ai" && !typing) {
        const copyBtn = document.createElement("span");
        copyBtn.className = "copy-btn";
        copyBtn.innerText = "Copy";
        copyBtn.onclick = () => {
            navigator.clipboard.writeText(text);
            copyBtn.innerText = "✓";
            setTimeout(() => copyBtn.innerText = "Copy", 1000);
        };
        div.appendChild(copyBtn);
    }

    chatBox.appendChild(div);
    chatBox.scrollTop = chatBox.scrollHeight;
    return div;
}

/* SEND MESSAGE */
async function sendMessage() {
    const text = input.value.trim();
    if (!text) return;

    addMessage("user", text);
    input.value = "";

    const typingEl = addMessage("ai", "AI sedang mengetik...", true);

    try {
        const response = await fetch("/api/chat", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ text })
        });

        const data = await response.json();
        typingEl.innerText = data.reply || "AI tidak menjawab";
        typingEl.classList.remove("typing");

    } catch (err) {
        typingEl.innerText = "Server error";
        typingEl.classList.remove("typing");
    }
}

/* ENTER TO SEND */
input.addEventListener("keydown", e => {
    if (e.key === "Enter" && !e.shiftKey) {
        e.preventDefault();
        sendMessage();
    }
});
