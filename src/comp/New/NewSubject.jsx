import { useState } from "react"
import { NewCourse } from "./NewCourse"
import { Person} from "@mui/icons-material"

export const NewSubject=()=>{

const[fmcourse,setfmcourc]=useState(false)
    return(<>
    <div id="newSubject">
      <Person></Person>      
      <form id="newSubject">
       <input type="text"/>
       <label>שם מקצוע</label>
       
       <br></br>
       <br></br>
       <input type="text"/>
       <label>מין הנרשמים</label>
       
       <br></br>
       <br></br>
       <input type="text"/>
       <label>מחיר</label>
       
       <br></br>
       <br></br>
       <input type="text"/>
       <label>מקום פעילות</label>
       
       <br></br>
       <br></br>
       <input type="text"/>
       <label>עיר</label>
      
       <br></br>
       <br></br>
       <input type="text"/>
       <label> קובץ מבחן</label>
       
       <br></br>
       <br></br>
       <input type="text"/>
       <label> אורך שנות הלימוד</label>
       
       <br></br>
       <br></br>
       <input type="text"/>
       <label>שם איש קשר</label>
       
       <br></br>
       <br></br>
       <input type="text"/>
       <label>טלפון איש קשר</label>
       
       <br></br>
       <br></br>
       <input type="text"/>
       <label>מספר משתתפים מקסימלי</label>
       <br></br>
       <br></br>
       <button type="submit" onChange={()=>setfmcourc(true)}>סיים</button>
      </form>
      {fmcourse&&<NewCourse/>}
      </div>
  </>)
}   

  

