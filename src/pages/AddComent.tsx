import { useNavigate } from "react-router"
const AddComent = () => {
  const navigate = useNavigate();
  return (
    <div>AddComent
      <button onClick={()=>navigate('/')}>lista</button>
    </div>
  )
}

export default AddComent