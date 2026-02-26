import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import AllTasks from './pages/AllTasks';
import PendingTasks from './pages/PendingTasks';
import CompletedTasks from './pages/CompletedTasks';
import './App.css';

function App() {
  return (
    <Router>
      <div className="app-container">
        <header className="app-header">
          <h1>📝 Redux To-Do List</h1>
          <p>Manage your tasks efficiently</p>
        </header>

        <nav className="app-nav">
          <Link to="/" className="nav-link">All Tasks</Link>
          <Link to="/pending" className="nav-link">Pending</Link>
          <Link to="/completed" className="nav-link">Completed</Link>
        </nav>

        <main className="app-main">
          <Routes>
            <Route path="/" element={<AllTasks />} />
            <Route path="/pending" element={<PendingTasks />} />
            <Route path="/completed" element={<CompletedTasks />} />
          </Routes>
        </main>

        <footer className="app-footer">
          <p>Built with React & Redux Toolkit</p>
        </footer>
      </div>
    </Router>
  );
}

export default App;
