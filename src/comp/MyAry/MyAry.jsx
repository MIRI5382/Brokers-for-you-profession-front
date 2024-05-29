import { Button, InputLabel, MenuItem, Select, TextField, ToggleButton } from "@mui/material"
import { useEffect, useState } from "react";
import { getAllSubject } from "../../redux/API/subjects";
import { useDispatch, useSelector } from "react-redux";
import { IgiveSubject } from "./IgiveSubject";
import { Ilearn } from "./Ilearn";
import { useNavigate } from "react-router-dom";
import { WhoYouG, WhoYouL, whoYouG, whoYouL } from "./WhoI";

export const MyAry = () => {
    const allMenager = useSelector(store => store.subjects.allMenager);
    const allInscribed = useSelector(store => store.subjects.allInscribed);
    const [isGiveSubject,srtisGiveSubject]=useState(useSelector(store => store.isGiveSubject));
    const navigator=useNavigate();
    const sort=["מנהל מקצוע","לומד"]
    const [selectSort, setSelectSort] = useState()
    const [click, setclick] = useState(false)
    const [name, setName] = useState(null)
    const [mytz, settz] = useState()
    const [myerror, setMyError] = useState({ errorTz: " " })
    const errors = {};
    const valiTz = (values) => {
        if (!values.value) {
            errors.tz = 'Required';
        } else if (!/^[0-9]\w{8}$/i.test(values.value)) {
            errors.tz = 'Tz isnt ok,fix';
        }
        else {
            errors.tz = ""
            settz(values.value)
        }setMyError({ ...myerror, errorTz: errors.tz })
    };
    // function whoYou(tz){
    //     setclick(true)
    //     if(selectSort=="לומד")
    //        setName(laern())
    //     else if(selectSort=="מנהל מקצוע")
    //       setName(<WhoYouG props={tz}></WhoYouG>)

    // }

    function whoYou(tz){
        setclick(true)
        debugger
         if(selectSort=="לומד"){
           for(let i=0;i<allInscribed?.length;i++){
              if(allInscribed[i].tzInscribed==tz){
                 setName(allInscribed[i])
                 srtisGiveSubject(false)
                 break;
                }
           }}       
         else if(selectSort=="מנהל מקצוע"){
            for(let i=0;i<allMenager?.length;i++){
                if(allMenager[i].tzGivenCourses==tz){
                   setName(allMenager[i])
                   srtisGiveSubject(true)
                   break;
                  }
             } 
         }

    }
   
    return (<div style={{paddingLeft:"23%",paddingTop:"13%"}}>
   {!name&& <div>
        <label style={{ color: "red" }}>{myerror.errorTz}</label>
        <TextField
            type="text"
            label="הכנס ת.ז"
            onChange={(e) => valiTz(e.target)}
            error={myerror.errorTz}
        ></TextField>
        <br></br>
        <InputLabel id="demo-simple-select-label">מי משתמש?</InputLabel>
                     <Select
                        sx={{
                            width: "40px",
                            height: "10%"
                        }}
                        labelId="demo-simple-select-label"
                        id="demo-simple-select"
                        value={selectSort}
                        label="sort"
                        style={{ width: "30%" }}
                        onChange={(e) => setSelectSort(e.target.value)}>
                        {sort && sort.length > 0
                         && sort?.map(p => <MenuItem value={p}>{p}</MenuItem>)}
                    </Select>
                    <br></br>
        {myerror.errorTz == "" && <ToggleButton
            onClick={()=>whoYou(mytz)}
        >המשך</ToggleButton>}</div>}
        
        {!name&&click&&<p style={{color:"red"}}>לא נמצאו פרטים אודות ת.ז זו</p>}
        {isGiveSubject&&navigator("/IgiveSubject",{state:name})}
        {!isGiveSubject&&name&&navigator("/Ilearn",{state:name})}
       
    </div>)
}