import react from "react"
import Header from "./components/Header/Header"
import Footer from "./components/Footer/Footer"
import { Outlet } from "react-router-dom"

// Outlet : it will use Layout as a Base(which will not change)
// and the components inside the Outlet will change
//we have to mention about outlet inside the index/main.jsx file 
export function Layout(){

    return (
        <>
        <Header/>
        <Outlet/>
        <Footer/>
        </>
    )
}