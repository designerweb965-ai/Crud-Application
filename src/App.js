import logo from './logo.svg';
import './App.css';
import HomePage from './components/HomePage';
import SecondPage from './components/SecondPage';
import { BrowserRouter, Route, Routes } from 'react-router-dom';

function App() {
  return (
    <div className="App">
      {/* <HomePage/> */}
      {/* <SecondPage/> */}
      <BrowserRouter>
      <Routes>
        <Route expect path='/' element={<HomePage/>}></Route>
        <Route expect path='/adduser' element={<SecondPage/>}></Route>
      </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
