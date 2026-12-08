import { useNavigate } from "react-router-dom"

const Navigation = () => {
    const navigate = useNavigate()

    const back = () => {
        navigate(-1)
    }
    const Next = () => {
        navigate(+1)
    }

    return (
        <div className="flex justify-center gap-3 ">
            <button onClick={back}
             className="bg-emerald-300 text-black rounded-md active:scale-90 p-3">
                Back
            </button>
            <button onClick={Next}
            className="bg-emerald-300 text-black rounded-md active:scale-90 p-3">
                Next
            </button>
        </div>
    )
}

export default Navigation
