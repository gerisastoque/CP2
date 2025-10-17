import { useNavigate } from "react-router"
const ComentList = () => {
    const navigate = useNavigate();

  return (
    <>
          <button onClick={()=>navigate('/edit:id')}>lista</button>

    </>
  )
}

export default ComentList