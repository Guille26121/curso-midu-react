import "./App.css";
import Casilla from "./components/Casilla";
import { useState } from "react";


function App() {
  const [tic_grid, alterGrid] = useState([
    [0, 0, 0],
    [0, 0, 0],
    [0, 0, 0],
  ]);
  const [player_turn, alterTurn] = useState(false);
  detect_winner();
  return (
    <>
    <h1>TIC TAC TOE</h1>
      <div className="tic-tac-tourn">Tourn: {player_turn ? "X" : "0"}</div>
      <div className="tic-tac-grid">
        <div className="tic-tac-row">
          <Casilla
            state={tic_grid}
            change_state={alterGrid}
            row={0}
            column={0}
            turn_change={alterTurn}
            turn={player_turn}
          ></Casilla>
          <Casilla
            state={tic_grid}
            change_state={alterGrid}
            row={0}
            column={1}
            turn_change={alterTurn}
            turn={player_turn}
          ></Casilla>
          <Casilla
            state={tic_grid}
            change_state={alterGrid}
            row={0}
            column={2}
            turn_change={alterTurn}
            turn={player_turn}
          ></Casilla>
        </div>
        <div className="tic-tac-row">
          <Casilla
            state={tic_grid}
            change_state={alterGrid}
            row={1}
            column={0}
            turn_change={alterTurn}
            turn={player_turn}
          ></Casilla>
          <Casilla
            state={tic_grid}
            change_state={alterGrid}
            row={1}
            column={1}
            turn_change={alterTurn}
            turn={player_turn}
          ></Casilla>
          <Casilla
            state={tic_grid}
            change_state={alterGrid}
            row={1}
            column={2}
            turn_change={alterTurn}
            turn={player_turn}
          ></Casilla>
        </div>
        <div className="tic-tac-row">
          <Casilla
            state={tic_grid}
            change_state={alterGrid}
            row={2}
            column={0}
            turn_change={alterTurn}
            turn={player_turn}
          ></Casilla>
          <Casilla
            state={tic_grid}
            change_state={alterGrid}
            row={2}
            column={1}
            turn_change={alterTurn}
            turn={player_turn}
          ></Casilla>
          <Casilla
            state={tic_grid}
            change_state={alterGrid}
            row={2}
            column={2}
            turn_change={alterTurn}
            turn={player_turn}
          ></Casilla>
        </div>
      </div>
    </>
  );

  function detect_winner() {
    //check rows
    let chained_grid = [...tic_grid[0], ...tic_grid[1], ...tic_grid[2]];

    const posible_solutions = [
      [1, 1, 1, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 1, 1, 1, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 1, 1, 1],
      [1, 0, 0, 1, 0, 0, 1, 0, 0],
      [0, 1, 0, 0, 1, 0, 0, 1, 0],
      [0, 0, 1, 0, 0, 1, 0, 0, 1],
      [1, 0, 0, 0, 1, 0, 0, 0, 1],
      [0, 0, 1, 0, 1, 0, 1, 0, 0],
    ];

    let num_good = 0;
    let winner = false; 

    for (let s = 0; s < posible_solutions.length; s++) {
      const sol = posible_solutions[s];
      if(winner){
        break;
      }
      num_good = 0;
      

      for (let a = 0; a < sol.length; a++) {
        const i = sol[a];
        const j = chained_grid[a];

        if ((i * j == i || i * j == -i) && i != 0) {
            if (num_good == 0) {
              num_good = j;
            } else if (num_good != j) {
              num_good = 2;
              break;
            }
          }
        
        if (i !== 0 && j === 0) {
          num_good = 2;
          break;
        }


        if (a === sol.length - 1 && (num_good === 1 || num_good === -1)) {
          winner = true;
          break;
        }

      }
    }

    console.log(num_good)

    if (num_good != 2) {
      alert("WINNER IS : " + (num_good == 1 ? "X" : "O"));
    }
  }
}

export default App;
