
import { Button } from "@mui/base"
import { Home, Merge, Person2Outlined, Public, Search, Subject, ViewQuilt } from "@mui/icons-material"
import axios from "axios"
import { useEffect, useState } from "react"
import { Link } from "react-router-dom"
import stayl from "../comp/stayl.css"
import { useDispatch } from "react-redux"
import { setIsGiveSubject } from "../redux/slices/subjectsSlice"
import { TextField } from "@mui/material"
export const NavBar = () => {
    

    return (<>
        <div id="rosh">
            <h1 id="tatel"  >מתווכים לך מקצוע!!!</h1>
        </div>
        <ul>
            <li><Link to={""}><Home></Home>בית</Link></li>
            <li><Link to={"SearchBySivog"} type="text"><Merge></Merge>תצוגה לפי סיווג</Link></li>
            <li><Link to={"SearchByName"} type="text"><Search></Search>חיפוש לפי שם</Link></li>
            <li><Link to={"ShowAll"}> <ViewQuilt></ViewQuilt>הצג הכל </Link></li>
            <li><Link id="b" to={"NewSubject"}><Subject></Subject>הזנת מקצוע חדש</Link></li>
            <li><Link id="b" to={"MyAry"} ><Person2Outlined></Person2Outlined>אזור אישי</Link></li>
        </ul>

    </>)
}