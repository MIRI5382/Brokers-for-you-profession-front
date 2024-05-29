import { Select, ToggleButton } from "@mui/material"
import { useState } from "react";
import { Courss } from "./Courss";
import { ByotyfulAlert } from "../ByotifulAlert";
import { Menager } from "./Menager";
import { Inscribed } from "./Inscribed";
import { useSelector } from "react-redux";
import { DeletS } from "../../utils/subjects";
import { Delete } from "@mui/icons-material";
import { useLocation, useNavigate } from "react-router-dom";

export const TableSivog = () => {

    const location = useLocation();
    const props = location.state;
    const navigate = useNavigate()
    const [showCors, setShowCors] = useState(false);
    const [showMenaer, setShowMenaer] = useState(false);
    const [inscribed, setShowInscrbed] = useState(false);
    const oneC = [];
    const isGiveSubject = useSelector(s => s.subjects.isGiveSubject);
    const [cod, setcod] = useState(null);
    function movToCours(c) {
        debugger
        navigate('/ShowCours', { state: c });
    }
    return (<div style={{paddingTop:"12%"}}>
        {<table>
            <tr>
                <th>קוד מקצוע</th>
                <th>שם מקצוע</th>
                <th>קטגוריה</th>
                <th>מין תלמידים</th>
                <th>מחיר</th>
                <th>עיר</th>
                <th>מקום</th>
                <th>טלפון איש קשר</th>
                <th>שם איש קשר</th>
                <th>שנות למוד</th>
                {isGiveSubject && <th>מספר הנרשמים</th>}
                <th>מקסימום נרשמים</th>
                <th>קורסים</th>
                <th>אחראי</th>
                {isGiveSubject && <th>נרשמים</th>}
            </tr>
            {props?.map(p => p && <tr>
                <td>{p.codeSubject}</td>
                <td>{p.subjectName}</td>
                <td>{p.categury}</td>
                <td>{p.sortStudents}</td>
                <td>{p.price}</td>
                <td>{p.city}</td>
                <td>{p.place}</td>
                <td>{p.contactManPhone}</td>
                <td>{p.contactMan}</td>
                <td>{p.lengthOf}</td>
                {isGiveSubject &&
                    <td>{p.numInscribed}</td>
                }
                <td>{p.maxNumInscribed}</td>
                <td><ToggleButton
                    onClick={() => {
                        setShowCors(true)
                        setShowMenaer(false)
                        setShowInscrbed(false)
                        setcod(p.codeSubject)
                    }
                    }
                >
                    לחץ להצגה
                </ToggleButton>
                </td>
                <td> <Select>
                    {p?.sGivenCourse && (p.sGivenCourse[0]?.tzGivenCourses > 0 ?
                        <table>
                            <tr>
                                <th>שם</th>
                                <th>טלפון</th>
                            </tr>
                            {p?.sGivenCourse?.map(m =>
                                <tr>
                                    <td>{m.nameOfGivenCourses}</td>
                                    <td>{m.phoneOfGivenCourses}</td>
                                </tr>)}
                        </table>
                        : <ByotyfulAlert message={"😪אין פירטי אחראי"}></ByotyfulAlert>)}
                </Select>
                </td>

                {isGiveSubject && <td><ToggleButton
                    onClick={() => {
                        setcod(p.codeSubject)
                        setShowMenaer(false)
                        setShowCors(false)
                        setShowInscrbed(true)
                    }}

                >
                    לחץ להצגה
                </ToggleButton>
                </td>}
            </tr>)}
        </table>}
        {showCors && (props?.map(p =>
            p.codeSubject == cod && (
                p.sCourses.length > 0 &&
                    oneC && oneC.length == 0 && oneC?.push(p.sCourses)
                    ? oneC?.map((s) => movToCours(s[0].codeSubject))
                    : <ByotyfulAlert message={"אין  קורסים😪"} ></ByotyfulAlert>)))}
        {inscribed && (props?.map(p =>
            p.codeSubject == cod && (
                p.sInscribed.length > 0 &&
                    oneC && oneC?.push(p.sInscribed)
                    ? oneC.length > 0 &&
                    <Inscribed props={oneC[0]}></Inscribed>
                    : <ByotyfulAlert message={"אין פירטי נרשמים😪"} ></ByotyfulAlert>)))}
    </div>)
}