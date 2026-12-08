async function sendMessage() {
    let input = document.querySelector("input");
    let chat = document.getElementById("chat");
    let message = input.value.trim();

    if (!message) return;

    chat.innerHTML += `<p>You: ${message}</p>`;
    input.value = "";

    try {
        let response = await fetch("/chat", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ message: message })
        });

        let data = await response.json();
        chat.innerHTML += `<p>AI: ${data.reply}</p>`;

    } catch (error) {
        chat.innerHTML += "<p>AI: Something went wrong!</p>";
    }
}