import { useParams } from "react-router-dom"
//this is used to get the userid from the url route from browser (main.jsx) to this component

export function User(){
    
    const {userid} = useParams()
    return (
        <div className="bg-gray-300 text-xl text-center py-4">User:{userid}</div>
    )
}