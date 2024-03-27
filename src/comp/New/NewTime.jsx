import { useState } from "react"
import { NewMenager } from "./NewMenager"
import{ DateRange}from"@mui/icons-material"
import { ToggleButton, TextField, Select,MenuItem,InputLabel} from "@mui/material"



export const NewTime=()=>{
    const [UpDateTime,setUpDateTime]=useState(false);
    const [myerror,setMyError]=useState({errorHour:"",errorDay:""});
    const [finishH,setFinishH]=useState(false);
    const [finishD,setFinishD]=useState(false);
    const errors={};
    const valiD = (values) => {
        if(!values.value)
        {
          errors.day = 'Required';
           setFinishD(false)
        }    
        else
        {
          setMyError({ ...myerror, errorDay: errors.day })
          setFinishD(true)
        }       
      }
      const valiH = (values) => {
        if(!values.value)
        {
          errors.hour = 'Required';
           setFinishH(false)
        }    
        else
        {
          setMyError({ ...myerror, errorHour: errors.hour })
          setFinishH(true)
        }       
      }
    let selectedD=["מצ''שק","שישי","חמישי","רביעי","שלישי","שני","ראשון"]
    const[fmenager,setFmenager]=useState(false)
    const[select,setselect]=useState(false)
    const handleChange=(e)=>{
        setselect(e.target.value)
    }
    
      return(<div> 
       
       {!fmenager&&<h1>טופס זמנים</h1>}
       {!fmenager&&<DateRange style={{width:"10%",height:"15%"}}></DateRange>}   
       {!fmenager&&<form>    
        {/* {UpDateCours&&<label>{data.courc.tins.hour}</label>} */} 
       
        <label style={{color:"red"}}>{myerror.errorHour}</label> <TextField
            type="number"
            label="שעה"
            onChange={(e) => valiH(e.target)}
            error={myerror.errorHour}
        >{/* {UpDateCours&&data.courc.tims.hour} */}</TextField>               
             <br></br>
             <br></br>
             <label style={{color:"red"}}>{myerror.errorDay}</label>
           <InputLabel id="demo-simple-select-label">יום</InputLabel>
           <Select
               labelId="demo-simple-select-label"
               id="demo-simple-select"
               value={select}
               label="יום"
               style={{width:"30%"}} 
            //    onChange={(e) => valiD(e.target)}
               error={myerror.errorDay}
               onChange={handleChange}>
               {
                   selectedD && selectedD.length > 0
                   && selectedD.map(p =><MenuItem value={p}>{p}</MenuItem>)                  
               } 
               {/* {UpDateCours&&data.courc.tins.day} */}
           </Select> 
           <br></br>
           <br></br>
           <ToggleButton
           style={{color:"blue"}}
                type="submit"
                onChange={() => {
                    setFmenager(true)
         }}>Login</ToggleButton>
                      
              </form>}
              {fmenager&&<NewMenager/>}
           
          </div>)
      }