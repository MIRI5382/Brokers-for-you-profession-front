import { useState } from "react"
import { NewTime } from "./NewTime"
export const NewCourse=()=>{
   
    
  const[time,setTime]=useState(false)
    return(<>
    <div id="newCours">
     {<form>    
      
      
          <input type="text"/>
           <label> שם קורס</label>
           
           <br></br>
           <br></br>
           <input type="text"/>
           <label>תאריך התחלה קרוב</label>
           
           <br></br>
           <br></br>
           <input type="text"/>
           <label>תאריך סיום קרוב</label>
  
           <br></br>
           <br></br>
           <select id="min" name="min">  
             <option >בסיסיית</option>
             <option >בינונית</option>
             <option >גבוה</option> 
           </select>        
           <label>רמה</label>
  
           <br></br>
           <br></br>
           <select id="min" name="min">  
             <option >פרונטלי</option>
             <option >דגטלי</option> 
           </select>        
           <label>סוג הפעלת הקורס</label>
    
         <button type="submit" onChange={()=>setTime(true)}>סיים</button>
            </form>}
            {time&&<NewTime/>}
            </div>
        </>)
    }
   