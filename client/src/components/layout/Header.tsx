import { useState } from "react";

type HeaderProps = {
    title: string,
    subtitle: string
};

function Header ({title, subtitle}: HeaderProps) {

    const [showBalance, setShowBalanace] = useState(false);
    const [balance, setBalance] = useState(0);

    return(
        <div>
            <header>
            <h2>{title}</h2>
            <p>{subtitle}</p>
        </header>
        <h2>Account Balance</h2>
         {showBalance && <p>₹25,000</p>}
         <button onClick={()=> setShowBalanace(!showBalance)}>
            {showBalance ? "Hide Balance" : "Show Balance"}
         </button>

            <p>Amount : {balance} </p>
            <button onClick={() => setBalance(balance + 100) }>
            Add
            </button> 


        </div>
    )
}

export default Header;