

import{useState}from"react";


export default function Ludo(){
    let[moves, setMoves]= useState({blue:0,yellow:0, Green:0, Red:0})

    let updateBlue=()=>{
        console.log('moves.blue=${moves.Blue}');
        setMoves({...moves,blue:moves.blue+1});
    }


    return(
        <div>
      <h1>Game Start</h1>
      <div>
         <p>Blue moves={moves.blue}</p>
         <button style={{backgroundColor:"blue"}} onClick={updateBlue}>+1</button>
         <p>yellow moves={moves.yellow}</p>
         <button style={{backgroundColor:"yellow" , color:"black"}}>+1</button>
         <p>Green moves={moves.Green}</p>
         <button  style={{backgroundColor:"Green"}}>+1</button>
         <p>Red moves={moves.Red}</p>
         <button style={{backgroundColor:"red"}}>+1</button>
      </div>
    </div> 
    );
}