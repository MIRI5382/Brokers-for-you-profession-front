
import { Button, Table, ToggleButton } from "@mui/material"
import { useEffect, useState } from "react"
import { DataAll, TablShowItem } from "./tables/TablShowItem";
import stayl from "../comp/stayl.css"
import { X } from "@mui/icons-material";
import { useDispatch, useSelector } from "react-redux";
import { getAllSubject } from "../redux/API/subjects";
import { useNavigate } from "react-router-dom";
import { setIsGiveSubject } from "../redux/slices/subjectsSlice";

export const ShowAll = ({props}) => {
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
    useEffect(() => {
        dispatch(setIsGiveSubject(false));
    }, []);
    const [movToTable, setmovToTable] = useState({})
    const subjects = useSelector(store => store.subjects.subjects);
    console.log("subjects"+{subjects})
    const dispatch = useDispatch();
    const nevigrt=useNavigate();
    useEffect(() => {
        if (!subjects)
            dispatch(getAllSubject());       
    })
    const mov = []
    function tablShowItem(p){
        nevigrt("/TablShowItem",{state:p})
    }
    return (<div style={{ direction: "rtl" }}>
        {subjects && subjects.length > 0 &&
             <div style={{display: "flex",flexWrap: "wrap"}}>
                {subjects?.map(x =>
                    
                    <div id="allSubject">
                       { 
                        <Button
                            onClick={() => setmovToTable({ x })}
                            style={{ display: "flex", backgroundColor: "cadetblue", color: "burlywood", fontSize: "25px" }}
                        >{x.subjectName}{console.log({x})}
                        </Button>}
                   </div>
                    )}
             </div>

        }
        {movToTable && movToTable.x && mov?.push(movToTable.x)}
        {mov?.map(p => tablShowItem(p))}
    </div>)
}
