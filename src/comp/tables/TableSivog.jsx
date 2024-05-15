import { ToggleButton } from "@mui/material"
import { useState } from "react";
import { Courss } from "./Courss";
import { ByotyfulAlert } from "../ByotifulAlert";
import { Menager } from "./Menager";
import { Inscribed } from "./Inscribed";
import { useSelector } from "react-redux";
import { DeletS } from "../../utils/subjects";
import { Delete } from "@mui/icons-material";

export const TableSivog = ({ props }) => {
    const [showCors, setShowCors] = useState(false);
    const [showMenaer, setShowMenaer] = useState(false);
    const [inscribed, setShowInscrbed] = useState(false);
    const oneC=[] ;
    const isGiveSubject=useSelector(s=>s.subjects.isGiveSubject);
    const[cod,setcod]  = useState(null) ;
    return (<>
        <table>
            <tr>
                <th></th>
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
                {isGiveSubject&&<th>מספר הנרשמים</th>}
                <th>מקסימום נרשמים</th>
                <th>קורסים</th>
                <th>אחראי</th>
                {isGiveSubject&&<th>נרשמים</th>}
            </tr>
            {props?.map(p => p && <tr>
                <td><Delete
                // onClick={}
                ></Delete></td>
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
                {isGiveSubject&&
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
               {isGiveSubject &&
               <td><ToggleButton
                  onClick={()=>{
                    debugger
                    setcod(p.codeSubject)
                    setShowMenaer(true)
                    setShowCors(false)
                    setShowInscrbed(false)
                }}
                >
                    לחץ להצגה
                </ToggleButton>
                </td>
                }
                <td><ToggleButton
                   onClick={()=>
                    { 
                        setcod(p.codeSubject)
                        setShowMenaer(false)
                        setShowCors(false)
                        setShowInscrbed(true)
                    }}
                    
                >
                    לחץ להצגה
                </ToggleButton>
                </td>
            </tr>)}
        </table>
        {showCors&&(props?.map(p => 
                    p.codeSubject == cod && (
                    p.sCourses.length>0 && 
                    oneC && oneC.length==0 && oneC?.push(p.sCourses)
                    ? oneC?.map(s=><Courss props={s}></Courss>)
                    : <ByotyfulAlert message={"אין  קורסים😪"} ></ByotyfulAlert>)))}
        {showMenaer&&(props?.map(p => 
                    p.codeSubject == cod &&(
                    oneC && oneC.length==0 && oneC?.push(p.sGivenCourse)
                    ? oneC?.map(s=><Menager props={s}></Menager>)
                    : <ByotyfulAlert message={"😪אין פירטי אחראי"}></ByotyfulAlert>)))}
        {inscribed&&(props?.map(p => 
                    p.codeSubject == cod && (
                    p.sInscribed.length>0 && 
                    oneC &&  oneC?.push(p.sInscribed)
                    ?oneC.length>0&& 
                        <Inscribed props={oneC[0]}></Inscribed>
                    : <ByotyfulAlert message={"אין פירטי נרשמים😪"} ></ByotyfulAlert>)))}
    </>)
}