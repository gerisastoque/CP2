import { useNavigate } from "react-router";
const EditComment = () => {
    const navigate = useNavigate();
  
  return (
    <div>
                <button onClick={()=>navigate('/')}>lista</button>

    </div>
    
  )
}

export default EditComment