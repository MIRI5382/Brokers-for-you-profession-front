import { ToggleButton, TextField } from "@mui/material"
import { useState } from "react";
//import { useForm } from "react-hook-form";
export const NewMenager=()=>{
    const [UpDateMenager,setUpDateMenager]=useState(false);
    const [myerror,setMyerror]=useState({errorTz:"",errorPun:""});
    const [finishP,setFinishP]=useState(false);
    const [finishT,setFinishT]=useState(false);
    const errors={};
    const valiTz = (values) => {   
        if (!values.value) {
            errors.tz = 'Required';
            setFinishT(false);
        } else if (!/^[0-9]\w{8}$/i.test(values.value)) {
            errors.tz = 'Tz isnt ok,fix';
            setFinishT(false);
        }
        setMyerror({ ...myerror, errorTz: errors.tz })
        setFinishT(true);
    };
    const valiPun = (values) => {   
        if (!values.value) {
            errors.pun = 'Required';
            setFinishP(false);
        } else if (!/^[0-9]\w{8,9}$/i.test(values.value)) {
            errors.pun = 'Pun isnt ok,fix';
            setFinishP(false);
        }
        setMyerror({ ...myerror, errorPun: errors.pun })
        setFinishP(true);
    };
 // hook form
//  const {
//     formState: { errors },
//   } = useForm({
//     defaultValues: {
//       firstName: "",
//       lastName: "",
//       email: "",
//       password: "",
//     },
//   });
    return(<div>
     <h1>טופס מנהל</h1>
       { <form> 
          <label style={{color:"red"}}>{myerror.errorTz}</label>
          <br></br>
          {/* {UpDateCours&&<label>{data.Menager.tz}</label>} */}
          <TextField          
            type="text"
            label="ת.ז"
            onChange={(e) => valiTz(e.target)}
            error={myerror.errorTz}
            //error={errors.email ? true : false}
            //helperText={errors.email && "Enter a valid tz address"}
          ></TextField>                    
           <br></br>
           <br></br>
           <TextField
            type="text"
            label="שם"
          >{/* {UpDateCours&&data.Menager.name} */}</TextField>                      
           <br></br>
           <br></br>
           <label style={{color:"red"}}>{myerror.errorPun}</label>
           <br></br><br></br>
           <TextField
            type="text"
            label="טלפון"
            onChange={(e)=>valiPun(e.target)}
            error={myerror.errorPun}
          >{/* {UpDateCours&&data.Menager.pun} */}</TextField> 
          <br></br><br></br>   
         
         {/* onClick={()=>setFmenager(true)} */}
            </form>}
            {finishP&&finishT&&<ToggleButton
             style={{color:"blue"}}
             type="submit"                                    
             >סיים</ToggleButton>}
        </div>)
    }