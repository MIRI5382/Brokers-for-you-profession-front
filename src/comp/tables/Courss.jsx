import { Box, Button, Input, ToggleButton } from "@mui/material"
import { Times } from "./Times"
import { useState } from "react"
import { BeforDelete, ByotyfulAlert } from "../ByotifulAlert"
import { Add, Delete, Height, Remove, UpdateDisabled, UpdateDisabledRounded, UpdateDisabledSharp, UpdateOutlined, UpdateRounded, UpdateSharp, UpdateTwoTone } from "@mui/icons-material"
import { NewTime } from "../New/NewTime"
import { useSelector } from "react-redux"
import { deletAllCors, deletCors } from "../../redux/API/courss"
import { useNavigate } from "react-router-dom"

export const Courss = ({ props }) => {


    debugger
    const oneC = [];
    const [cod, setcod] = useState(null);
    const isgive = useSelector(s => s.subjects.isGiveSubject)
    const corcs = ({ props })
    const [tims, setShowTimes] = useState(false);
    const [addtims, setAddTimes] = useState(false);
    const navigat=useNavigate()
    debugger
    return (<div >
        {corcs && <table>
            <tr>
            {isgive &&<th></th>}
                <th>קוד קורס</th>
                <th>קוד מקצוע</th>
                <th>שם קורס</th>
                <th>תאריך התחלה</th>
                <th>תאריך סיום</th>
                <th>רמה</th>
                <th>סוג העברת הקורס</th>
                <th>זמנים</th>
                <th></th>
            </tr>
            {corcs.props?.map(c =>
                <tr>
                    {isgive && <td><Delete
                      onClick={()=>deletCors(c)}
                    ></Delete>
                    <UpdateOutlined
                      onClick={()=>{
                        debugger
                        navigat("/NewCourse",{state:c})}
                    }
                     
                    ></UpdateOutlined>
                    </td>}
                    <td>{c.codeCourse}</td>
                    <td>{c.codeSubject}</td>
                    <td>{c.nameOfCourse}</td>
                    <td>{c.dateOfCourseStart}</td>
                    <td>{c.dateOfCourseEnd}</td>
                    <td>{c.numQuality}</td>
                    <td>{c.sortCourse}</td>

                    <td><ToggleButton
                        onClick={() => {
                            debugger
                            setShowTimes(true)
                            setcod(c.codeCourse)
                        }}
                    >
                        לחץ להצגה
                    </ToggleButton>
                    </td>{isgive && <td><ToggleButton
                        onClick={() => setAddTimes(true)}
                    >
                        <Add></Add>זמנים
                    </ToggleButton>
                    </td>}
                </tr>)}
        </table>
        }
        {isgive && <Button
        sx={{
             backgroundColor:"yellowgreen",
             width:"40%"
        }}
        value="אתחל"
        

        onClick={()=>deletAllCors(corcs.props)}
        >אתחל<BeforDelete></BeforDelete></Button>}

        {tims && (props?.map(p =>
            p.codeCourse == cod && (
                p.times.length > 0 &&
                    oneC && oneC.length == 0 && oneC?.push(p.times)
                    ? oneC?.map(s => <Times t={s}></Times>)
                    : <ByotyfulAlert message="אין לוח זמנים לקורס המבוקש אנא כנס שוב לבדוק האם התעדכן😪"></ByotyfulAlert>)
        ))}
        {/* {tims && (corcs.times && corcs.times.length > 0
            ? <Times props={corcs.times}></Times>
            : <ByotyfulAlert message="אין לוח זמנים לקורס המבוקש אנא כנס שוב לבדוק האם התעדכן😪"></ByotyfulAlert> )} */}
        {addtims && <NewTime props={corcs.props.codeCourse}></NewTime>}

    </div>)
}