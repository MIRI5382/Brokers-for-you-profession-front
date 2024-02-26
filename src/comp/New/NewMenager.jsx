import { ToggleButton, TextField } from "@mui/material"
import { useForm } from "react-hook-form";
export const NewMenager=()=>{
 // hook form
 const {
    formState: { errors },
  } = useForm({
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      password: "",
    },
  });
    return(<>
     {<form>      
          <TextField
            type="text"
            label="ת.ז"
            error={errors.email ? true : false}
            helperText={errors.email && "Enter a valid tz address"}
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