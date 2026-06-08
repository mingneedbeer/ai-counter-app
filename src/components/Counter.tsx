import { useState } from 'react';

export function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div style={styles.container}>
      <h1 data-testid="counter-value" style={styles.count}>{count}</h1>
      <div style={styles.buttons}>
        <button 
          data-testid="decrement-btn"
          onClick={() => setCount(count - 1)}
          style={styles.button}
        >
          Decrement
        </button>
        <button 
          data-testid="increment-btn"
          onClick={() => setCount(count + 1)}
          style={styles.button}
        >
          Increment
        </button>
        <button 
          data-testid="reset-btn"
          onClick={() => setCount(0)}
          style={{ ...styles.button, ...styles.resetButton }}
        >
          Reset
        </button>
      </div>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  container: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '1rem',
    padding: '2rem',
    fontFamily: 'system-ui, sans-serif',
  },
  count: {
    fontSize: '4rem',
    fontWeight: 'bold',
    margin: 0,
  },
  buttons: {
    display: 'flex',
    gap: '1rem',
  },
  button: {
    padding: '0.75rem 1.5rem',
    fontSize: '1rem',
    border: 'none',
    borderRadius: '0.5rem',
    backgroundColor: '#3b82f6',
    color: 'white',
    cursor: 'pointer',
    transition: 'background-color 0.2s',
  },
  resetButton: {
    backgroundColor: '#ef4444',
  },
};