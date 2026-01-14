import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { createList } from "../services/ListServices"

const NewList =()=>{
  const navigate = useNavigate()

  const [list, setList] = useState({
    title: "",
    description: "",
  })

  const handleChange = (e) => {
    setList({ ...list, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const created = await createList(list)
    navigate(`list/${created._id}`)
  }

  return (
    <div className="adding-list">
      <h1> create a new list</h1>
      <form onSubmit={handleSubmit}>
        <label>list title</label>
        <input
          name="name"
          value={list.title}
          onChange={handleChange}
          required
        />
        <label>description</label>
        <input
          name="description"
          value={list.description}
          onChange={handleChange}
        />
        <button type="submit">create List</button>
      </form>
    </div>
  )

}
export default NewList
