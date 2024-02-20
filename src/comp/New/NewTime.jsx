import { useState } from "react"
import { NewMenager } from "./NewMenager"
import{ DateRange}from"@mui/icons-material"
import { ToggleButton, TextField, Select,MenuItem,InputLabel} from "@mui/material"



export const NewTime=()=>{
    let selectedD=["מוצאי שבת קודש","שישי","חמישי","רביעי","שלישי","שני","ראשון"]
    const[fmenager,setFmenager]=useState(false)
    const[select,setselect]=useState(false)
    const handleChange=(e)=>{
        setselect(e.target.value)
    }
    
      return(<>
      <DateRange style={{width:"10%",height:"15%"}}></DateRange>    
       {<form>     
        <TextField
            type="number"
            label="שעה"
        ></TextField>               
             <br></br>
             <br></br>
             <InputLabel id="demo-simple-select-label">רמה</InputLabel>
           
           <Select
               labelId="demo-simple-select-label"
               id="demo-simple-select"
               value={select}
               label="יום"
               style={{width:"30%"}} 
               onChange={handleChange}         >
               {
                   selectedD && selectedD.length > 0
                   && selectedD.map(p =><MenuItem value={p}>{p}</MenuItem>)                  
               } 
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
           
          </>)
      }