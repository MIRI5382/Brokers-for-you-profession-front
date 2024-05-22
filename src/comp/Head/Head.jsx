
import "./Head.css"
import { Box, Button } from "@mui/material"
import axios from "axios"
import { useEffect, useState } from "react"
import { TablShowItem } from "../tables/TablShowItem"
import { ByotyfulAlert } from "../ByotifulAlert"
import { useNavigate } from "react-router-dom"
import { newSubject } from "../../redux/API/subjects"
import { useDispatch, useSelector } from "react-redux"
import { ShowAll } from "../ShowAll"

export const Head = () => {
    debugger
    const subjects = useSelector(store => store.subjects.subjects);
    // const [myDataNew, setDataNew] = useState([])
    const [newSubject, setnewSubject] = useState(false)
    const [iclos, setclos] = useState(false)
    const [myDataClos, setDataClos] = useState([])
    const nevaget=useNavigate();
    const newArr=[];
    
    // const dispatc=useDispatch();
    const [newSub,setNewSub]=useState({});
    const subjectClos = async () => {
        axios.get(`https://localhost:7061/api/SubjectControler/SubjectClos`)
            .then(async res => {
                const myData =await res.data
                debugger
                setDataClos({ ...myData })
                
            })
            console.log(myDataClos)
    }
    function newS(){
        debugger
        for(var i=subjects?.length-1;i>subjects?.length-10;i--)
        {
            newArr?.push(subjects[i])      
        }
    setNewSub({...newArr})
      console.log("newSub1=")
      console.log(newSub)
      return newArr;
    }

    function show(){
        debugger
        for(var i=0;i<9;i++)
        {
            if(newSub[i])
                newArr.push(newSub[i])   
        }
        newArr.map(n=> movToTabl(n))
    }
    function movToTabl(n)
    {
        debugger
        nevaget("/TablShowItem",{state:n})
    }
    
 
          

                 
    console.log("newSub=")
    console.log(newSub)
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
                    onClick={ () =>{debugger
                        newS()
                        setnewSubject(true)
                        // setDataNew(await newSubject())      
                    }}
                >
                    מקצועות חדשים שהתוספו
                </Button>
            </div>
        </div>
        {iclos&&(myDataClos && myDataClos.length > 0 ? myDataClos?.map(p => <Button>{p}</Button>):
       
       <ByotyfulAlert message={"  ! כל המקצועות פתוחים לרשום⏳מהרי להרשם למקצוע הרצוי לפני שנועלים את הרישום "}
        ></ByotyfulAlert>)}
      {newSubject&&(newSub
                    ?show()                                                                                           
                    :<ByotyfulAlert message={"כל המקצעות ישנים"}></ByotyfulAlert>)}
{/* {myDataNew.data&&(myDataNew.data.length > 0 ? myDataNew?.data?.map(p =>show(p))  */}

 {/* :<ByotyfulAlert message={"כל המקצעות ישנים"}></ByotyfulAlert>)} */}

    </div>)
}





