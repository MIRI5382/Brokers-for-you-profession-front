import { ByotyfulAlert } from "../ByotifulAlert";

export const Times = ({ t }) => {
    debugger
   
  
    return (<>

    {t.length!=0        
        &&<table id="customers">
            <tr>
                <th>יום</th>
                <th>שעה</th>
                <th>קוד זמנים</th>
                <th>שם קורס</th>    
            </tr>
            {t?.map(z=><tr>
                <td>{z.daysOfCourse}</td>
                <td>{z.hourOfCourse}</td>
                <td>{z.codeTime}</td>
                <td>{z.codeCourse}</td>  
            </tr>)}
        </table>
        }


    </>)
}