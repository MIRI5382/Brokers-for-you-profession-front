
import "./Head.css"
import { Merge, Search, Subject, ViewQuilt } from "@mui/icons-material"
import { Link } from "react-router-dom"
import { NavBar } from "../NavBar"
import { Button, ButtonBase } from "@mui/material"
import axios from "axios"
import { useState } from "react"
import { NewCourse } from "../New/NewCourse"


export const Head = () => {
    const [myData,setData]=useState("")
    const newSubject=async()=>{
        axios.get(``)
        .then(res=>
            {const myData=res.data
              setData({myData})
            })
                
    }
    return (<div>
        <div style={{display:"flex"}}>
        <div style={{paddingLeft:"200px",paddingTop:"40px"}}>
        <Button
            type="button"
            style={{width:"500px",height:"300px",backgroundColor:"black",fontSize:"50px",color:"firebrick"}}
             onClick={()=>newSubject()}
            >
                מקצועות שסוגרים רישום                   
        </Button>
        </div>
        <div style={{display:"flex",paddingLeft:"210px",paddingTop:"40px"}}>
        <Button
            type="button"
            style={{width:"500px",height:"300px",backgroundColor:"black",color:"lightseagreen",fontSize:"50px"}}
            >
              מקצועות חדשים שהתוספו                    
        </Button>
        </div>
        </div>
        {myData&&myData.length>0&&myData.map(p=><Button>{p}</Button>)}
        
    </div>)
}





