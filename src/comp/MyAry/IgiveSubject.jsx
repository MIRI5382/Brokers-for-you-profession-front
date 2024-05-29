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
import { useLocation, useNavigate } from "react-router-dom";
import { ByotyfulAlert } from "../ByotifulAlert";

export const IgiveSubject=()=>{
    const location = useLocation();
    const props = location.state;
    const [ishos, setshosg] = useState()
    const [s,setS]=useState(null);
    const [cours, setcours] = useState(true)
    const [time, settim] = useState()
    const [i, seti] = useState()
    const [inscribed, setinscribed] = useState(false)
    const subjects = useSelector(store => store.subjects.subjects);
    const dispatch = useDispatch();
    const navigat =useNavigate();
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
    for (let i = 0; i < subjects?.length; i++) {  
      subjects[i]?.sGivenCourse?.map(s=>s.tzGivenCourses == props.tzGivenCourses
        &&myS.push(subjects[i])
        &&myC.push(subjects[i].sCourses) 
        &&myIn.push(subjects[i].sInscribed) 
        &&myT.push(subjects[i].sCourses.map(c=>c.length!=0&&c.times))
        )
      }
 }
   
    
    const ihear = ["מקצוע", "קורסים", "פרטים אישים","נרשמים"]
    function movToCours(c){
        debugger
        navigat('/ShowCours',{ state: c[0].codeSubject})
    }
   
    function UpDateSubject(a){
        debugger
       navigat('/TablShowItem',{ state: a.codeSubject});
    }
    // function movToTime(z){
    //     debugger
    //     if(z?.length!=0)
    //         navigat('/ShowTime',{ state: z[0].codeCourse});
    // }
    function movToInscribed(z){
        debugger
        // if(z.length!=0)
            navigat('/ShowInscribed',{ state: z});
    }
    function setshow() {
        debugger
        if (ishos == "מקצוע")
          myS.map(a=>
            { 
                UpDateSubject(a) 
            }
           )      
        else if (ishos == "קורסים")
        {
            if(myC[0].length!=0)
               myC?.map(c=> movToCours(c)) 
            else setcours(false)
        }          
        // else if (ishos == "זמנים")
        // {
        //      myT?.map(m=>m.map(z=>movToTime(z)))
        // }      
        else if (ishos == "פרטים אישים")
        {
            seti(true);
            setS(false);
            setcours(false);
            settim(false);
            setinscribed(false);
        }      
        else if (ishos == "נרשמים")
        {
            myIn?.map(i=>movToInscribed(i[0].inscribedSubjectCode))
        }
            
    }
    


   return(<div style={{direction:"rtl",paddingRight:"23%",paddingTop:"3%"}}>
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
            onClick={()=>
                setshow()}
        >החל צפיה</Button>
{!cours && <ByotyfulAlert message={"אין קורסים 😪"}></ByotyfulAlert>}
{i &&<Menager props={myI}></Menager>}

{/* {test && myTest?.map(t=><ShowTest props={t}></ShowTest>)} */}
    
   
    </div>)
}