
let display = document.getElementById("display");

function add(value) {
    display.value += value;
}

function clearDisplay() {
    display.value = "";
}

function deleteLast() {
    display.value = display.value.slice(0, -1);
}


function percentage() {
    if (display.value === "") return;

    let value = display.value;

    if (value.includes("+") || value.includes("-") || value.includes("*") || value.includes("/")) {
        display.value = eval(value.replace(/([+\-*/])(\d*\.?\d+)$/, "$1($2/100)"));
    } else {
        display.value = Number(value) / 100;
    }
}


function calculate() {
    try {
        display.value = eval(display.value);
    } catch {
        display.value = "Error";
    }
}
