const faqs = {

    "what is ai": "Artificial Intelligence is the simulation of human intelligence in machines.",

    "what is python": "Python is a popular programming language.",

    "who developed python": "Python was developed by Guido van Rossum.",

    "what is machine learning": "Machine learning is a branch of AI.",

    "what is chatbot": "A chatbot is a program that talks with users.",

    "what is codealpha": "CodeAlpha is a software development company.",

    "how are you": "I am fine. Thank you!"

};

function sendMessage() {

    const input = document.getElementById("user-input");

    const chatBox = document.getElementById("chat-box");

    const userText = input.value.toLowerCase().trim();

    if (userText === "") {
        return;
    }

    chatBox.innerHTML += `
        <div class="message user">
            <strong>You:</strong> ${userText}
        </div>
    `;

    let botReply = "Sorry, I don't understand.";

    for (let question in faqs) {

        if (userText.includes(question)) {

            botReply = faqs[question];

            break;
        }
    }

    chatBox.innerHTML += `
        <div class="message bot">
            <strong>Bot:</strong> ${botReply}
        </div>
    `;

    input.value = "";

    chatBox.scrollTop = chatBox.scrollHeight;
}