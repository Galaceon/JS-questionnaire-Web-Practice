// const quizBox = document.getElementById('quizBox')

// const quiz = [
//     {
//         question: "1. ¿A quien debía comerse Cell para convertirse en un ser perfecto?",
//         options: ["C17", "C18", "Trunks", "Goku"],
//         answer: ["C17" , "C18"],
//         inputType: "checkbox"
//     },
//     {
//         question: "2. ¿Quien fue el primer guerrero Z en obtener la transformación SSJ2?",
//         options: ["Trunks", "Gohan", "Vegeta", "Goku"],
//         answer: "Gohan",
//         inputType: "radio"
//     },
//     {
//         question: "3. ¿Cual era el nombre del abuelo de Gohan?",
//         options: ["Tien Shinhan", "Cell", "Yamcha", "Gohan"],
//         answer: "Gohan",
//         inputType: "radio"
//     },
//     {
//         question: "4. ¿Cual era el nombre del abuelo de Gohan?",
//         options: ["Tien Shinhan", "Cell", "Yamcha", "Gohan"],
//         answer: "Gohan",
//         inputType: "radio"
//     }
// ]

// function loadQuiz(){
//     quiz.forEach(function(questionData, index){
//         const addQuestionLabel = document.createElement("label");
//         const addQuestion = document.createElement("h4");

//         addQuestion.textContent = questionData.question;
//         addQuestionLabel.setAttribute("for", `${questionData.inputType}${index}1`);
//         addQuestionLabel.appendChild(addQuestion);
//         quizBox.appendChild(addQuestionLabel)

//         questionData.options.forEach(function(option, optionsIndex){
//             const addInput = document.createElement("input");
//             const addLabel = document.createElement("label")

//             switch(questionData.inputType){
//                 case "radio":
//                     addInput.setAttribute("type", "radio");
//                     addInput.setAttribute("id", `radio${index}${optionsIndex + 1}`);
//                     addInput.setAttribute("name", `question${index}`);
//                     addLabel.setAttribute("for", `radio${index}${optionsIndex + 1}`);

//                     addLabel.textContent = option;

//                     quizBox.appendChild(addInput);
//                     quizBox.appendChild(addLabel);
                    
//                 break;
//                 case "checkbox":
//                     addInput.setAttribute("type", "checkbox");
//                     addInput.setAttribute("id", `checkbox${index}${optionsIndex + 1}`);
//                     addInput.setAttribute("name", `question${index}`);
//                     addLabel.setAttribute("for", `checkbox${index}${optionsIndex + 1}`);

//                     addLabel.textContent = option;

//                     quizBox.appendChild(addInput);
//                     quizBox.appendChild(addLabel);
//                 break;
//                 default:
//                     console.log("Switch Error")
//                 break;
                
//             }
//         })
//     })
// }

// loadQuiz();