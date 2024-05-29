import { Person } from "@mui/icons-material";
import { ToggleButton, TextField } from "@mui/material"
import { useState } from "react";
import { PustMenager } from "../../redux/API/givenSubject";
import { NewCourse } from "./NewCourse";
import { useLocation, useNavigate } from "react-router-dom";
//import { useForm } from "react-hook-form";
export const NewMenager=()=>{
    debugger
    const location = useLocation();
    const data = location.state;

    const [UpDateMenager,setUpDateMenager]=useState(false);
    const [myerror,setMyerror]=useState({errorTz:" ",errorPun:" "});
    const [fmcourse, setfmcourc] = useState(false)
    const [finishP,setFinishP]=useState(false);
    const [finishT,setFinishT]=useState(false);
    const [result,setresult]=useState();
    const errors={};
    const nevaget=useNavigate();
    const valiTz = (values) => {   
        if (!values.value) {
            errors.tz = 'Required';       
        } else if (!/^[0-9]\w{8}$/i.test(values.value)) 
            errors.tz = 'Tz isnt ok,fix';      
        else{
            errors.tz = '';
            setMenager({...menager,tzGivenCourses:values.value})
        }
        setMyerror({ ...myerror, errorTz: errors.tz })        
    };
    const valiPun = (values) => {   
        if (!values.value) 
            errors.pun = 'Required';
        else if (!/^[0-9]\w{8,9}$/i.test(values.value)) 
            errors.pun = 'Pun isnt ok,fix';
        else{
            errors.pun = '';
            setMenager({...menager,phoneOfGivenCourses:values.value})
        }
        setMyerror({ ...myerror, errorPun: errors.pun })        
    };
const [menager,setMenager]=useState({
    "tzGivenCourses": "string",
    "nameOfGivenCourses": "string",
    "phoneOfGivenCourses": "string",
    "codeSubject": 3
  })
 async function pust(){
    console.log(menager)
    debugger
    if(myerror.errorPun==''&&
       myerror.errorTz=='')
      setresult(await PustMenager(menager))  
    if(result)    
       nevaget('/NewCourse')
       
  }
    return(<div>
     
       {!fmcourse&& <form> 
          <h id="h1">טופס מנהל למקצוע {data}<Person></Person></h>
          <label style={{color:"red"}}>{myerror.errorTz}</label>
          <br></br>
          {/* {UpDateCours&&<label>{data.Menager.tz}</label>} */}
          <TextField          
            type="text"
            label="קוד מקצוע"
            onChange={(e) => setMenager({...menager,codeSubject:e.target.value})}
          ></TextField>       
          <TextField          
            type="text"
            label="ת.ז"
            onChange={(e) => valiTz(e.target)}
            error={myerror.errorTz}
          ></TextField>                    
           <br></br>
           <br></br>
           <TextField
            type="text"
            label="שם"            
            onChange={(e)=>{
                debugger 
                setMenager({...menager,nameOfGivenCourses:e.target.value})
            }}
          >{/* {UpDateCours&&data.Menager.name} */}</TextField>                      
           <br></br>
           <br></br>
           <label style={{color:"red"}}>{myerror.errorPun}</label>
           <TextField
            type="text"
            label="טלפון"
            onChange={(e)=>valiPun(e.target)}
            error={myerror.errorPun}
          >{/* {UpDateCours&&data.Menager.pun} */}</TextField> 
          <br></br><br></br>   

           
            <ToggleButton
            style={{ color: "blue" }}
            onClick={() => {
                pust()
              setfmcourc(true)
            }
            }>הוסף קורס</ToggleButton>
            {<ToggleButton
             style={{color:"blue"}}
             type="submit"    
             onClick={pust}                                
             >סיים</ToggleButton>} 
             </form>}
        {fmcourse && <NewCourse />}

        </div>)
    }