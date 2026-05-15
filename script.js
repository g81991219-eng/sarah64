window.onload = function() {
    alert("اهلا بكن في موقعي! معكم الطالبة: [  ساره تميم ]");
    displayGreeting(); 
};

function displayGreeting() {
    const hours = new Date().getHours();
    let message = "";

    if (hours < 12) {
        message = "صباحك سعادة ورضى";
    } else if (hours >= 12 && hours < 24) {
        message = "مساء الإنجاز والجمال";
    } else {
        message = "أهلاً بكم في أي وقت غير ذلك";
    }

    document.getElementById("greeting").innerText = message;
}

document.getElementById("infoBtn").onclick = function() {
    document.getElementById("my-name").innerText =" أنا طالبة احب التصميم والبرمجة ";
};