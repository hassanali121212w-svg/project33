import { useState, useEffect } from "react"
import { getAllList } from "../services/ListServices"
import { Link } from "react-router-dom"
import List from "../components/List"

const AllList = () => {
  const [list, setList] = useState([])
  const [load, setLoad] = useState(true)
  const [error, setEror] = useState(null)
  useEffect(() => {
    const loadAllList = async () => {
      try {
        const data = await getAllList()
        setList(data)
        setLoad(false)
      } catch (error) {
        setEror("failed to load the list")
        setLoad(false)
      }
    }
    loadAllList()
  }, [])

  if (loading) return <p>Loading projects...</p>
  if (error) return <p>{error}</p>

  return (
    <div className="All-list">
      <h1>All list</h1>
      <Link to="/list/add">
      <button>create-list</button>
      </Link>

      {list.map((lists)=>(
        <List key={lists._id} lists={lists}/>
      ))}
    </div>
  )
}

export default AllList
