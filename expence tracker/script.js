const balanceEl=document.getElementById("balance");
const incomeAmountEl=document.getElementById("inc");
const expenseAmountEl=document.getElementById("exp");
const transactionListEl=document.getElementById("transaction-list");
const transactionFormEl=document.getElementById("transaction-form");
const descriptionEl=document.getElementById("description");
const amountEl=document.getElementById("amount");


let transactions=  JSON.parse( localStorage.getItem(("transactions"))) || [];


transactionFormEl.addEventListener("submit",addTransaction);


function addTransaction(e)
{    // prevent from refreshing page
    e.preventDefault();

    // get from values
    const description=descriptionEl.value.trim();
    const amount=parseFloat(amountEl.value);

    if(!description || isNaN(amount)){
        return;
    }


transactions.push({
    id:Date.now(),
    description,
    amount
})

localStorage.setItem("transactions",JSON.stringify(transactions));


updateTransactionList();
updateSummary();

transactionFormEl.reset()

}

function updateTransactionList()
{ 
    transactionListEl.innerHTML="";

    const sortedTransactions=[...transactions].reverse()

    sortedTransactions.forEach((transaction)=>{
        const transactionEl=createTransactionElement(transaction)
        transactionListEl.appendChild(transactionEl);
    })
}

function createTransactionElement(transaction){

    const li=document.createElement("li")
    li.classList.add("transaction");
    li.classList.add(transaction.amount>0 ? "income":"expense");


    const isIncome = transaction.amount>0;
    const formattedAmount = `${isIncome?" + ":"         - "}$${Math.abs(transaction.amount).toFixed(2)}`;

    li.innerHTML=`
    <span>${transaction.description}</span>
    <span>${formattedAmount}    
    <button class="delete-btn" onclick="removeTransaction(${transaction.id})">x</button>
    </span>
    `;

     return li;
      


}

function updateSummary(){
    const incomeTotal = transactions
        .filter(t => t.amount > 0)
        .reduce((sum, t) => sum + t.amount, 0);
    const expenseTotal = transactions
        .filter(t => t.amount < 0)
        .reduce((sum, t) => sum + Math.abs(t.amount), 0);
    const balance = incomeTotal - expenseTotal;

    incomeAmountEl.textContent = `$${incomeTotal.toFixed(2)}`;
    expenseAmountEl.textContent = `$${expenseTotal.toFixed(2)}`;
    if(balanceEl){
        balanceEl.textContent = `$${balance.toFixed(2)}`;
    }
}

function removeTransaction(id){
    transactions = transactions.filter(t => t.id !== id);
    localStorage.setItem("transactions", JSON.stringify(transactions));
    updateTransactionList();
    updateSummary();
}

updateTransactionList();
updateSummary();