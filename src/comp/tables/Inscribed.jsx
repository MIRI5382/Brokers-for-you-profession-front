import { Delete } from "@mui/icons-material"
import { Button } from "@mui/material"
import { deletAllInscribed } from "../../redux/API/inscribed"
import { useSelector } from "react-redux"
import { useLocation } from "react-router-dom"
import { ByotyfulAlert } from "../ByotifulAlert"

export const Inscribed = () => {
    debugger
    const location = useLocation();
    const props = location.state;

const isgive = useSelector(s => s.subjects.isGiveSubject)
    const subjects = useSelector(store => store.subjects.subjects);
    let insc = null
    for (var i2 = 0; i2 < subjects?.length; i2++) {
        if (subjects[i2].codeSubject == props) 
            insc = subjects[i2].sInscribed;    
    }
    debugger
    return (<>
        <div style={{ paddingTop: "220px" }}>
          {insc?.length>0?  <table>
                <tr>
                    <th>ת.ז</th>
                    <th>שם</th>
                    <th>מין</th>
                    <th>גיל</th>
                    <th>קוד מקצוע</th>
                    <th>טלפון</th>
                </tr>
                {insc?.map(i => <tr>
                    <td>{i.tzInscribed}</td>
                    <td>{i.inscribedName}</td>
                    <td>{i.sortInscribed}</td>
                    <td>{i.age}</td>
                    <td>{i.inscribedSubjectCode}</td>
                    <td>{i.phoneInscribed}</td>
                      
                </tr>)} 
               {isgive &&<tr> <Button
                onClick={() => deletAllInscribed(insc)}
            >אתחל</Button></tr>}
            </table>
         
           
          : <ByotyfulAlert message={"אין פירטי נרשמים😪"}></ByotyfulAlert>}
            {/* <Delete
        value="אתחל"
        >אתחל</Delete> */}
        </div>
    </>)
}