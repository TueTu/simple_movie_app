
import { Route, Routes } from 'react-router';
import './App.css';
import Header from './components/Header';
import Homee from './components/Homee'
import NotFound from './components/NotFound';
import Detail from './components/Detail';
function App() {
  return (
    <div className="App">
      <Header/>
      <Routes>
        <Route path="/"  element={<Homee/>}  />
        <Route path="home" element = {<Homee/>}  />
        <Route path="*" element = {<NotFound/>} />
        <Route path="/movies/detail/:movieId" element={<Detail/>} />
      </Routes>
    </div>
  );
}

export default App;
