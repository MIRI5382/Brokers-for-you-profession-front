import { useState } from "react"
import { NewMenager } from "./NewMenager"
import{AccessTime}from"@mui/icons-material"
export const NewTime=()=>{
    const[fmenager,setFmenager]=useState(false)
      return(<>
       {<form> 
        <AccessTime></AccessTime>     
            <input type="text"/>
             <label>שעה</label>
             
             <br></br>
             <br></br>
             <input type="text"/>
             <label>  יום</label>
      
           <button type="submit" onChange={()=>setFmenager(true)}>סיים</button>
              </form>}
              {fmenager&&<NewMenager/>}
          </>)
      }