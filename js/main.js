document.addEventListener('DOMContentLoaded', () => {
  const yearElement = document.getElementById('copyright-year');
  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }
});

// 5. Live Chat Simulation
function sendChatMessage() {
  const input = document.getElementById("chatInput");
  const chatBox = document.getElementById("chatBox");

  if (input && chatBox && input.value.trim() !== "") {
    const userMsg = document.createElement("p");
    userMsg.innerHTML = "<strong>You:</strong> " + input.value.trim();
    chatBox.appendChild(userMsg);

    const messageText = input.value;
    input.value = "";
    chatBox.scrollTop = chatBox.scrollHeight;

    setTimeout(() => {
      const botMsg = document.createElement("p");
      botMsg.innerHTML = "<strong>Plant Specialist:</strong> Thanks for reaching out! Make sure your soil gets good drainage.";
      botMsg.style.color = "green";
      chatBox.appendChild(botMsg);
      chatBox.scrollTop = chatBox.scrollHeight;
    }, 1000);
  }
}