let  expenseInput = document.querySelector(".expense");
let amountInput = document.querySelector(".amount");
let add =  document.querySelector(".add");
let calculate = document.querySelector("h3");
let ol = document.querySelector(".list");

let total = 0;

expenseInput.addEventListener("keydown", (e) => {
    if(e.key == "Enter") {
        amountInput.focus();
    }
})

amountInput.addEventListener("keydown", (e) => {
    if(e.key === "Enter"){
        add.click();
    }
})

add.addEventListener("click", () => {
    let expense = expenseInput.value.trim();
    let amount = parseInt(amountInput.value.trim());

    if(expense === "" ){
        alert("Please enter the expense");
        return;
    } 
    if(isNaN(amount)) {
        alert("Please enter valid amount");
        return;
    }
    if(amount <= 0){
        alert("Please enter a valid amount greater than 0");
        return;
    }

    let list =  document.createElement("li");
    list.classList.add("item");

    let deleteItem = document.createElement("button");
    deleteItem.textContent = "Delete";
    deleteItem.classList.add("delete-btn");

   let text = document.createElement("span");
   text.textContent = `${expense} - ₹${amount}`;

    deleteItem.addEventListener("click", () => {
        list.remove();
        total -= amount;
        calculate.innerHTML = `Total Amount -  ₹${total}/-`;
    });
    
    list.appendChild(text);
    list.appendChild(deleteItem);
    ol.appendChild(list);

    total += amount;
    calculate.innerHTML = `Total Amount -  ₹${total}/-`;

    expenseInput.value = "";
    amountInput.value = "";
    expenseInput.focus();

    clear.style.visibility = "visible"

});

let clear  = document.querySelector(".clear");

clear.addEventListener("click", () => {
    expenseInput.value = "";
    amountInput.value = "";
    ol.innerHTML = "";
    calculate.innerHTML = "";
    clear.style.visibility = "hidden";
    total = 0;
});

