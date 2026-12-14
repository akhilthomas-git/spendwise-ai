type ExpenseButtonProps = {
  onAddExpense: (amount: number) => void,
  amount: number
};

function ExpenseButton({onAddExpense, amount}: ExpenseButtonProps){
    return (
        <button onClick={()=> onAddExpense(400)}>
            Add {amount} Expense
        </button>
    )
}

export default ExpenseButton;