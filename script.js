const quizBox = document.getElementById("quizBox");
const evaButton = document.getElementById("evaluateButton")
const scoreTotal = document.getElementById("scoreHtml")

let checAnswer = [];
let score = 0;

let quiz = [
    {
        question: "1. ¿Quien fue el primero en convertirse es SSJ2?",
        type: "radio",
        answers: ["Goku", "Vegeta", "Piccolo", "Gohan"],
        correctAnswer : "Gohan"
    },
    {
        question: "2. ¿A quien debía comerse Cell para convertirse en un ser perfecto?",
        type: "checkbox",
        answers: ["C18", "C17", "Piccolo", "Gohan"],
        correctAnswer : ["C18", "C17"]
    },
    {
        question: "3. ¿Quien es el hijo de Vegeta?",
        type: "radio",
        answers: ["Goku", "Bulma", "Gohan", "Trunks"],
        correctAnswer : "Trunks"
    },
    {
        question: "4. ¿Cuantas formas tiene Cell?",
        type: "radio",
        answers: ["3", "4", "1", "2"],
        correctAnswer : "3"
    },
    {
        question: "5. Cell tiene celulas de...",
        type: "checkbox",
        answers: ["Piccolo", "Bulma", "Saiyan", "Gotenks"],
        correctAnswer : ["Piccolo", "Saiyan"]
    },
    {
        question: "6. ¿Cuento tiempo equivale un dia en la habitacion del tiempo en tiempo terrestre?",
        type: "radio",
        answers: ["Una semana", "Un año", "Un mes", "Dos meses"],
        correctAnswer : "Un año"
    },
    {
        question: "7. Krillin se siente atraido por...",
        type: "radio",
        answers: ["Bulma", "Chi-chi", "Gohan", "C18"],
        correctAnswer : "C18"
    },
    {
        question: "8. ¿Quienes pueden convertirse en SSJ en la saga cell?",
        type: "checkbox",
        answers: ["Trunks", "Gohan", "Vegeta", "Goku"],
        correctAnswer : ["Trunks", "Gohan", "Vegeta", "Goku"]
    }
]

function quizLoader(){
    quiz.forEach(function(parametros, index) {
        const questionText = document.createElement("h4");
        questionText.innerHTML = parametros.question;

        quizBox.appendChild(questionText);

        parametros.answers.forEach(function(options, questIndex){
            if(parametros.type == "radio"){
                const addInput = document.createElement("input");
                const addLabel = document.createElement("label");

                addInput.setAttribute("id", `radio${index}${questIndex}`);
                addInput.setAttribute("name", `question${index}`);
                addInput.setAttribute("type", "radio");
                addLabel.setAttribute("for", `radio${index}${questIndex}`);
                addLabel.innerHTML = options

                quizBox.appendChild(addInput);
                quizBox.appendChild(addLabel);
            }else{
                const addInput = document.createElement("input");
                const addLabel = document.createElement("label");

                addInput.setAttribute("id", `checkbox${index}${questIndex}`);
                addInput.setAttribute("name", `question${index}`);
                addInput.setAttribute("type", "checkbox");
                addLabel.setAttribute("for", `checkbox${index}${questIndex}`);
                addLabel.innerHTML = options

                quizBox.appendChild(addInput);
                quizBox.appendChild(addLabel);
            }
        })
    })
}

function evaluate() {
    quiz.forEach( function(parametros, index) {
        parametros.answers.forEach(function(allAnswers, optionNumber){
            const userInputs = document.getElementById(`${parametros.type}${index}${optionNumber}`);
            const labelFor = document.querySelector(`label[for="${parametros.type}${index}${optionNumber}"]`);
            const labelText = labelFor.textContent;
            const userAnswer = userInputs.checked;

            if(parametros.type == "checkbox" && userAnswer){
                checAnswer.push(labelText)
            }
            if(userAnswer && labelText == parametros.correctAnswer){
                score++
                scoreTotal.innerHTML = `SCORE: ${score}/8`
                labelFor.classList.add("correct")
            }else{
                scoreTotal.innerHTML = `SCORE: ${score}/8`
            }
        })

        if(checAnswer.length == parametros.correctAnswer.length){
            if(parametros.correctAnswer.every(function(answer) {
                return checAnswer.includes(answer);
            })){
                score++;
                checAnswer = [];
                scoreTotal.innerHTML = `SCORE: ${score}/8`;
            }else{
                scoreTotal.innerHTML = `SCORE: ${score}/8`
            }
        }
    })
    evaButton.removeEventListener("click", evaluate);
}

quizLoader();
evaButton.addEventListener("click", evaluate);