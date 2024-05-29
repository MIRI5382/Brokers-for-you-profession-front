import { Add, ConnectWithoutContact, Delete, Update } from "@mui/icons-material"
import { Alert, Box, Button, Select, Table, TableCell, ToggleButton } from "@mui/material"
import { useEffect, useState } from "react"
import { Courss } from "./Courss";
import { Menager } from "./Menager";
import { ByotyfulAlert } from "../ByotifulAlert";
import { NewSubject } from "../New/NewSubject";
import { DeletS } from "../../utils/subjects";
import { NewInscribed } from "../New/NewInscribed";
import { NewCourse } from "../New/NewCourse";
import { Inscribed } from "./Inscribed";
import { NewMenager } from "../New/NewMenager";
import { useSelector } from "react-redux";
import { useLocation, useNavigate } from "react-router-dom";
export const TablShowItem = () => {
    debugger
    const location = useLocation();
    const props = location.state;
    const navigate = useNavigate();
    const isgive = useSelector(s => s.subjects.isGiveSubject)
    const [connect, setConnect] = useState(false);
    const [delet, setDelet] = useState(false);
    const [addCours, setAddCours] = useState(false);
    const [addMenager, setAddMenager] = useState(false);
    const [updat, setUpdeta] = useState(false);
    const [showCors, setShowCors] = useState(false);
    const [showMenaer, setShowMenaer] = useState(false);
    const [inscribed, setInscribed] = useState(false);
    const subjects = useSelector(store => store.subjects.subjects);
    let data = null
    for (var i = 0; i < subjects?.length; i++) {
        if (subjects[i].codeSubject == props) {
            data = subjects[i];
        }
    }

    const mydata = [{
        codeSubject: -1,
        subjectName: "גננות",
        sortStudents: "נשים",
        price: 5000,
        place: "doverShlom",
        city: "betSemesh",
        tests: null,
        lengthOf: 1,
        contactMan: "shohana",
        contactManPhone: "0599874565"
    }]
    const oneC = []
    function back() {
        navigate('/ShowAll');
    }
    function movToCourss(c) {
        debugger
        navigate('/ShowCours', { state: c });
    }
    function movToConnect(){
        navigate("/NewInscribed",{state:data})
    }
    return (<>
        {!updat &&!connect && !addCours && !addMenager && (!data ? data = mydata :
            <Box
                sx={{
                    position: "absolute",
                    top: "50%",
                    left: "50%",
                    transform: "translate(-50%, -50%)",
                    width: "190%",
                    margin: "right",
                    maxWidth: 850,
                    bgcolor: "#ffffff",
                    outline: "absolute",
                    borderRadius: 3,
                    minHeight: 190,
                    p: 3,
                    textAlign: "right",
                    boxShadow: `5px 5px 10px #67787f, -5px -5px 10px #637c66`,
                }}
            >
                <Button
                    onClick={back}
                >חזור</Button>
                <table id="customers">
                    <tr>
                        <th>קוד מקצוע</th>
                        <th>שם מקצוע</th>
                        <th>קטגוריה</th>
                        <th>מין תלמידים</th>
                        <th>מקסימום תלמידים</th>
                        <th>עיר</th>
                        <th>מקום</th>
                    </tr>
                    <tr>
                        <td>{data.codeSubject}</td>
                        <td>{data.subjectName}</td>
                        <td>{data.categury}</td>
                        <td>{data.sortStudents}</td>
                        <td>{data.maxNumInscribed}</td>
                        <td>{data.city}</td>
                        <td>{data.place}</td>
                    </tr>
                    <tr>
                        <th>מחיר</th>
                        <th>טלפון איש קשר</th>
                        <th>שם איש קשר</th>
                        <th>שנות למוד</th>
                        <th>קורסים</th>
                        <th>אחראי</th>
                        {isgive &&
                            <th>נרשמים</th>
                        }
                    </tr>
                    <tr>
                        <td>{data.price}</td>
                        <td>{data.contactManPhone}</td>
                        <td>{data.contactMan}</td>
                        <td>{data.lengthOf}</td>
                        <td><ToggleButton
                            onClick={() => { setShowCors(true) }}
                        >
                            לחץ להצגה
                        </ToggleButton>
                        </td>
                        <td>
                            <Select>
                                {data?.sGivenCourse && (data.sGivenCourse[0]?.tzGivenCourses > 0 ?
                                    <table>
                                        <tr>
                                            <th>שם</th>
                                            <th>טלפון</th>
                                            {/* <th>קוד מקצוע</th> */}
                                            {isgive && <th>ת.ז</th>}
                                        </tr>
                                        {data?.sGivenCourse?.map(m =>
                                            <tr>
                                                <td>{m.nameOfGivenCourses}</td>
                                                <td>{m.phoneOfGivenCourses}</td>
                                                {/* <td>{m.codeSubject}</td> */}
                                                {isgive && <td>{m.tzGivenCourses}</td>}
                                            </tr>)}
                                    </table>
                                    : <ByotyfulAlert message={"😪אין פירטי אחראי"}></ByotyfulAlert>)}
                            </Select>
                        </td>
                        {isgive &&
                            <td><ToggleButton
                                onClick={() => { setInscribed(true) }}
                            >
                                לחץ להצגה
                            </ToggleButton>
                            </td>}

                    </tr>
                    <br></br>

                    {isgive &&
                        <Delete
                            onClick={() => {
                                if (data != mydata) {
                                    DeletS(data);
                                }
                            }}
                        ></Delete>
                    }

                    {isgive && <Update
                        onClick={() => {
                            setUpdeta(true)
                            navigate('/NewSubject', { state: props })
                        }
                        }
                    ></Update>}
                    {!isgive && <ConnectWithoutContact
                        onClick={movToConnect}
                    ></ConnectWithoutContact>}
                    {isgive && <label
                        onClick={() => setAddCours(true)}
                    ><Add></Add>קורס</label>}
                </table>

            </Box >
        )}

        {updat && <NewSubject props={data}></NewSubject>}

        {addCours && <NewCourse data={data.codeSubject}></NewCourse>}
        {connect && <NewInscribed data={data}></NewInscribed>}
        {addMenager && <NewMenager data={data.codeSubject}></NewMenager>}

        {showCors && data.sCourses && data.sCourses.length > 0 && oneC.push(data.sCourses)}
        {showCors && (oneC.length > 0 
                     ? oneC?.map(c => movToCourss(c[0].codeSubject))
                     : <ByotyfulAlert message={"אין קורסים 😪"}></ByotyfulAlert>)}

        {showMenaer && data.sGivenCourse && (data.sGivenCourse[0]?.codeSubject > 0 ? <Menager props={data.sGivenCourse}></Menager>
            : <ByotyfulAlert message="😪אין פירטי אחראי"></ByotyfulAlert>)}

        {inscribed && (data.sInscribed && data.sInscribed.length > 0 ? navigate("/ShowInscribed",{state:data.sInscribed})
            : <ByotyfulAlert message={"אין פירטי נרשמים😪"}></ByotyfulAlert>)}

    </>)
}
