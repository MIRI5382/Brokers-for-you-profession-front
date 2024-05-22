import { Button, InputLabel, MenuItem, Select } from "@mui/material"
import { useEffect, useState } from "react"
import { TablShowItem } from "../tables/TablShowItem"
import { useDispatch, useSelector } from "react-redux"
import { Courss } from "../tables/Courss"
import { Times } from "../tables/Times"
import { Inscribed } from "../tables/Inscribed"
import { setIsGiveSubject } from "../../redux/slices/subjectsSlice"
import { UpFile } from "./UpFile"
import { useNavigate } from "react-router-dom"

export const Ilearn = ({ props }) => {
    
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
    let noccy=[]
        debugger
        subjects?.map(s => {s.sInscribed?.map(p =>
                noccy?.push(p))})

    for (let i = 0; i < subjects.length; i++) {  
      subjects[i]?.sInscribed?.map(s=>s.tzInscribed == props.tzInscribed
        &&myS.push(subjects[i])
        &&myC.push(subjects[i].sCourses)           
        &&myT.push(subjects[i].sCourses.map(c=>c.length!=0&&c.times))
        )
      }
 }
    const [ishos, setshos] = useState()
    const [sub, setsub] = useState(false)
    const [cuors, setcours] = useState(false)
    const [tim, settim] = useState(false)
    const [i, seti] = useState(false)
    const [mach, setmach] = useState(false)

    const ihear = ["מקצוע", "קורסים", "זמנים", "פרטים אישים", "התאמות ואבחונים"]
    function UpDateSubject(a){
        debugger
        navigate('/TablShowItem',{ state: a});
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
        {
            setsub(false)
            setcours(true)
            settim(false)
            seti(false)
            setmach(false)
        }          
        if (ishos == "זמנים")
        {
            setsub(false)
            setcours(false)
            settim(true)
            seti(false)
            setmach(false)
        }          
        if (ishos == "פרטים אישים")
        {
            setsub(false)
            setcours(false)
            settim(false)
            seti(true)
            setmach(false)
        }          
        if (ishos == "התאמות ואבחונים")
        {
            setsub(false)
            setcours(false)
            settim(false)
            seti(false)
            setmach(true)
        }          
    }
    return (<>
        {props && <p>שלום ל{props.inscribedName}</p>}

        <InputLabel id="demo-simple-select-label">צפה ב </InputLabel>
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
        {cuors && myC.map(c=><Courss props={c}></Courss>)}
        {tim && myT.map(m=>m.map(z=><Times t={z}></Times>))}
        {i &&<Inscribed props={myI}></Inscribed>}
        {mach&&<UpFile></UpFile>}


      
    </>)
}