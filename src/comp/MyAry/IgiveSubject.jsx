import { Button, InputLabel, MenuItem, Select } from "@mui/material"
import { useEffect, useState } from "react"
import { TablShowItem } from "../tables/TablShowItem"
import { useDispatch, useSelector } from "react-redux";
import { Courss } from "../tables/Courss";
import { Times } from "../tables/Times";
import { Inscribed } from "../tables/Inscribed";
import { Menager } from "../tables/Menager";
import { ShowTest } from "../Tast/ShowTest";
import { setIsGiveSubject } from "../../redux/slices/subjectsSlice";

export const IgiveSubject=({props})=>{
    const [ishos, setshosg] = useState()
    const [s,setS]=useState(null);
    const [cours, setcours] = useState()
    const [time, settim] = useState()
    const [i, seti] = useState()
    const [inscribed, setinscribed] = useState(false)
    const subjects = useSelector(store => store.subjects.subjects);
    const dispatch = useDispatch();

    useEffect(() => {
        dispatch(setIsGiveSubject(true));
    }, []);
    
    console.log("subjects "+subjects)
    const myS = []
    const myC = []
    const myT = []
    const myI = []
    const myIn = []

    myI.push(props);
    fullmyS()
    function fullmyS() { 
    for (let i = 0; i < subjects.length; i++) {  
      subjects[i]?.sGivenCourse?.map(s=>s.tzGivenCourses == props.tzGivenCourses
        &&myS.push(subjects[i])
        &&myC.push(subjects[i].sCourses) 
        &&myIn.push(subjects[i].sInscribed) 
        &&myT.push(subjects[i].sCourses.map(c=>c.length!=0&&c.times))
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
    const ihear = ["מקצוע", "קורסים", "זמנים", "פרטים אישים","נרשמים"]
    function setshow() {
        debugger
        if (ishos == "מקצוע")
        {
            setS(true);
            setcours(false);
            settim(false);
            seti(false);
            setinscribed(false);
        }           
        if (ishos == "קורסים")
        {
            setcours(true);
            setS(false);
            settim(false);
            seti(false);
            setinscribed(false);
        }          
        if (ishos == "זמנים")
        {
            settim(true);
            setS(false);
            setcours(false);
            seti(false);
            setinscribed(false);
        }      
        if (ishos == "פרטים אישים")
        {
            seti(true);
            setS(false);
            setcours(false);
            settim(false);
            setinscribed(false);
        }      
        if (ishos == "נרשמים")
        {
            setinscribed(true);
            setS(false);
            setcours(false);
            settim(false);
            seti(false);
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


{s&&myS.map(a=><TablShowItem props={a}></TablShowItem>)}
{cours&& myC?.map(c=><Courss props={c}></Courss>)}
{time && myT?.map(m=>m.map(z=><Times t={z}></Times>))}
{i &&<Menager props={myI}></Menager>}
{inscribed &&myIn?.map(i=><Inscribed props={i}></Inscribed>)}
{/* {test && myTest?.map(t=><ShowTest props={t}></ShowTest>)} */}
    
   
    </>)
}