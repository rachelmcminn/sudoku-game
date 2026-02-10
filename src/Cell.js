import React from "react";

const Cell = ({value, notes, onChange, isLocked, className, style}) => {
    const handleKeyDown = (e) => {
    if (e.key >= '1' && e.key <= '9') {
      e.preventDefault();
      onChange({ target: { value: e.key } });
    } else if (e.key === 'Backspace' || e.key === 'Delete') {
      e.preventDefault();
      onChange({ target: { value: '' } });
    }
  };
   
    if(value) {
        return (
            <input
                type="text"
                className={className}
                style={style}
                value={value}
                onChange={onChange}
                maxLength="1"
                disabled={isLocked}
                onKeyDown={handleKeyDown}
            />
        );
    }

    if (notes && notes.length > 0) {
        return (
            <div className={className} style={{...style, position: 'relative', padding: 0}}>
                <input
                    type="text"
                    className="cell-input-hidden"
                    onChange={() => {}}
                    maxLength="1"
                    disabled={isLocked}
                    onKeyDown={handleKeyDown}
                    style={{
                        position: 'absolute',
                        width: '100%',
                        height: '100%',
                        opacity: 0,
                        cursor: 'pointer'
                    }}
                />
                <div className="notes-grid">
                    {[1,2,3,4,5,6,7,8,9].map(num => (
                        <span key={num} className={notes.includes(num) ? 'note-visible' : 'note-hidden'}>
                            {num}
                        </span>
                    ))}
                </div>              
            </div>
        );
    }
   
    // empty cell
    return (
        <input
        type="text"
        style={style}
        className={className}
        value={value}
        onChange={onChange}
        maxLength="1"
        disabled={isLocked}
        />
    );
};

export default Cell;