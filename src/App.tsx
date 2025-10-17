import './App.css'
import {Routes, Route, BrowserRouter } from 'react-router'
import AddComent from './pages/AddComent'
import ComentList from './pages/ComentList'
import EditComment from './pages/EditComment'
import FavoriteComment from './pages/FavoriteComment'

function App() {

  return (
    <>
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<ComentList/>}/>
        <Route path='/add' element={<AddComent/>}/>
        <Route path='/favorites' element={<FavoriteComment/>}/>
        <Route path='/edit/:1' element={<EditComment/>}/>
      </Routes>
    </BrowserRouter>
  </>
  )
}

export default App
