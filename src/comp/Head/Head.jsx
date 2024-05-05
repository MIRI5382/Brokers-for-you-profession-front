
import "./Head.css"
import { Box, Button } from "@mui/material"
import axios from "axios"
import { useState } from "react"
import { TablShowItem } from "../tables/TablShowItem"
import { ByotyfulAlert } from "../ByotifulAlert"

export const Head = () => {
    debugger
    const [myDataNew, setDataNew] = useState([])
    const [inew, setNew] = useState(false)
    const [iclos, setclos] = useState(false)
    const [myDataClos, setDataClos] = useState([])
    const subjectClos = async () => {
        axios.get(`https://localhost:7061/api/SubjectControler/SubjectClos`)
            .then(async res => {
                const myData =await res.data
                debugger
                setDataClos({ ...myData })
                
            })
            console.log(myDataClos)
    }
    const newSubject = async () => {  
         try{                
            setDataNew(await axios.get(`https://localhost:7061/api/SubjectControler/NewSubject`))                
            }catch(e){
               return e}
    }
    
    return (<div>
        <div id="HeadRash"style={{display:"flex"}} >
        
            <div style={{ paddingLeft: "200px", paddingTop: "40px" }}>
                <Button
                    type="button"
                    style={{ width: "500px", height: "300px", backgroundColor: "black", fontSize: "50px", color: "firebrick" }}
                    onClick={() => {
                        debugger 
                        // subjectClos()
                        setclos(true)}}
                >
                    מקצועות שסוגרים רישום
                </Button>
            </div>
            <div style={{ display: "flex", paddingLeft: "210px", paddingTop: "40px" }}>
                <Button
                    type="button"
                    style={{ width: "500px", height: "300px", backgroundColor: "black", color: "lightseagreen", fontSize: "50px" }}
                    onClick={() =>{debugger
                     newSubject()
                    setNew(true)}}
                >
                    מקצועות חדשים שהתוספו
                </Button>
            </div>
        </div>
        {iclos&&(myDataClos && myDataClos.length > 0 ? myDataClos?.map(p => <Button>{p}</Button>):
       
       <ByotyfulAlert message={"  ! כל המקצועות פתוחים לרשום⏳מהרי להרשם למקצוע הרצוי לפני שנועלים את הרישום "}
        ></ByotyfulAlert>)}
        
{inew&&(myDataNew.data&&myDataNew.data.length > 0 ? myDataNew?.data?.map(p =>console.log(p.categury) &&<Button
                                                                         value={p.categury}
                                                                         >{p.categury}</Button>)
 :<ByotyfulAlert message={"כל המקצעות ישנים"}></ByotyfulAlert>)}

    </div>)
}





