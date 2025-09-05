function calculateResult() {
    const display = document.getElementById("display");
    try {
        const result = eval(display.value);
        if (!isFinite(result)) {
            display.value = "Division by zero is not allowed";
            console.log(`valeur de display : ${display.value}`);
            return;
        }
        display.value = result;
        console.log(`valeur de display : ${display.value}`);
        return result;
    } catch (error) {
        console.error("Erreur de calcul :", error);
        display.value = "Erreur";
    }
}

function appendToDisplay(text) {
    const display = document.getElementById("display");
    display.value += text;
    console.log(`valeur de display : ${display.value}`);
}

function clearDisplay() {
    const display = document.getElementById("display");
    display.value = "";
    console.log(`valeur de display : ${display.value}`);
}
