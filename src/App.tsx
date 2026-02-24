import {Routes, Route} from 'react-router-dom';

import {NavBar} from './navbar/navbar.tsx';
import {Home} from './home/home.tsx';
import {Jobs} from './jobs/jobs.tsx';
import {Admin} from './admin/admin.tsx';
import {Panel} from './panel/panel.tsx';
import {AdminPanel} from './panel/adminPanel.tsx';

import './App.css'

function App() {

  return (
    <>
      <NavBar />

      <Routes>
        <Route path="/" element={
          <Home/>
        }/>
        <Route path="/home" element={
          <Home/>
        }/>
        <Route path="/jobs" element={
          <Jobs/>
        }/>
        <Route path="/about" element={
          <Admin/>
        }/>
        <Route path='/panel' element={
          <Panel />
        }/>
        <Route path='/adminpanel' element={
          <AdminPanel />
        }/>
      </Routes>
    </>
  )
}

export default App