import { Button } from "@mui/base"
import { TextField } from "@mui/material"
import { useState } from "react"
import { postTest } from "../../redux/API/test"

export const NewTest = ({ props }) => {
    debugger
    const [continu, setcontinu] = useState()
    const [q, setnumq] = useState([])
    debugger
    const mytest = {
        "codeTest": props.codeTest,
        "codeSubject": props.codeSubject,
        "tAnswors": [],
        "tQrashten": []
    }
    if (mytest.codeTest == 0)
        postTest(mytest)
    const myAnswor = {
        "codAnswor": 0,
        "codTest": props.codeTest,
        "aswor": "string",
        "gredToAnswor": 0
    }

    const myQrashten = {
        "codeQrashten": 0,
        "codeTest": 0,
        "qrashten1": "string"
    }

    function finish() {//כאן צריך לשלוח לשרת את{mytest}
    }
    return (<>
        <p>מבחן למקצוע{props.subjectName}</p>

        <form style={{ display: "flex", flexDirection: "column", width: "20%", paddingLeft: "60px" }}>
            <TextField
                typ="number"
                label="ציון מעבר"
            ></TextField>
            <br></br>
            <br></br>
            <TextField
                typ="text"
                label="שאלה"
            ></TextField>
            <br></br>
            <br></br>
            <TextField
                typ="text"
                label="תשובה"
            ></TextField>
            <br></br>
            <br></br>
            <TextField
                typ="text"
                label="ניקוד לתשובה זו"
            ></TextField>
            <br></br>
            <br></br>
            <Button
                onChange={(e) => {
                    setnumq(e.target)
                }}
            >הוסף תשובה</Button>
            <br></br>
            <br></br>
            <Button
                onChange={(e) => {
                    setnumq(e.target)
                }}
            >הוסף שאלה</Button>
        </form>



        <Button
            onClick={finish}
        >סיים</Button>
    </>)
}