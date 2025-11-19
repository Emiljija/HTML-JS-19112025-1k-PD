const svarsInput = document.getElementById("svars");
const augumsInput = document.getElementById("augums");
const submitButton = document.getElementById("submit");
const output = document.getElementById("output");
const history = document.getElementById("history");

submitButton.addEventListener('click', Calculate);

function Calculate(){
    let resultText;
    let out = Math.round(svarsInput.value / (augumsInput.value / 100) ** 2 * 10) / 10;

    if(out < 18.5)
        resultText = "Nepietiekama ķermeņa masa";
    else if(out >= 18,5 && out < 25)
        resultText = "Normāla ķermeņa masa";
    else if(out >= 25 && out < 30)
        resultText = "Lieka ķermeņa masa";
    else if(out > 30)
        resultText = "Aptaukošanās";

    output.innerHTML = `Jūsu ĶMI ir ${out} (${resultText}).`

    const historyElement = document.createElement('li');
    historyElement.innerHTML = `Jūsu ĶMI ir ${out} (${resultText}). Masa: ${svarsInput.value} kg, Augums: ${augumsInput.value} cm.`;
    history.appendChild(historyElement);
}