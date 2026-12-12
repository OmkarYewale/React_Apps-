import React from 'react'
import Header from './componants/Header/Header'
import Footer from './componants/Footer/Footer'
import { Outlet } from 'react-router'


export default function Xlayout() {
    return (
        <>
        <Header></Header>
        <Outlet></Outlet>
        <Footer></Footer>
        </>
    )
}
