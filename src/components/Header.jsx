import Logo from "../assets/logo.png" 

export default function Header(){
    return(
        <header> 
        <img src={Logo} alt="logo pop food" />
            <h2>Pop Food</h2>
        </header>
    )
}

