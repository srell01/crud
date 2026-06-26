import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import TopBar from './components/TopBar'
import Container from 'react-bootstrap/Container';
import Navbar from 'react-bootstrap/Navbar';
import DataTable from './components/DataTable'
import AddForm from './components/AddForm'
import { Route, Routes } from 'react-router-dom'
import Editform from './components/Editform'


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <TopBar></TopBar>
     <Routes>
      <Route path='/' element={<DataTable/>}></Route>
      <Route path='/add' element={<AddForm/>}></Route>
      <Route path='/editform/:id' element={<Editform/>}/>
     </Routes>


    </>
  )
}

export default App
