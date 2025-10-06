import logo from './logo.svg';
import './App.css';
import Hello from './Hello';
import Counter from './Counter';

function App() {
  return (
    <div className="App">
      {/* Define Reducers: To specify how the applications
      state changes in response to action, reducers are used. */}
      {/* <Hello /> */}
      <Counter />
    </div>
  );
}

export default App;