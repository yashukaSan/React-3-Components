import { useState, useEffect, useCallback } from "react";
// tic tac toe Game

// Define winning combinations outside the component for efficiency
const WINNING_COMBINATIONS = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],
  [0, 3, 6], [1, 4, 7], [2, 5, 8],
  [0, 4, 8], [2, 4, 6]
];

export function Game4() {
  const [pScore, setPscore] = useState(0); // Player Score
  const [cScore, setCscore] = useState(0); // Computer Score
  const [userTurn, setUserTurn] = useState(true);
  const [choices, setChoices] = useState(["", "", "", "", "", "", "", "", ""]);
  const [whoseTurn, setWhoseTurn] = useState("Your Turn");
  const [gameOver, setGameOver] = useState(false);
  // tableBodyRef is not strictly needed for this simple rendering approach

  // Function to check for a winner
  const checkWinner = useCallback((currentChoices) => {
    for (const combination of WINNING_COMBINATIONS) {
      const [a, b, c] = combination;
      if (
        currentChoices[a] &&
        currentChoices[a] === currentChoices[b] &&
        currentChoices[a] === currentChoices[c]
      ) {
        return currentChoices[a]; // Returns 'X' or 'O'
      }
    }
    if (currentChoices.every(cell => cell !== "")) {
        return "Draw";
    }
    return null; // No winner yet
  }, []);
  
  //put game back to new 
  const restartGame =() =>{
    setPscore(0);
    setCscore(0);
    resetGame();
  }
  //put blocks back to blank
  const resetGame = () => {
    setChoices(["", "", "", "", "", "", "", "", ""]);
    setUserTurn(true);
    setGameOver(false);
  };

  useEffect(() => {
    const winner = checkWinner(choices);

    if (winner === 'O') {
      setWhoseTurn("You Win!");
      setPscore(pScore+0.5);
      setGameOver(true);
    } else if (winner === 'X') {
      setWhoseTurn("Computer Wins!");
      setCscore(cScore + 0.5);
      setGameOver(true);
    } else if (winner === 'Draw') {
        setWhoseTurn("It's a Draw!");
        setGameOver(true);
    } else {
        setWhoseTurn(userTurn ? "Your Turn : O" : "Computer's Turn : X");
    }

    // Handle Computer's turn only if the game is ongoing and it's their turn
    if (!userTurn && !gameOver && !winner) {
        // Use a slight delay to make the computer move feel natural
        const timer = setTimeout(() => {
            handleComputerChoice();
        }, 1000); 
        return () => clearTimeout(timer); // Cleanup timeout if component unmounts
    }
    
  }, [choices, userTurn, checkWinner, gameOver]);


  // Handles the computer's logic
  const handleComputerChoice = useCallback(() => {
    let emptyCel = [];
    for (let i = 0; i < choices.length; i++) {
      if (choices[i] === "") {
        emptyCel.push(i);
      }
    }
    if (emptyCel.length > 0) {
      const compChoice = emptyCel[Math.floor(Math.random() * emptyCel.length)];
      const newChoices = [...choices];
      newChoices[compChoice] = "X";
      setChoices(newChoices);
      setUserTurn(true); // End computer's turn
    }
  }, [choices]);


  // To get user choices (Only handles 'O' for the user)
  function handleChoice(col) {
    if (userTurn && !choices[col] && !gameOver) {
      const newChoices = [...choices];
      newChoices[col] = "O";
      setChoices(newChoices);
      setUserTurn(false); // Pass turn to computer
    }
  }

  // to assign table columns
  function handleInterior(num) {
    let column = [];
    for (let j = num; j < num + 3; j++) {
      column.push(
        <td key={j} className="w-[20vw] text-center">
          <button
            onClick={() => handleChoice(j)}
            className="m-1 w-[13vw] h-[7.5vh] bg-white my-1 text-2xl font-bold"
            disabled={gameOver || choices[j] !== ""} // Disable button if game over or cell occupied
          >
            {choices[j]}
          </button>
        </td>
      );
    }
    return column;
  }

  // to assign table body rows (simplified)
  function handleAssignment() {
    let rows = [];
    for (let i = 0; i < choices.length; i += 3) {
      rows.push(
        <tr key={i} className="border-2 h-[10vh]">
          {handleInterior(i)}
        </tr>
      );
    }
    return rows;
  }
  
  // Call the function directly in the render
  const tableBodyData = handleAssignment();

  return (
    <>
      <div id="Heading" className="text-3xl text-center py-2 bg-pink-700 text-orange-200">TIC TAC TOE GAME</div>
      <div id="score-board" className="flex justify-around bg-blue-200 text-xl ">
        <div>Player : {pScore}</div>
        <div>Computer : {cScore}</div>
      </div>
      <div id="instructions" className="text-center mt-3 bg-yellow-300 py-4 text-lg">
        {whoseTurn}
        {gameOver && (
            <button onClick={resetGame} className="ml-4 px-4 py-1 bg-blue-500 text-white rounded">
                Play Again
            </button>
        )}
      </div>
      {/* Game Board */}
      <table id="ticTacToe-board" className="border-2 mx-[15vw] mt-[5vh] w-min">
        <tbody className="border-[20px] border-[#209090] bg-pink-600">
          {tableBodyData}
        </tbody>
      </table>
      <button onClick={restartGame} className="ml-[65vw] bg-black p-2">RESTART GAME </button>
    </>
  );
}

export default Game4;
