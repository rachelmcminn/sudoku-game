import React from "react";
import Cell from "./Cell";

const Board = ({board, locked, isSolved, notes, onCellChange}) => {
  // style borders for each cell
  const getCellStyle = (rowIndex, colIndex) => {
    const style = {};
    
    if (colIndex === 2 || colIndex === 5) {
      style.borderRight = '3px solid #282c34';
    }
    if (rowIndex === 2 || rowIndex === 5) {
      style.borderBottom = '3px solid #282c34';
    }
    return style;
  };

  return (
    <div className="board">
      {board.map((row, rowIndex) => (
        row.map((cell, colIndex) => {
          const isLocked = locked[rowIndex][colIndex] || isSolved;
          const cellClass = `cell ${locked[rowIndex][colIndex] ? 'locked' : 'editable'}`;
          const cellNotes = notes[rowIndex][colIndex];
          
          return (
            <Cell 
              key={`${rowIndex}-${colIndex}`}
              value={cell === 0 ? '' : cell}
              notes={cellNotes}
              isLocked={isLocked}
              onChange={(e) => onCellChange(rowIndex, colIndex, e.target.value)}
              className={cellClass}
              style={getCellStyle(rowIndex, colIndex)}
            />
          );
        })
      ))}
    </div>
  );
};

export default Board;