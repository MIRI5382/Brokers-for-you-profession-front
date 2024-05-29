import { Button, FormControl, InputLabel, MenuItem, Select } from "@mui/material"
import { useEffect, useState } from "react"
import { useDispatch, useSelector } from "react-redux"
import { Inscribed } from "../tables/Inscribed"
import { setIsGiveSubject } from "../../redux/slices/subjectsSlice"
import { UpFile } from "./UpFile"
import { useLocation, useNavigate } from "react-router-dom"

export const Ilearn = () => {
    const location = useLocation();
    const props = location.state;
    const [ishos, setshos] = useState()
    const [i, seti] = useState(false)
    const [mach, setmach] = useState(false)
    const subjects = useSelector(store => store.subjects.subjects);

    const dispatch = useDispatch();
   const navigate=useNavigate();
    useEffect(() => {
        dispatch(setIsGiveSubject(false));
    }, []);
    const myS = []
    const myC = []
    const myT = []
    const myI = []
    myI.push(props);
    fullmyS()
    function fullmyS() {
    for (let i = 0; i < subjects?.length; i++) {  
        debugger
      subjects[i]?.sInscribed?.map(s=>s.tzInscribed == props.tzInscribed
        &&myS.push(subjects[i])
        &&myC.push(subjects[i]?.sCourses)           
        &&myT.push(subjects[i]?.sCourses?.map(c=>c.length!=0&&c.times))
        )
      }
 }
   

    const ihear = ["מקצוע", "קורסים", "זמנים", "פרטים אישים", "התאמות ואבחונים"]
    function UpDateSubject(a){
        debugger
       navigate('/TablShowItem',{ state: a.codeSubject});
    }
    function movToCours(c){
        debugger
        navigate('/ShowCours',{ state: c[0].codeSubject})
    }
    function movToTime(t){
        debugger
        navigate('/ShowTime',{ state: t[0].codeCours})
    }
    function setshow() {
        if (ishos == "מקצוע") 
        {
            myS.map(a=>
                { 
                    UpDateSubject(a) 
                }
               )     
        }          
        if (ishos == "קורסים")
            myC.map(c=> movToCours(c))          
        if (ishos == "זמנים")
            myT.map(t=>movToTime(t))                 
        if (ishos == "פרטים אישים")
        {
            seti(true)
            setmach(false)
        }          
        if (ishos == "התאמות ואבחונים")
        {
            seti(false)
            setmach(true)
        }          
    }
    return (<div style={{direction:"rtl",paddingRight:"23%",paddingTop:"3%"}}>
        {props && <p>שלום ל{props.inscribedName}</p>}

        <InputLabel id="demo-simple-select-label">צפה ב</InputLabel>
        <Select
            labelId="demo-simple-select-label"
            id="demo-simple-select"
            value={ishos}
            label="sortStudent"
            style={{ width: "18%" }}
            onChange={(e) =>{debugger
             setshos(e.target.value)}}>
            {
                ihear && ihear.length > 0
                && ihear?.map(p => <MenuItem value={p}>{p}</MenuItem>)
            }
        </Select>
        <Button
            onClick={() => {
                setshow()
              debugger}}
        >החל צפיה</Button>
        {i &&<Inscribed props={myI}></Inscribed>}
        {mach&&<UpFile></UpFile>}


      
    </div>)
}