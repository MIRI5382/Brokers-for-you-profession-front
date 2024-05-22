import { Button } from "@mui/material";
import { BeforDelete, ByotyfulAlert } from "../ByotifulAlert";
import { Delete } from "@mui/icons-material";
import { useState } from "react";
import { deletAllTimes, deletTime } from "../../redux/API/time";
import { useSelector } from "react-redux";

export const Times = ({ t }) => {
    debugger
    const isgive = useSelector(s => s.subjects.isGiveSubject)
   
  function deleteTime(z)
  {
    deletTime(z)
  }
    return (<>

    {t.length!=0        
        &&<table id="customers">
            <tr>
                <th></th>
                <th>יום</th>
                <th>שעה</th>
                <th>קוד זמנים</th>
                <th>שם קורס</th>    
            </tr>
            {t?.map(z=><tr>
                <td><Delete onClick={()=>deleteTime(z)}></Delete></td>
                <td>{z.daysOfCourse}</td>
                <td>{z.hourOfCourse}</td>
                <td>{z.codeTime}</td>
                <td>{z.codeCourse}</td>  
            </tr>)}
        </table>
        }

{isgive&&<Button
        sx={{
             backgroundColor:"yellowgreen",
             width:"40%"
        }}
        value="אתחל"
        onClick={()=>deletAllTimes(t)}
        >אתחל</Button>}
        {/* <BeforDelete></BeforDelete> */}
    </>)
}