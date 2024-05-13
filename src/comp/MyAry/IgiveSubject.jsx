import { Button, InputLabel, MenuItem, Select } from "@mui/material"
import { useState } from "react"
import { TablShowItem } from "../tables/TablShowItem"
import { useSelector } from "react-redux";
import { Courss } from "../tables/Courss";
import { Times } from "../tables/Times";
import { Inscribed } from "../tables/Inscribed";
import { Menager } from "../tables/Menager";
import { ShowTest } from "../Tast/ShowTest";

export const IgiveSubject=({props})=>{
    const [ishos, setshosg] = useState()
    const [s,setS]=useState(null);
    const [cours, setcours] = useState()
    const [time, settim] = useState()
    const [i, seti] = useState()
    const [test, setT] = useState()
    const [inscribed, setinscribed] = useState(false)
    const subjects = useSelector(store => store.subjects.subjects);
    // chenchIsMenger(true);
    console.log("subjects "+subjects)
    const myS = []
    const myC = []
    const myT = []
    const myI = []
    const myIn = []
    const myTest = []

    myI.push(props);
    fullmyS()
    function fullmyS() { 
    // let noccy=[]
    // subjects?.map(s => {s.sInscribed?.map(p =>
    //             noccy?.push(p))})

    for (let i = 0; i < subjects.length; i++) {  
      subjects[i]?.sGivenCourse?.map(s=>s.tzGivenCourses == props.tzGivenCourses
        &&myS.push(subjects[i])
        &&myC.push(subjects[i].sCourses) 
        &&myIn.push(subjects[i].sInscribed) 
        &&myT.push(subjects[i].sCourses.map(c=>c.length!=0&&c.times))
        &&myTest.push(subjects[i].sbTast)
        )
      }
 }
   
    // const ihear =[
    //     { num:1,
    //     name:"מקצוע"},
    //     { num:2,
    //      name:"קורסים"},
    //     { num:3,
    //       name:"זמנים"},
    //     { num:4,
    //      name:"פרטים אישים"},
    //     { num:5,
    //      name:"נרשמים"}
    // ]
    const ihear = ["מבחן","מקצוע", "קורסים", "זמנים", "פרטים אישים","נרשמים"]
    function setshow() {
        debugger
        if (ishos == "מקצוע")
        {
            setT(false)
            setS(true);
            setcours(false);
            settim(false);
            seti(false);
            setinscribed(false);
        }           
        if (ishos == "קורסים")
        {
            setT(false)
            setcours(true);
            setS(false);
            settim(false);
            seti(false);
            setinscribed(false);
        }          
        if (ishos == "זמנים")
        {
            setT(false)
            settim(true);
            setS(false);
            setcours(false);
            seti(false);
            setinscribed(false);
        }      
        if (ishos == "פרטים אישים")
        {
            setT(false)
            seti(true);
            setS(false);
            setcours(false);
            settim(false);
            setinscribed(false);
        }      
        if (ishos == "נרשמים")
        {
            setT(false)
            setinscribed(true);
            setS(false);
            setcours(false);
            settim(false);
            seti(false);
        }
        if (ishos == "מבחן")
        {
            setT(true)
            setS(false);
            setcours(false);
            settim(false);
            seti(false);
            setinscribed(false);
        }           
            
    }
   return(<>
        {props&&<p>שלום ל {props.nameOfGivenCourses}</p>}

        {!ishos&&<InputLabel id="demo-simple-select-label">צפה ב </InputLabel>}
        <Select
            labelId="demo-simple-select-label"
            id="demo-simple-select"
            value={ishos}
            label="givSub"
            style={{ width: "18%" }}
            onChange={(e) =>{debugger
                setshosg(e.target.value)}}>
            {
                ihear && ihear.length > 0
                && ihear?.map(p => <MenuItem value={p}>{p}</MenuItem>)
            }
        </Select>
        <Button
            onClick={()=>setshow()}
        >החל צפיה</Button>


{s&&<p>s=true</p>&&myS.map(a=><TablShowItem props={a}></TablShowItem>)}
{cours&& myC?.map(c=><Courss props={c}></Courss>)}
{time && myT?.map(m=>m.map(z=><Times t={z}></Times>))}
{i &&<Menager props={myI}></Menager>}
{inscribed &&myIn?.map(i=><Inscribed props={i}></Inscribed>)}
{test && myTest?.map(t=><ShowTest props={t}></ShowTest>)}
    
   
    </>)
}