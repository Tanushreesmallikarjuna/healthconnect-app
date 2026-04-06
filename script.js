document.getElementById("healthForm").addEventListener("submit", function(e) {
  e.preventDefault();

  let name = document.getElementById("name").value;
  let symptoms = document.getElementById("symptoms").value.toLowerCase();
  let urgency = document.getElementById("urgency").value;

  let summary = "Patient reports: " + symptoms;
  let suggestion = "";
  let urgencyDecision = "";

  // 🤖 AI-like suggestion logic
  if (symptoms.includes("fever")) {
    suggestion = "Possible infection. Please consult a doctor.";
  } 
  else if (symptoms.includes("headache")) {
    suggestion = "Could be stress or dehydration. Stay hydrated.";
  } 
  else if (symptoms.includes("cough")) {
    suggestion = "Possible respiratory issue. Monitor your condition.";
  } 
  else if (symptoms.includes("stomach")) {
    suggestion = "Possible digestive issue. Eat light food and stay hydrated.";
  } 
  else {
    suggestion = "Further medical evaluation is recommended.";
  }

  // 🧠 AI Agent decision (NEW)
  if (symptoms.includes("chest pain") || symptoms.includes("breathing")) {
    urgencyDecision = "High";
  } 
  else if (symptoms.includes("fever") || symptoms.includes("cough")) {
    urgencyDecision = "Medium";
  } 
  else {
    urgencyDecision = urgency; // fallback to user input
  }

  let resultBox = document.getElementById("result");

  resultBox.style.display = "block";
  resultBox.innerHTML = `
    <h3>Hi ${name} 👋</h3>
    <p><b>📋 Summary:</b> ${summary}</p>
    <p><b>⚠️ Your Selected Urgency:</b> ${urgency}</p>
    <p><b>🤖 AI Predicted Urgency:</b> ${urgencyDecision}</p>
    <p><b>💡 Suggestion:</b> ${suggestion}</p>
  `;
});

// 💬 Chatbot
function toggleChat() {
  let bot = document.getElementById("chatbot");
  bot.style.display = bot.style.display === "flex" ? "none" : "flex";
}

function handleKey(event) {
  if (event.key === "Enter") {
    let input = document.getElementById("chatInput");
    let message = input.value.toLowerCase();
    let chatBody = document.getElementById("chatBody");

    let reply = "Sorry, I didn't understand.";

    if (message.includes("fever")) {
      reply = "Drink fluids and consult a doctor if it persists.";
    } 
    else if (message.includes("headache")) {
      reply = "Try resting and staying hydrated.";
    } 
    else if (message.includes("cough")) {
      reply = "Warm liquids may help. Consult doctor if severe.";
    } 
    else if (message.includes("cold")) {
      reply = "Common cold usually improves with rest and fluids.";
    } 
    else if (message.includes("hi") || message.includes("hello")) {
      reply = "Hello! How can I help you?";
    }

    chatBody.innerHTML += `<p><b>You:</b> ${message}</p>`;
    chatBody.innerHTML += `<p><b>Bot:</b> ${reply}</p>`;

    input.value = "";
    chatBody.scrollTop = chatBody.scrollHeight;
  }
}