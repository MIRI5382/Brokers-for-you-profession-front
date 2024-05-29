
import { Box, Button, Rating, Stack } from "@mui/material"
import axios from "axios"
import { useEffect, useState } from "react"
import { TablShowItem } from "../tables/TablShowItem"
import { ByotyfulAlert } from "../ByotifulAlert"
import { useNavigate } from "react-router-dom"
import { newSubject } from "../../redux/API/subjects"
import { useDispatch, useSelector } from "react-redux"
import { ShowAll } from "../ShowAll"
import { Calculate } from "@mui/icons-material"
import stayl from "../stayl.css"

export const Head = () => {
    debugger
    const subjects = useSelector(store => store.subjects.subjects);
    // const [myDataNew, setDataNew] = useState([])
    const [newSubject, setnewSubject] = useState(false)
    const [iclos, setclos] = useState(false)
    const [myDataClos, setDataClos] = useState([])
    const nevaget = useNavigate();
    const newArr = [];



    // const dispatc=useDispatch();
    const [newSub, setNewSub] = useState([]);
    const subjectClos = async () => {
        axios.get(`https://localhost:7061/api/SubjectControler/SubjectClos`)
            .then(async res => {
                const myData = await res.data
                debugger
                setDataClos({ ...myData })

            })
        console.log(myDataClos)
    }
    function newS() {
        debugger
        for (var i = subjects?.length - 1; i > subjects?.length - 10; i--) {
            newArr?.push(subjects[i])
        }
        setNewSub({ ...newArr })
        console.log("newSub1=")
        console.log(newSub)

        return newArr;
    }

    function show() {
        debugger
        for (var i = 0; i < 9; i++) {
            if (newSub[i])
                newArr.push(newSub[i])
        }
        // newArr.map(n => movToTabl(n))
    }


    console.log("newSub=")
    console.log(newSub)
    return (<div id="home">
        <div id="dtext">
            <h id="t1">מתווכים לך</h>
            <h id="t2">מקצוע</h>
            <div id="Bigtext">
                <p id="t3">אם אתה מחפש מקצוע שמדבר אליך ואתה רוצה להתמחות בו, או שיש לך מקצוע מתקדם שאתה רוצה לפתוח לו בית ספר.</p>
                <div id="youtext">
                    <p id="t4"> אתה במקום הנכון -</p>
                    <p></p>
                </div>
            </div>
        </div>
        {/* <Button
            sx={{
                width: "30%",
                color: "093884"
            }}
        >לפתיחת אזור אישי</Button> */}
        <div id="dnews">
        <Button
            id="news"
            onClick={ () =>{debugger
                newS()
                setnewSubject(true)
                // setDataNew(await newSubject())      
            }}
        >מקצועות חדשים שנכנסו</Button>
        </div>
        {/* <div style={{ display: "flex", paddingLeft: "210px" }}>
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
            </div> */}


        {iclos && (myDataClos && myDataClos.length > 0 ? myDataClos?.map(p => <Button>{p}</Button>) :

            <ByotyfulAlert message={"  ! כל המקצועות פתוחים לרשום⏳מהרי להרשם למקצוע הרצוי לפני שנועלים את הרישום "}
            ></ByotyfulAlert>)}

        {newSubject && show()}
        {newSubject && (newArr?.length > 0 ?nevaget("/TableSivog", { state: newArr })
            : <ByotyfulAlert message={"כל המקצעות ישנים"}></ByotyfulAlert>)}

    </div>)
}





