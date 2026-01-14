import { useState, useEffect } from "react"
import { Route, Routes } from "react-router"
import { CheckSession } from "./services/Auth"

import Register from "./pages/Register"
import SignIn from "./pages/SignIn"
import Nav from "./components/Nav"
import AllList from "./pages/All-list"
import NewList from "./pages/NNew-list"
import DetailList from "./pages/DDetail-list"

import reactLogo from "./assets/react.svg"
import viteLogo from "/vite.svg"

import "./App.css"

function App() {
  const [user, setUser] = useState(null)

  const checkToken = async () => {
    //If a token exists, sends token to localStorage to persist logged in user
    const userData = await CheckSession()
    setUser(userData)
  }

  const handleLogOut = () => {
    //Reset all auth related state and clear localStorage
    setUser(null)
    localStorage.clear()
  }

  useEffect(() => {
    const token = localStorage.getItem("token")
    // Check if token exists before requesting to validate the token
    if (token) {
      checkToken()
    }
  }, [])

  return (
    <>
      <Nav user={user} handleLogOut={handleLogOut}>
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/register" element={<Register />} />
            <Route path="/SignIn" element={<SignIn />} setUser={setUser} />
            <Route path="/list" element={<AllList />} />
            <Route path="/list/add" element={<NewList />} />
            <Route path="/list/:listId" element={<DetailList />} />
          </Routes>
        </main>
      </Nav>
    </>
  )
}

export default App
