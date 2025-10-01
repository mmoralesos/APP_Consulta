// client/src/App.js
import './App.css';
import PostList from './components/PostList'; // Importamos el nuevo componente

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <h1>Mi Blog Interactivo</h1>
        <p>Un espacio para aprender y compartir</p>
      </header>
      <main>
        <PostList /> {/* Usamos el componente aquí */}
      </main>
      <footer className="App-footer">
        <p>© Proyecto Web - Grupo 11 - NRC:73627</p>
      </footer>
    </div>
  );
}

export default App;








//import logo from './logo.svg';
//import './App.css';

//function App() {
//  return (
//    <div className="App">
//      <header className="App-header">
//        <img src={logo} className="App-logo" alt="logo" />
//        <p>
//          Edit <code>src/App.js</code> and save to reload.
//        </p>
//        <a
//          className="App-link"
//          href="https://reactjs.org"
//          target="_blank"
//          rel="noopener noreferrer"
//        >
//          Learn React
//        </a>
//      </header>
//    </div>
//  );
//}

//export default App;
