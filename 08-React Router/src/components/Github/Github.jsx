import { useEffect, useState } from "react"
import { useLoaderData } from "react-router-dom"

export function Github(){

    //Approach - 1
    // const [data, setData] = useState([])
    // useEffect(()=>{
        
    //     fetch("https://api.github.com/users/darshanbagade")
    //     .then( res => res.json() )
    //     .then( (data) => {
    //         setData(data)
    //         console.log(data)
    //     })

    // },[])

    const data = useLoaderData()

    return (
        <div className="bg-gray-200 flex justify-around items-center p-4">
            <img src={data.avatar_url} alt="Avatar URL" width = "200px" />
            <div className="text-3xl font-bold">Github Followers : {data.followers}</div>
        </div>
    )
} 


export const githubInfoLoader = async () => {
     const response = await fetch("https://api.github.com/users/darshanbagade")
    return response.json()
}

