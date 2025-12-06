



import{useState}from"react";
import"./Lotry.css";
import { genTicket,sum } from "./helper";

export default function Lotry(){
    let [ticket,setTicket]=useState(genTicket(3));
    let isWinnig=sum(ticket)===18;


let byticket=()=>{
    setTicket(genTicket(3));
}

    return(
        <div>
            <h1>Lottery Game</h1>
            <div className="ticket">
                <span>{ticket[0]}</span>
                <span>{ticket[1]}</span>
                <span>{ticket[2]}</span>
            </div>
            <br>
            </br>
            <button onClick={byticket}> by new ticket</button>
            <h3 style={{backgroundColor:"green"}} >{isWinnig&& "Congratulation You Won!"}</h3>
        </div>
    );
}