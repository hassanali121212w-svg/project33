import { useState, useEffect } from "react"
import { useParams, useNavigate } from "react-router-dom"
import { getList, deleteList } from "../services/ListServices"

const DetailList=()=>{
  const { listId } = useParams()
  const [list, setList] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const loadListDetail = async () => {
      try {
        const data = await getList(listId)
        setList(data)
        setLoading(false)
      } catch (error) {
        setError("failed to load the details")
        setLoading(false)
      }
    }

    loadListDetail()
  },[listId])

  if (loading) return <p>Loading project...</p>
  if (error) return <p>{error}</p>

  return(
    <div className="list-details">
      <h1>{list.title}</h1>

      <p>
        <strong>Description:</strong> {list.description}
      </p>

      
    </div>
  )
}

export default DetailList
