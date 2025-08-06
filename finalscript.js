const chatBox = document.getElementById("chat-box");
const userInput = document.getElementById("user-input");

const questions = [
    "Select type of HP Segment",
    "Select type of Drive",
    "Select type of Steering",
    "Select type of PTO",
    "Select type of Gearbox",
    "Select type Front Tyre",
    "Select type of Rear Tyre"
];

const choicesMap = {
  "0-20 HP": ["2WD", "4WD"],
  "21-30 HP": ["2WD", "4WD"],
  "31-40 HP": ["2WD", "4WD"],
  "41-45 HP": ["2WD", "4WD"],
  "46-50 HP":["2WD", "4WD"],
  "51+ HP":["2WD", "4WD"],



  "46-50 HP|2WD": ["Power Steering","Manual Steering"],
  "46-50 HP|4WD": ["Power Steering","Manual Steering"],




  "46-50 HP|2WD|Power Steering": ["LPTO","RPTO","Quadra PTO","Quadra PTO & Real Time"],
  "46-50 HP|2WD|Manual Steering": ["LPTO","Quadra PTO","RPTO"], 
  "46-50 HP|4WD|Power Steering": ["LPTO","Dual PTO","Quadra PTO","Quadra PTO & Real Time"],



  "46-50 HP|2WD|Power Steering|Quadra PTO": ["8F + 2R","10F + 2R","12F + 12R","12F + 4R"],
  "46-50 HP|2WD|Manual Steering|LPTO": ["8F + 2R"],
  "46-50 HP|2WD|Manual Steering|Quadra PTO": ["12F + 12R"],
  "46-50 HP|4WD|Power Steering|Quadra PTO": ["12F + 12R"],
  "46-50 HP|2WD|Power Steering|Quadra PTO & Real Time": ["12F + 12R"],
  "46-50 HP|4WD|Power Steering|Quadra PTO & Real Time": ["12F + 12R"],
  "46-50 HP|2WD|Manual Steering|RPTO": ["8F + 2R"],
  "46-50 HP|2WD|Power Steering|LPTO": ["8F + 2R"],
  "46-50 HP|2WD|Power Steering|RPTO": ["8F + 2R"],
  "46-50 HP|4WD|Power Steering|Dual PTO": ["8F + 8R"],
  "46-50 HP|4WD|Power Steering|LPTO": ["8F + 2R","12F + 4R"],




  "46-50 HP|2WD|Power Steering|Quadra PTO|10F + 2R": ["6x16", "7.5x16"],
  "46-50 HP|2WD|Manual Steering|LPTO|8F + 2R": ["6x16"],
  "46-50 HP|2WD|Power Steering|Quadra PTO|8F + 2R": ["6x16", "7.5x16"],
  "46-50 HP|2WD|Manual Steering|Quadra PTO|12F + 12R": ["6x16"],
  "46-50 HP|2WD|Power Steering|Quadra PTO|12F + 12R": ["6x16","7.5x16"],
  "46-50 HP|4WD|Power Steering|Quadra PTO|12F + 12R": ["8x18","9.5x20","9.5x24"],
  "46-50 HP|2WD|Power Steering|Quadra PTO & Real Time|12F + 12R": ["6x16","7.5x16","8x18"],
  "46-50 HP|4WD|Power Steering|Quadra PTO & Real Time|12F + 12R": ["9.5x20"],
  "46-50 HP|2WD|Manual Steering|RPTO|8F + 2R": ["6x16"],
  "46-50 HP|2WD|Power Steering|LPTO|8F + 2R": ["6x16","7.5x16"],
  "46-50 HP|2WD|Power Steering|RPTO|8F + 2R": ["6x16","7.5x16"],
  "46-50 HP|4WD|Power Steering|Dual PTO|8F + 8R": ["8x18"],
  "46-50 HP|4WD|Power Steering|LPTO|8F + 2R": ["8.3x24"],
  "46-50 HP|2WD|Power Steering|Quadra PTO|12F + 4R": ["7.5x16"],
  "46-50 HP|4WD|Power Steering|LPTO|12F + 4R": ["9.5x24"],



  "46-50 HP|2WD|Power Steering|Quadra PTO|10F + 2R|6x16": ["13.6x28", "14.9x28"],
  "46-50 HP|2WD|Manual Steering|LPTO|8F + 2R|6x16": ["13.6x28", "14.9x28"],
  "46-50 HP|2WD|Power Steering|Quadra PTO|10F + 2R|7.5x16": ["14.9x28"],
  "46-50 HP|2WD|Power Steering|Quadra PTO|8F + 2R|6x16": ["14.9x28"],
  "46-50 HP|2WD|Power Steering|Quadra PTO|8F + 2R|7.5x16": ["14.9x28","16.9x28"],
  "46-50 HP|2WD|Manual Steering|Quadra PTO|12F + 12R|6x16": ["14.9x28"],
  "46-50 HP|2WD|Power Steering|Quadra PTO|12F + 12R|6x16": ["14.9x28","13.6x28"],
  "46-50 HP|4WD|Power Steering|Quadra PTO|12F + 12R|8x18": ["14.9x28"],
  "46-50 HP|2WD|Power Steering|Quadra PTO|12F + 12R|7.5x16": ["14.9x28","16.9x28"],
  "46-50 HP|4WD|Power Steering|Quadra PTO|12F + 12R|9.5x20": ["14.9x28"],
  "46-50 HP|2WD|Power Steering|Quadra PTO & Real Time|12F + 12R|6x16": ["14.9x28"],
  "46-50 HP|2WD|Power Steering|Quadra PTO & Real Time|12F + 12R|8x18": ["14.9x28"],
  "46-50 HP|4WD|Power Steering|Quadra PTO & Real Time|12F + 12R|9.5x20": ["14.9x28"],
  "46-50 HP|2WD|Manual Steering|RPTO|8F + 2R|6x16": ["14.9x28"],
  "46-50 HP|2WD|Power Steering|LPTO|8F + 2R|6x16": ["13.6x28","14.9x28"],
  "46-50 HP|2WD|Power Steering|RPTO|8F + 2R|6x16": ["13.6x28","14.9x28"],
  "46-50 HP|2WD|Power Steering|LPTO|8F + 2R|7.5x16": ["14.9x28"],
  "46-50 HP|2WD|Power Steering|RPTO|8F + 2R|7.5x16": ["14.9x28","16.9x28"],
  "46-50 HP|4WD|Power Steering|Dual PTO|8F + 8R|8x18": ["13.6x28"],
  "46-50 HP|4WD|Power Steering|LPTO|8F + 2R|8.3x24": ["14.9x28"],
  "46-50 HP|4WD|Power Steering|Quadra PTO|12F + 12R|9.5x24": ["16.9x28"],
  "46-50 HP|2WD|Power Steering|Quadra PTO & Real Time|12F + 12R|7.5x16": ["14.9x28"],
  "46-50 HP|2WD|Power Steering|Quadra PTO|12F + 4R|7.5x16": ["16.9x28"],
  "46-50 HP|4WD|Power Steering|LPTO|12F + 4R|9.5x24": ["16.9x28"],


};


const modelSuggestions = {
  "46-50 HP|2WD|Power Steering|Quadra PTO|10F + 2R|6x16|13.6x28": "Model 1012 - Model Family 245 PD 46 HP",
  "46-50 HP|2WD|Manual Steering|LPTO|8F + 2R|6x16|13.6x28": "Model 1010 - Model Family 245 PD 46 HP and Model 1077 - Model Family MF 7250 Power",
  "46-50 HP|2WD|Manual Steering|LPTO|8F + 2R|6x16|14.9x28": "Model 1019 - Model Family 245 PD 46 HP and Model 1075 - Model Family MF 7250 Power",
  "46-50 HP|2WD|Power Steering|Quadra PTO|10F + 2R|6x16|14.9x28": "Model 1021 - Model Family 245 PD 46 HP",
  "46-50 HP|2WD|Power Steering|Quadra PTO|10F + 2R|7.5x16|14.9x28": "Model 1022 - Model Family 245 PD 46 HP",
  "46-50 HP|2WD|Power Steering|Quadra PTO|8F + 2R|6x16|14.9x28": "Model 1062 - Model Family 245 PD 46 HP",
  "46-50 HP|2WD|Power Steering|Quadra PTO|8F + 2R|7.5x16|14.9x28": "Model 1093 - Model Family 245 PD 46 HP",
  "46-50 HP|2WD|Manual Steering|Quadra PTO|12F + 12R|6x16|14.9x28": "Model 845 - Model Family 246 Dynatrack",
  "46-50 HP|2WD|Power Steering|Quadra PTO|12F + 12R|6x16|14.9x28": "Model 1088 - Model Family 246 Dynatrack",
  "46-50 HP|2WD|Power Steering|Quadra PTO|12F + 12R|6x16|13.6x28": "Model 1231 - Model Family 246 Dynatrack",
  "46-50 HP|4WD|Power Steering|Quadra PTO|12F + 12R|8x18|14.9x28": "Model 962,1121 - Model Family 246 Dynatrack",
  "46-50 HP|2WD|Power Steering|Quadra PTO|12F + 12R|7.5x16|14.9x28": "Model 1197 - Model Family 246 Dynatrack",
  "46-50 HP|4WD|Power Steering|Quadra PTO|12F + 12R|9.5x20|14.9x28": "Model 1198,1150 - Model Family 246 Dynatrack",
  "46-50 HP|2WD|Power Steering|Quadra PTO & Real Time|12F + 12R|6x16|14.9x28": "Model 1118 - Model Family 246 Dynatrack",
  "46-50 HP|2WD|Power Steering|Quadra PTO & Real Time|12F + 12R|8x18|14.9x28": "Model 1129 - Model Family 246 Dynatrack",
  "46-50 HP|4WD|Power Steering|Quadra PTO & Real Time|12F + 12R|9.5x20|14.9x28": "Model 1263 - Model Family 246 Dynatrack",
  "46-50 HP|2WD|Manual Steering|RPTO|8F + 2R|6x16|14.9x28": "Model 1134 - Model Family MF 7250 Power",
  "46-50 HP|2WD|Power Steering|LPTO|8F + 2R|6x16|14.9x28": "Model 1076,1186 - Model Family MF 7250 Power",
  "46-50 HP|2WD|Power Steering|RPTO|8F + 2R|6x16|14.9x28": "Model 1078 - Model Family MF 7250 Power",
  "46-50 HP|2WD|Power Steering|LPTO|8F + 2R|6x16|13.6x28": "Model 1079 - Model Family MF 7250 Power",
  "46-50 HP|2WD|Power Steering|LPTO|8F + 2R|7.5x16|14.9x28": "Model 1080 - Model Family MF 7250 Power",
  "46-50 HP|2WD|Power Steering|RPTO|8F + 2R|7.5x16|14.9x28": "Model 1081,1188,1189 - Model Family MF 7250 Power",
  "46-50 HP|4WD|Power Steering|Dual PTO|8F + 8R|8x18|13.6x28": "Model 990 - Model Family MF 7252L",
  "46-50 HP|4WD|Power Steering|LPTO|8F + 2R|8.3x24|14.9x28": "Model 751 - Model Family MF 5245 PD",
  "46-50 HP|2WD|Power Steering|RPTO|8F + 2R|6x16|13.6x28": "Model 915 - Model Family 7250 Power UP",
  "46-50 HP|2WD|Power Steering|Quadra PTO|8F + 2R|7.5x16|16.9x28": "Model 674 - Model Family 9000",
  "46-50 HP|4WD|Power Steering|Quadra PTO|12F + 12R|9.5x24|14.9x28": "Model 1201 - Model Family MF 254 Dynatrack",
  "46-50 HP|2WD|Power Steering|Quadra PTO|12F + 12R|7.5x16|16.9x28": "Model 1211 - Model Family MF 254 Dynatrack",
  "46-50 HP|2WD|Power Steering|Quadra PTO & Real Time|12F + 12R|7.5x16|14.9x28": "Model 1120 - Model Family MF 254 Dynatrack",
  "46-50 HP|2WD|Power Steering|RPTO|8F + 2R|7.5x16|16.9x28": "Model 1190 - Model Family MF 8055 Magnatrack",
  "46-50 HP|4WD|Power Steering|LPTO|12F + 4R|9.5x24|16.9x28": "Model 1195 - Model Family MF 9500 Smart(50HP)",
  
  
};

let selectedAnswers = [];
let currentQuestion = 0;

userInput.addEventListener("keypress", function (event) {
  if (event.key === "Enter") {
    event.preventDefault();
    sendMessage();
  }
});

function appendMessage(message, sender) {
  const div = document.createElement("div");
  div.className = sender + "-message";
  div.textContent = message;
  chatBox.appendChild(div);
  chatBox.scrollTop = chatBox.scrollHeight;
}

function sendMessage() {
  const message = userInput.value.trim();
  if (!message) return;
  appendMessage(message, "user");
  userInput.value = "";

  setTimeout(() => {
    if (message.toLowerCase().includes("yes")) {
      currentQuestion = 0;
      selectedAnswers = [];
      chatBox.innerHTML = '<div class="bot-message">Hi! 👋 Welcome for Product Selection. Please enter "yes" to begin.</div>';
      askQuestion(0);
    } else {
      appendMessage("Please type 'yes' to begin.", "bot");
    }
  }, 300); 
}


function askQuestion(qIndex) {
  currentQuestion = qIndex;

  if (qIndex >= questions.length) {
    const key = selectedAnswers.join("|");
    const model = modelSuggestions[key] || "No model found for your selection.";
    appendMessage("Thank you! Based on your answers, we recommend: " + model, "bot");
    return;
  }

  appendMessage(questions[qIndex], "bot");

  const optionsDiv = document.createElement("div");
  optionsDiv.className = "options";

  let choices = [];

  if (qIndex === 0) {
    choices = Object.keys(choicesMap).filter(key => !key.includes("|"));
  } else {
    const key = selectedAnswers.slice(0, qIndex).join("|");
    choices = choicesMap[key] || [];
  }

  if (choices.length === 0) {
    appendMessage("No available options for this selection.", "bot");
    return;
  }

  choices.forEach(choice => {
    const btn = document.createElement("button");
    btn.textContent = choice;
    btn.onclick = () => handleAnswer(qIndex, choice);
    optionsDiv.appendChild(btn);
  });

  chatBox.appendChild(optionsDiv);
  chatBox.scrollTop = chatBox.scrollHeight;
}

function handleAnswer(qIndex, choice) {
  appendMessage(choice, "user");
  selectedAnswers[qIndex] = choice;
  selectedAnswers = selectedAnswers.slice(0, qIndex + 1);
  askQuestion(qIndex + 1);
}

const inputField = document.getElementById("user-input");
const sendButton = document.getElementById("send-button");


inputField.addEventListener("keypress", function (e) {
  if (e.key === "Enter") {
    e.preventDefault();
    handleSendMessage();
  }
});


sendButton.addEventListener("click", function () {
  handleSendMessage();
});

function handleSendMessage() {
  const message = inputField.value.trim();
  if (message) {
    addUserMessage(message);
    processUserInput(message);
    inputField.value = "";
  }
}
