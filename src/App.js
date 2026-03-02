import './App.css';
// I-import ang main page mula sa iyong folder structure
import HomePage from './App/Main/HomePage/page';

function App() {
  return (
    <div className="App">
      {/* I-render ang buong Home Page content */}
      <HomePage />
    </div>
  );
}

export default App;