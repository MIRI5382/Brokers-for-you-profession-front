import { Button } from "@mui/material";
import { BeforDelete, ByotyfulAlert } from "../ByotifulAlert";
import { Delete } from "@mui/icons-material";
import { useState } from "react";
import { deletAllTimes, deletTime } from "../../redux/API/time";
import { useSelector } from "react-redux";
import { useLocation } from "react-router-dom";

export const Times = ({ t }) => {
    debugger

    const isgive = useSelector(s => s.subjects.isGiveSubject)
    const location = useLocation();
    t = location.state;
    const subjects = useSelector(store => store.subjects.subjects);
    let time = null
    for (var i = 0; i < subjects?.length; i++) {
        for (var j = 0; j < i?.sCourses?.length; j++) {
            if (subjects[i].sCourses[j].codeCourse == t) 
                time = subjects[i].sCourses[j].times;
        }
    }
        function deleteTime(z) {
            deletTime(z)
        }
        return (<>

            {(t?.length!=undefined&&t?.length != 0&&time.length==0)
                ? <table id="customers">
                    <tr>
                        {isgive&&<th></th>}
                        <th>יום</th>
                        <th>שעה</th>
                        <th>קוד זמנים</th>
                        <th>שם קורס</th>
                    </tr>
                    {time?.map(z => <tr>
                        {isgive&&<td><Delete onClick={() => deleteTime(z)}></Delete></td>}
                        <td>{z.daysOfCourse}</td>
                        <td>{z.hourOfCourse}</td>
                        <td>{z.codeTime}</td>
                        <td>{z.codeCourse}</td>
                    </tr>)}
                </table>
            &&

           isgive && <Button
                sx={{
                    backgroundColor: "yellowgreen",
                    width: "40%"
                }}
                value="אתחל"
                onClick={() => deletAllTimes(t)}
            >אתחל</Button> 
            : <ByotyfulAlert message="אין לוח זמנים לקורס המבוקש אנא כנס שוב לבדוק האם התעדכן😪"></ByotyfulAlert>}
            {/* <BeforDelete></BeforDelete> */}
        </>)
    }