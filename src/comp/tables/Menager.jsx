import { useSelector } from "react-redux"
import { ByotyfulAlert } from "../ByotifulAlert"

export const Menager = ({props}) => {
    debugger
    const isgive = useSelector(s => s.subjects.isGiveSubject)
    return (<div>
        {props.length!=0?
        <table>
           <tr> 
                <th>שם</th>
                <th>טלפון</th>
                <th>קוד מקצוע</th>
                {isgive&&<th>ת.ז</th>}
           </tr>
           {props?.map(m=>
           <tr>
                <td>{m.nameOfGivenCourses}</td>
                <td>{m.phoneOfGivenCourses}</td>
                <td>{m.codeSubject}</td> 
                {isgive&&<td>{m.tzGivenCourses}</td>}
            </tr>)}
        </table>
        :<ByotyfulAlert message={"😪אין פירטי אחראי"}></ByotyfulAlert>} 
        
    </div>)
}