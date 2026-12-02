let questionEle = document.getElementById("questionInput");
let optionAEle = document.getElementById("optionA");
let optionBEle = document.getElementById("optionB");
let optionCEle = document.getElementById("optionC");
let optionDEle = document.getElementById("optionD");
let addBtnEle = document.getElementById("addBtn");
let quizListEle = document.getElementById("quizList");

addBtnEle.addEventListener("click", function () {
    let question = questionEle.value.trim();
    let options = [optionAEle.value.trim(), optionBEle.value.trim(), optionCEle.value.trim(), optionDEle.value.trim()];
    
    if (question == "" || options[0] == "" || options[1] == "" || options[2] == "" || options[3] == "") {
        alert("Fill the question and all 4 options");
        return;
    }

    let cardEle = document.createElement("div");
    cardEle.className = "question-card";

    let headingEle = document.createElement("h3");
    headingEle.textContent = question;
    cardEle.appendChild(headingEle);

    let listEle = document.createElement("ul");
    let letters = ["A", "B", "C", "D"];
    for (let i = 0; i < 4; i++) {
        let itemEle = document.createElement("li");
        itemEle.textContent = letters[i] + ". " + options[i];
        listEle.appendChild(itemEle);
    }
    cardEle.appendChild(listEle);

    let deleteEle = document.createElement("button");
    deleteEle.textContent = "Delete";
    deleteEle.className = "delete-btn";
    deleteEle.addEventListener("click", function () {
        cardEle.remove();
    });
    cardEle.appendChild(deleteEle);

    quizListEle.appendChild(cardEle);

    questionEle.value = "";
    optionAEle.value = "";
    optionBEle.value = "";
    optionCEle.value = "";
    optionDEle.value = "";
});

// let saved = localStorage.getItem("quiz");
// if (saved != null) {
//     quizListEle.innerHTML = saved;
// }

// addBtnEle.addEventListener("click", function () {
//     localStorage.setItem("quiz", quizListEle.innerHTML);
// });

// quizListEle.addEventListener("click", function (e) {
//     if (e.target.className == "delete-btn") {
//         e.target.parentElement.remove();
//         localStorage.setItem("quiz", quizListEle.innerHTML);
//     }
// });

function isValid(item) {
    if (item.question.trim() == "") {
        return false;
    }
    if (item.options.length != 4) {
        return false;
    }
    for (let i = 0; i < 4; i++) {
        if (item.options[i] == undefined || item.options[i].trim() == "") {
            return false;
        }
    }
    return true;
}

function saveQuiz() {
    let quiz = [];
    let cards = quizListEle.getElementsByClassName("question-card");
    for (let i = 0; i < cards.length; i++) {
        let question = cards[i].querySelector("h3").textContent;
        let items = cards[i].querySelectorAll("li");
        let options = [];
        for (let j = 0; j < items.length; j++) {     
            let parts = items[j].textContent.split(". ");
            parts.shift();
            options.push(parts.join(". "));
        }
        let item = { question: question, options: options };
        if (isValid(item)) {
            quiz.push(item);
        }
    }
    localStorage.setItem("quizArray", JSON.stringify(quiz));
}

function makeCard(item) {
    let cardEle = document.createElement("div");
    cardEle.className = "question-card";

    let headingEle = document.createElement("h3");
    headingEle.textContent = item.question;
    cardEle.appendChild(headingEle);

    let listEle = document.createElement("ul");
    let letters = ["A", "B", "C", "D"];
    for (let i = 0; i < 4; i++) {
        let itemEle = document.createElement("li");
        itemEle.textContent = letters[i] + ". " + item.options[i];
        listEle.appendChild(itemEle);
    }
    cardEle.appendChild(listEle);

    let deleteEle = document.createElement("button");
    deleteEle.textContent = "Delete";
    deleteEle.className = "delete-btn";
    deleteEle.addEventListener("click", function () {
        cardEle.remove();
    });
    cardEle.appendChild(deleteEle);

    quizListEle.appendChild(cardEle);
}

let saved = localStorage.getItem("quizArray");
if (saved != null) {
    let quiz = JSON.parse(saved);
    for (let i = 0; i < quiz.length; i++) {
        if (isValid(quiz[i])) {
            makeCard(quiz[i]);
        }
    }
}

addBtnEle.addEventListener("click", function () {
    saveQuiz();
});

quizListEle.addEventListener("click", function (e) {
    if (e.target.className == "delete-btn") {
        saveQuiz();
    }
});