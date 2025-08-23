import HelloWorld from './HelloWorld';
import UserInfo from './UserInfo';
import ColoredSentences from './ColoredSentences';
import './App.css';

function App() {
  return (
    <div className="app-container">
      <h1 className="app-title">React Components Task</h1>
      <HelloWorld />
      <UserInfo />
      <ColoredSentences />
    </div>
  );
}

export default App;