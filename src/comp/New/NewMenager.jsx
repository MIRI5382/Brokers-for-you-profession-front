import { ToggleButton, TextField } from "@mui/material"

export const NewMenager=()=>{

    return(<>
     {<form>      
          <TextField
            type="text"
            label="ת.ז"
          ></TextField>                    
           <br></br>
           <br></br>
           <TextField
            type="text"
            label="שם"
          ></TextField>                      
           <br></br>
           <br></br>
           <TextField
            type="text"
            label="טלפון"
          ></TextField>   
           <ToggleButton
           style={{color:"blue"}}
                type="submit"
               
         >סיים</ToggleButton>
         {/* onClick={()=>setFmenager(true)} */}
            </form>}
        </>)
    }