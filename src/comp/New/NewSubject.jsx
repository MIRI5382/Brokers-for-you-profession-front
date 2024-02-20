import { useState } from "react"
import { NewCourse } from "./NewCourse"
import { AccountCircle, SubjectOutlined} from "@mui/icons-material"
import { TextField, ToggleButton } from "@mui/material"
import { FormControl } from "@mui/material"

export const NewSubject=()=>{

const[fmcourse,setfmcourc]=useState(false)

    return(<>
    <div id="newSubject">
    {/* <AccountCircle style={{width:"10%",height:"15%"}}></AccountCircle> */}
    {!fmcourse&&<SubjectOutlined style={{width:"10%",height:"15%"}}></SubjectOutlined>}
      {!fmcourse&&
           <FormControl fullWidth>           
      <form id="newSubject">
       <TextField
       type="text"
       label="שם מקצוע"  
       ></TextField>
       
       <br></br>
       <br></br>
       <TextField
       type="text"
       label="מין הנרשמים"  
       ></TextField>
       
       <br></br>
       <br></br>
       <TextField
       type="text"
       label="מחיר "  
       ></TextField>
       
       <br></br>
       <br></br>
       <TextField
       type="text"
       label="מקום פעילות"  
       ></TextField>
       
       <br></br>
       <br></br>
       <TextField
       type="text"
       label="עיר "  
       ></TextField>
      
       <br></br>
       <br></br>
       <TextField
       type="text"
       label="קובץ מבחן"  
       ></TextField>
       
       <br></br>
       <br></br>
       <TextField
       type="text"
       label="אורך שנות הלימוד"  
       ></TextField>
       
       <br></br>
       <br></br>
       <TextField
       type="text"
       label="שם איש קשר"  
       ></TextField>
       
       <br></br>
       <br></br>
       <TextField
       type="text"
       label="טלפון איש קשר"  
       ></TextField>
       
       <br></br>
       <br></br>
       <TextField
       type="text"
       label="מספר משתתפים מקסימלי"  
       ></TextField>
      
       <br></br>
       <br></br>
       <ToggleButton
          style={{color:"blue"}}
          type="submit"
          onChange={() => {
            setfmcourc(true);
         }}>Login</ToggleButton>         
      
      </form></FormControl>} 
    {fmcourse&&<NewCourse/>}
      </div>
      
  </>)
}   

  

