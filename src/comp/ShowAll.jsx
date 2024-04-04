
import { Button, Table, ToggleButton } from "@mui/material"
import { useEffect, useState } from "react"
import { DataAll, TablShowItem } from "./tables/TablShowItem";
import stayl from "../comp/stayl.css"
import { X } from "@mui/icons-material";
import { useDispatch, useSelector } from "react-redux";
import { getAllSubject } from "../redux/API/subjects";

export const ShowAll = () => {
    const [dataNames, setDataNames] = useState()
    const mydata = [
        {
            "codeSubject": 10,
            "subjectName": "ראיתי חשבון",
            "sortStudents": "boy",
            "price": 19000,
            "place": "מרכז רוח",
            "city": "ירושלים",
            "tests": "mytast.txt",
            "lengthOf": 3,
            "contactMan": "אבי",
            "contactManPhone": "053364125",
            "maxNumInscribed": 50,
            "numInscribed": 0,
            "categury": "ראית חשבון",
        }
    ]
    const [movToTable, setmovToTable] = useState({})
    const subjects = useSelector(store => store.subjects.subjects);
    console.log("subjects"+{subjects})
    const dispatch = useDispatch();
    
    useEffect(() => {
        if (!subjects)
            dispatch(getAllSubject());       
    })
    const mov = []
    return (<div style={{ direction: "rtl" }}>
        {subjects && subjects.length > 0 &&
            <div style={{  marginRight: "right", display: 'flex', flexDirection: 'row' }}>
                {subjects?.map(x =>
                    
                    <div id="allSubject">
                        {console.log(x.subjectName)}
                        <Button
                            onClick={() => setmovToTable({ x })}
                            style={{ display: "flex", backgroundColor: "cadetblue", color: "burlywood", fontSize: "25px" }}
                        >{x.subjectName}
                        </Button>
                    </div>)}
            </div>

        }
        {movToTable && movToTable.x && mov?.push(movToTable.x)}
        {mov?.map(p => <TablShowItem props={p}></TablShowItem>)}
    </div>)
}
