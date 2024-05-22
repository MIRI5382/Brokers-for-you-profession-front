import { Delete } from "@mui/icons-material"
import { Button } from "@mui/material"
import { deletAllInscribed } from "../../redux/API/inscribed"
import { useSelector } from "react-redux"

export const Inscribed = ({props}) => {
    debugger
    const isgive = useSelector(s => s.subjects.isGiveSubject)

    return (<>
    <div style={{paddingTop:"220px"}}>
        <table>
            <tr>
                <th>ת.ז</th>
                <th>שם</th>
                <th>מין</th>
                <th>גיל</th>
                <th>קוד מקצוע</th>
                <th>טלפון</th>
            </tr>
            {props?.map(i=><tr>
                <td>{i.tzInscribed}</td>
                <td>{i.inscribedName}</td>
                <td>{i.sortInscribed}</td>
                <td>{i.age}</td>
                <td>{i.inscribedSubjectCode}</td>
                <td>{i.phoneInscribed}</td>
            </tr>)}
        </table>
        {isgive&& <Button
        onClick={()=>deletAllInscribed(props)}
        >אתחל</Button>}
        {/* <Delete
        value="אתחל"
        >אתחל</Delete> */}
        </div>
    </>)
}