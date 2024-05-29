import { Box, Button, Input, Rating, Select, ToggleButton } from "@mui/material"
import { Times } from "./Times"
import { useState } from "react"
import { BeforDelete, ByotyfulAlert } from "../ByotifulAlert"
import { Add, Delete, Height, Remove, UpdateDisabled, UpdateDisabledRounded, UpdateDisabledSharp, UpdateOutlined, UpdateRounded, UpdateSharp, UpdateTwoTone } from "@mui/icons-material"
import { NewTime } from "../New/NewTime"
import { useSelector } from "react-redux"
import { deletAllCors, deletCors } from "../../redux/API/courss"
import { useLocation, useNavigate } from "react-router-dom"
import { deletAllTimes, deletTime } from "../../redux/API/time"

export const Courss = () => {
    debugger
    const location = useLocation();
    const props = location.state;

    let name = ""


    const subjects = useSelector(store => store.subjects.subjects);
    let corcs = null
    for (var i = 0; i < subjects?.length; i++) {
        if (subjects[i].codeSubject == props) {
            name = subjects[i].subjectName;
            corcs = subjects[i].sCourses;
        }
    }

    const oneC = [];
    const [cod, setcod] = useState(null);
    const isgive = useSelector(s => s.subjects.isGiveSubject)
    const [tims, setShowTimes] = useState(false);
    const [addtims, setAddTimes] = useState(false);
    const navigat = useNavigate()
    debugger
    function back() {
        debugger
        navigat("/TablShowItem", { state: props })
    }
   

    return (<div style={{paddingTop:"12%", direction: "rtl" }}>
        <Button
            style={{ paddingRight: "50px" }}
            onClick={back}
        >חזור</Button>
        <h style={{ paddingRight: "90px", fontSize: "20px" }}>קורסים של מקצוע{"  " + name + " "}</h>


        {corcs &&

            <table style={{ paddingTop: "50%" }}>
                <tr>
                    {isgive && <th></th>}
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
                {corcs?.map(c =>
                    <tr>
                        {isgive && <td><Delete
                            onClick={() => deletCors(c)}
                        ></Delete>
                            <UpdateOutlined
                                onClick={() => {
                                    debugger
                                    navigat("/NewCourse", { state: c.codeCourse })
                                }
                                }

                            ></UpdateOutlined>
                        </td>}
                        <td>{c.codeCourse}</td>
                        <td>{c.codeSubject}</td>
                        <td>{c.nameOfCourse}</td>
                        <td>{c.dateOfCourseStart}</td>
                        <td>{c.dateOfCourseEnd}</td>
                        <td><Rating
                            value={c.numQuality}
                            readOnly
                        ></Rating></td>
                        <td>{c.sortCourse}</td>
                        <td>
                            <Select>
                                {/* onClick={ navigat("/ShowTime",{state:c.codeCourse})} */}
                                {c?.times?.length > 0 
                                ? <table>
                                    <tr>
                                        {isgive && <th></th>}
                                        <th>יום</th>
                                        <th>שעה</th>
                                        <th>קוד זמנים</th>
                                        <th>שם קורס</th>
                                    </tr>
                                    {c?.times?.map(z => <tr>
                                        {isgive && <td><Delete onClick={() => deletTime(z)}></Delete></td>}
                                        <td>{z.daysOfCourse}</td>
                                        <td>{z.hourOfCourse}</td>
                                        <td>{z.codeTime}</td>
                                        <td>{z.codeCourse}</td>
                                    </tr>)}
                                    </table>
                                    : <ByotyfulAlert message="אין לוח זמנים לקורס המבוקש אנא כנס שוב לבדוק האם התעדכן😪"></ByotyfulAlert>
                                }
                            </Select>
                        </td>
                        {isgive && <td><ToggleButton
                            onClick={() => setAddTimes(true)}
                        >
                            <Add></Add>זמנים
                        </ToggleButton>
                        </td>}
                    </tr>
                )}
            </table>

        }

        {isgive && <Button
            sx={{
                backgroundColor: "yellowgreen",
                width: "40%"
            }}
            value="אתחל"


            onClick={() => deletAllCors(corcs)}
        >אתחל<BeforDelete></BeforDelete></Button>
        }

        {tims && (corcs?.map(p =>
            p.codeCourse == cod && (
                p.times.length > 0 &&
                    oneC && oneC.length == 0 && oneC?.push(p.times)
                    ? oneC?.map(s => <Times t={s}></Times>)
                    : <ByotyfulAlert message="אין לוח זמנים לקורס המבוקש אנא כנס שוב לבדוק האם התעדכן😪"></ByotyfulAlert>)
        ))}
        {/* {tims && (corcs.times && corcs.times.length > 0
            ? <Times props={corcs.times}></Times>
            : <ByotyfulAlert message="אין לוח זמנים לקורס המבוקש אנא כנס שוב לבדוק האם התעדכן😪"></ByotyfulAlert> )} */}
        {addtims && <NewTime props={corcs.codeCourse}></NewTime>}

    </div>)
}