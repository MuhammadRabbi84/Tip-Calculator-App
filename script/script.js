const inputs = document.querySelectorAll(".input-field");
const bill = document.getElementById("bill");
const person = document.getElementById("person");
const tipAmount = document.querySelector(".tip-amount");
const totalAmount = document.querySelector(".total-amount");
const selectTips = document.querySelectorAll(".tip");
const customTip = document.querySelector(".custom-tip");
const errorMsg = document.querySelectorAll(".error-msg");
const resetButton = document.getElementById("resetButton");

let SelectTipPercent = null;

function updateDisplay (tipPerPerson,totalPerPerson){
    tipAmount.textContent = tipPerPerson.toFixed(2);
    totalAmount.textContent = totalPerPerson.toFixed(2);
}


function calculateTip (billValue ,personCount ,tipPercent){
    if(billValue <= 0 || personCount <= 0 || isNaN(billValue) || isNaN(personCount)){
        updateDisplay(0, 0);
        return;
    }

    const totalTip = (billValue * tipPercent) / 100;
    const tipPerPerson = totalTip / personCount;
    const totalPerPerson = (billValue + totalTip) / personCount;

    updateDisplay(tipPerPerson ,totalPerPerson);
}


selectTips.forEach(tipButton => {
    tipButton.addEventListener("click",() => {
        customTip.value = "";
        selectTips.forEach(btn => btn.classList.remove("active"));
        tipButton.classList.add("active");

        SelectTipPercent = parseFloat(tipButton.textContent);
        calculateTip(parseFloat(bill.value) ,parseFloat(person.value), SelectTipPercent);
    })
})


inputs.forEach((input,index) => {
    input.addEventListener("input", () => {
        const validInput = /^[0-9]*\.?[0-9]*$/;

        if(!validInput.test(input.value)){
            errorMsg[index].classList.add("show-error");
            updateDisplay(0 ,0);
            return;
        } else{
            errorMsg[index].classList.remove("show-error");
        }

        const billValue = parseFloat(bill.value);
        const personCount = parseFloat(person.value);
        const customTipValue = parseFloat(customTip.value);

        if(personCount <= 0){
            updateDisplay (0, 0);
            return;
        }
        else if(SelectTipPercent && billValue > 0 && personCount > 0){
            calculateTip(billValue, personCount, SelectTipPercent);
        } 
        else if(customTipValue > 0 && billValue > 0 && personCount > 0){
            calculateTip(billValue, personCount, customTipValue);
        }
        else if(input.value === ""){
            updateDisplay(0 ,0);
        }
    })
})


customTip.addEventListener("click", () => {
    selectTips.forEach(btn => btn.classList.remove("active"));
    SelectTipPercent = null;
})


customTip.addEventListener("input", () => {
    
    const billValue = parseFloat(bill.value);
    const personCount = parseFloat(person.value);
    const customTipValue = parseFloat(customTip.value);

    if(billValue > 0 && personCount > 0 && customTipValue > 0){
        calculateTip(billValue,personCount ,customTipValue);
    } else{
        updateDisplay(0 ,0);
    }
})


resetButton.addEventListener("click",  () => {

    bill.value = "";
    person.value = "";
    customTip.value = "";

    selectTips.forEach(btn => btn.classList.remove("active"));
    errorMsg.forEach(error => error.classList.remove("show-error"));

    updateDisplay (0, 0);
    SelectTipPercent = null;
})