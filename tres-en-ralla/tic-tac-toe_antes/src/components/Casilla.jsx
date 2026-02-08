import "./Casilla.css"

function Casilla ({state, change_state, row, column, turn_change, turn}){
    const display_value = state[row][column] == 0 ? " " : state[row][column] == 1 ? "X" : state[row][column] == -1 ? "0" : "";
    return(
        <>
            <div className="casilla-container" onClick={update_grid}>
                {display_value}
            </div>
        </>
    );

    function update_grid(){
        let new_state = turn ? 1 : -1;
        const copy = state.map(row => [...row]);

        copy[row][column] = new_state

        turn_change(!turn)

        change_state(copy)
    }
}

export default Casilla;