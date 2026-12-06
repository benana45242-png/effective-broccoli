function togglemenu() {
    let list = document.getElementById("navlinks");
    
    if (list) {
        list.classList.toggle("show");
    }
}

function toggleAnswer(questionElement) {
    let answer = questionElement.nextElementSibling;
    if (answer && answer.tagName === "DD") {
        answer.classList.toggle("open");
    }
}