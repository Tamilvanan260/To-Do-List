import { useState } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';

import Signup from "./pages/signup"
import Login from './pages/login';
import Landing from './pages/landing';



function App() {

  const [user, setNameUser] = useState([
    {
      username: "Jhon",
      password: "123"
    }
  ])
  return (
    <div>

      <BrowserRouter>
        <Routes>
          <Route path='/' element={<Login user={user} setNameUser={setNameUser} />}></Route>
          <Route path='/signup' element={<Signup user={user} setNameUser={setNameUser} />}></Route>
          <Route path='/login' element={<Login user={user} setNameUser={setNameUser} />}></Route>
          <Route path='/landing' element={<Landing />}></Route>
        </Routes>
      </BrowserRouter>

    </div>
  )
}


export default App;
