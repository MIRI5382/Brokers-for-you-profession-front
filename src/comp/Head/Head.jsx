import React, { useState } from "react"
import"./Head.css"
import Sivog from "../Sivog/Sivog"
import {NewSubject} from"../New/NewSubject"
import{Home, Merge,Search, Subject, ViewArray, ViewQuilt}from"@mui/icons-material"
import{ShowAll}from"../ShowAll"
import App from "../../App"
import { Paper } from "@mui/material"

export const Head = () => {
    const [clicB,setClicB]=useState(false)
    const [clicB1,setClicB1]=useState(false)
    const [clicB2,setClicB2]=useState(false)
    const [clicB3,setClicB3]=useState(false)
    const [clicB4,setClicB4]=useState(false)
    return (<div id="Head">
        <h1 id="h">מתווכים לך מקצוע!!!</h1>
        <ul>
            <li><a id="b" onClick={()=>setClicB(true)}>בית<Home></Home></a></li>
            <li><a id="b" type="search" onClick={()=>setClicB1(true)}>תצוגה לפי סיווג<Merge></Merge></a></li>
            <li><a id="b" type="text">חיפוש לפי שם<Search></Search></a></li>           
            <li><a id="b" onClick={()=>setClicB3(true)}>הצג הכל <ViewQuilt></ViewQuilt></a></li>
            <li><a id="b" onClick={()=>setClicB4(true)}>הזנת מקצוע חדש<Subject></Subject></a></li>
        </ul>
            {/* {clicB&&<App></App>} */}
            {clicB1 && <Sivog></Sivog>}
            {clicB3 && <ShowAll></ShowAll>}
            {clicB4 && <NewSubject></NewSubject>}
            
            
           
    </div>) 
}





