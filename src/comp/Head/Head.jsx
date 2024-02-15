import React, { useState } from "react"
import"./Head.css"
import Sivog from "../Sivog/Sivog"
import {NewSubject} from"../New/NewSubject"
import{Pageview}from"@mui/icons-material"
import{ShowAll}from"../ShowAll"
export const Head = () => {
 
    const [clicB1,setClicB1]=useState(false)
    const [clicB2,setClicB2]=useState(false)
    const [clicB3,setClicB3]=useState(false)
    const [clicB4,setClicB4]=useState(false)
    return (<div id="Head">
        <h1 id="h">מתווכים לך מקצוע!!!</h1>
        <div id="but">
            <button id="b" className="btn btn-default" type="search" onClick={()=>setClicB1(true)}>תצוגה לפי סיווג<Pageview></Pageview></button>
            <button id="b" className="btn btn-default" type="text">חיפוש לפי שם<Pageview></Pageview></button>           
            <button id="b" className="btn btn-default" onClick={()=>setClicB3(true)}>הצג הכל</button>
            <button id="b" className="btn btn-default" onClick={()=>setClicB4(true)}>הזנת מקצוע חדש</button>
        </div>
            {clicB1 && <Sivog></Sivog>}
            {clicB3 && <ShowAll></ShowAll>}
            {clicB4 && <NewSubject></NewSubject>}
    </div>) 
}





