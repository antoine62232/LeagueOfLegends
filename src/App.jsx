import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './App.css'
import HomePage from './Pages/HomePage'
import 'bootstrap/dist/css/bootstrap.min.css';
import NavBar from './Components/NavBar';
import ChampionPage from './Pages/ChampionPage';
import ChampionDetails from './Pages/ChampionDetails';
import RegionsPage from './Pages/RegionsPage';
import RegionDetails from './Pages/RegionDetails';
import LorePage from './Pages/LorePage';
import RelationsPage from './Pages/RelationsPage';
import QuizPage from './Pages/QuizPage';

function App() {


  return (<>
    <BrowserRouter>
      <NavBar />
      <Routes>
        <Route path='/' element={<HomePage />} />
        <Route path='/lore' element={<LorePage />} />
        <Route path='/champions' element={<ChampionPage />} />
        <Route path='/champions/:id' element={<ChampionDetails />} />
        <Route path='/relations' element={<RelationsPage />} />
        <Route path='/regions' element={<RegionsPage />} />
        <Route path='/regions/:id' element={<RegionDetails />} />
        <Route path='/quiz' element={<QuizPage />} />
      </Routes>
    </BrowserRouter>
  </>
  )
}

export default App
