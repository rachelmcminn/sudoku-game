import React, {useState, useEffect} from 'react';
import './App.css';
import Board from './Board';

// ideas
// add settings (user could set if what you enter gets validated immediately or not)
// theme customization
// stats
// make an account (optional. link with app in future)

// const initialBoard = []; //9x9 array with initial values (empty when 0)
// const generateBlankBoard = () => {
//   return Array(9).fill(null).map(() => Array(9).fill(0));
// };

// check if num is valid in a given position
const isValid = (board, row, col, num) => {
  // check row
  for (let i=0; i < 9; i++){
    if(board[row][i] === num) return false;
  }

  // check col
  for (let i=0; i < 9; i++) {
    if(board[i][col] === num) return false;
  }

  // check 3x3
  const startRow = row - (row % 3);
  const startCol = col - (col % 3);
  for(let i=0; i<3; i++){
    for(let j=0; j<3; j++){
      if(board[i+startRow][j + startCol] === num ) return false;
    }
  }
  return true;
};

const fillBoard = (board) => {
  for(let row = 0; row < 9; row++) {
    for (let col = 0; col < 9; col++) {
      if(board[row][col] === 0){
        const numbers = [1,2,3,4,5,6,7,8,9].sort(() => Math.random() - 0.5);

        for (let num of numbers) {
          if (isValid(board, row, col, num)){
            board[row][col] = num;

            if (fillBoard(board)) {
              return true;
            }
            board[row][col] = 0;
          } 
        }
         return false;
      }
     
    }
  }
  return true;
}

const generateSudokuBoard = (difficulty = 'easy') => {
  // generate empty board
  // fill board with solution
  // set no. of cells to be removed based on difficulty level
  // remove cells randomly

  const board = Array(9).fill(null).map(() => Array(9).fill(0));
  fillBoard(board);

  const solution = board.map(row => [...row]);

  const cellsToRemove = {
    easy: 29,
    medium: 41,
    hard: 52,
    expert: 61
  }
  const toRemove = cellsToRemove[difficulty] || cellsToRemove.easy;

  // lock the prefilled cells
  const locked = Array(9).fill(null).map(()=> Array(9).fill(true));

  // randomly remove cells
  let removed = 0;
  while (removed < toRemove) {
    const row = Math.floor(Math.random() * 9);
    const col = Math.floor(Math.random() * 9);

    if(board[row][col] !== 0) {
      board[row][col] = 0;
      locked[row][col] = false;
      removed++;
    }
  }
  return { board, locked, solution };
}

const checkSolution = (board, solution) => {
  // first check if board is complete (all cells filled)
  // for (let row=0; row < 9; row++) {
  //   for (let col=0; col < 9; col++) {
  //     if(board[row][col] === 0) {
  //       return {
  //         isComplete: false,
  //         isCorrect: false,
  //         message: "please finish the board!",
  //         type: 'info'
  //       };
  //     }
  //   }
  // }

  // check if board matches solution
  for (let row=0; row < 9; row++) {
    for (let col=0; col < 9; col++) {
      if(board[row][col] !== solution[row][col]) {
        return {
          isComplete: true,
          isCorrect: false,
          message: "solution is incorrect, keep trying!",
          type: 'error'
        };
      }
    }
  } 

  return {
    isComplete: true,
    isCorrect: true,
    message: "congratulations! you solved the puzzle :)",
    type: 'success'
  }
}

function App() {
  const [difficulty, setDifficulty] = useState('easy');
  const [board, setBoard] = useState([]);
  const [locked, setLocked] = useState([]);
  const [solution, setSolution] = useState([]);
  const [message, setMessage] = useState({ text: '', type: '' });
  const [timer, setTimer] = useState(0);
  const [isTimerRunning, setIsTimerRunning] = useState(false);
  const [gameStarted, setGameStarted] = useState(false);
  const [savedGame, setSavedGame] = useState(null);
  const [notesMode, setNotesMode] = useState(false);
  const [notes, setNotes] = useState([]);
  const [mistakes, setMistakes] = useState(0);
  const [hintsUsed, setHintsUsed] = useState(0);
  const [score, setScore] = useState(null);
  const [isSolved, setIsSolved] = useState(false);

  const handleNewGame = () => {
    const { board: newBoard, locked: newLocked, solution: newSolution } = generateSudokuBoard(difficulty);
    setBoard(newBoard);
    setLocked(newLocked);
    setSolution(newSolution);
    setMessage({text: '', type: ''});
    setTimer(0);
    setIsTimerRunning(true);
    setGameStarted(true);
    setNotes(Array(9).fill(null).map(() => Array(9).fill([])));
    setMistakes(0);
    setHintsUsed(0);
    setScore(null);
    setIsSolved(false);
  };

  const handleStartGame = () => {
    handleNewGame();
  };

  const handleReturnHome = () => {
    // save current game state
    setSavedGame({
      board: board.map(row => [...row]),
      locked: locked.map(row=> [...row]),
      solution: solution.map(row => [...row]),
      notes: notes.map(row => row.map(cell => [...cell])),
      difficulty: difficulty,
      timer: timer,
      message: {...message},
      mistakes: mistakes,
      hintsUsed: hintsUsed,
      score: score,
      isSolved: isSolved
    });
    setIsTimerRunning(false);
    setGameStarted(false); //go back to home screen
  };

  const handleContinueGame = () => {
    if (savedGame) {
      setBoard(savedGame.board);
      setLocked(savedGame.locked);
      setSolution(savedGame.solution);
      setNotes(savedGame.notes);
      setDifficulty(savedGame.difficulty);
      setMistakes(savedGame.mistakes);
      setHintsUsed(savedGame.hintsUsed);
      setScore(savedGame.score);
      setTimer(savedGame.timer);
      setMessage(savedGame.message);
      setIsSolved(savedGame.isSolved);
      setIsTimerRunning(!savedGame.isSolved);
      setGameStarted(true);
    }
  }

  useEffect(() => {

  }, []);

  // timer effect
  useEffect(() => {
    let interval;
    if (isTimerRunning) {
      interval = setInterval(() => {
        setTimer(prev => prev+1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isTimerRunning]);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleCellChange = (row, col, val) => {
    if (!locked|| !locked[row] ||locked[row][col] || isSolved) return;

    if(notesMode) {
      const num = parseInt(val);
      if (num >= 1 && num <= 9) {
        const newNotes = notes.map(r => r.map(c=> [...c]));
        const cellNotes = newNotes[row][col];
        const noteIndex = cellNotes.indexOf(num);

        if(noteIndex > -1) {
          cellNotes.splice(noteIndex, 1); //remove note if it exists
        } else {
          cellNotes.push(num);
          cellNotes.sort();
        }
        setNotes(newNotes);
      }
    } else {
        const num = parseInt(val) || 0;
        const newBoard = board.map(row => [...row]);
        newBoard[row][col] = num;
        setBoard(newBoard);

        // increment mistakes
        if(num !== 0 && num !== solution[row][col]) {
          setMistakes(prev => prev + 1);
        }

        // clear notes
        if (num) {
          const newNotes = notes.map(r => r.map(c => [...c]));
          newNotes[row][col] = [];
          setNotes(newNotes);
        }

        setTimeout(() => {
          checkIfComplete(newBoard);
        }, 100);
      }
    
    
    setMessage({text: '', type: ''}); //clear
  };

  const checkIfComplete = (currentBoard) => {
    let isComplete = true;
    for(let row=0; row < 9; row++) {
      for(let col = 0; col < 9; col++) {
        if(currentBoard[row][col] === 0) {
          isComplete = false;
          break;
        }
      }
      if (!isComplete) break;
    }

    if(isComplete){
      const result = checkSolution(currentBoard,solution);
      setMessage({text: result.message, type: result.type });
      if(result.isCorrect) {
        setIsTimerRunning(false); //stop timer when solved
        setIsSolved(true);
        const finalScore= calculateScore(timer,difficulty,hintsUsed,mistakes);
        setScore(finalScore);
      }
    }
  };

  const calculateScore = (timer, difficulty, hintsUsed, mistakes) => {
    let baseScore =1000;
    const difficultyMultiplier = {
      easy: 1,
      medium: 1.5,
      hard: 2,
      expert: 2.5
    };

    baseScore *= difficultyMultiplier[difficulty];
    baseScore -= timer *2; //lose 2 points per second
    baseScore -= mistakes *100; //mistakes pentalty
    baseScore -= hintsUsed *50; //hintsUsed penalty
    
    return Math.max(0, Math.round(baseScore));

  }

  
  return (
    <div className="App">
      <header className="App-header" onClick={handleReturnHome}>
        <h1 className="big-title">
          <span className="yippee">
            <span>y</span>
            <span>i</span>
            <span>p</span>
            <span>p</span>
            <span>e</span>
            <span>e</span>
          </span>
          <span className="sudoku">
            <span>s</span>
            <span>u</span>
            <span>d</span>
            <span>o</span>
            <span>k</span>
            <span>u</span>
          </span>
        </h1>
      </header>


      {!gameStarted ? (
        // welcome screen
        <>
          <div className="starting-form"> 
            <div className='difficulty'>
              <label htmlFor="difficulty-select">Difficulty</label>
              <select 
                id="difficulty-select"
                value={difficulty}
                onChange={(e) => setDifficulty(e.target.value)}
              >
                <option value="easy">Easy</option>
                <option value="medium">Medium</option>
                <option value="hard">Hard</option>
                <option value="expert">Expert</option>
              </select>
            </div>
          
            <div className="home-buttons">
              {savedGame && (
                <button onClick={handleContinueGame}>Continue Saved Game ({String(savedGame.difficulty)})</button>
              )}
              <button onClick={handleStartGame} className="start-button">Start Game!</button>
            </div>
          </div>
        
        <div className="board-wrapper">
        </div>
        </>
      ) : (
  // game screen
  <>
   
      <div className="game-info">
        <div>difficulty: {difficulty}</div>
        <div className="timer">time: {formatTime(timer)}</div>
      </div>

      {message.text && (
        <div className={`message ${message.type}`}>
          {message.text}
          {score !== null && (
            <div className="score-display">
              final score: {score} points!
            </div>
          )}
        </div>
      )}

      <div className="stats-bar">
        <button
          onClick={() => setNotesMode(!notesMode)}
          className={notesMode ? 'notes-active' : ''}>
          {notesMode ? 'notes ON' : 'notes OFF'}
        </button>
        <span>mistakes: {mistakes}</span>
        <span>hints: {hintsUsed}</span>
      </div>
   

    <div className="board-wrapper">
      {board.length > 0 ? (
        <Board
          board={board}
          locked={locked}
          notes={notes}
          onCellChange={handleCellChange}
        />
      ) : (
        <p>Loading board...</p>
      )}
    </div>
  </>
)}
     
    </div>
  );
};

export default App;
