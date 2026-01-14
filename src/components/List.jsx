import { Link } from "react-router-dom";
const List = ({List})=>{
  return(
    <Link to={`/list/${List._id}`} className="list-card">
      <div className="the-list">
        <h3>{List.name}</h3>
        <p>{List.description}</p>
      </div>
    </Link>
  )
}

export default List
