import { TextFields } from "@mui/icons-material";
import { Box, Button, InputLabel, MenuItem, Select } from "@mui/material"
import { useState } from "react";
import { useSelector } from "react-redux";
import { NewTest } from "./NewTest";

export const ShowTest = ({ props }) => {
    debugger
    const isgive = useSelector(s => s.subjects.isGiveSubject)
    const [theAnswor,settheAnswor]=useState()
    const [put,setput]=useState()

    // const test = props.sbTast;
    const qrashten=[];
    const answor=[];
    qrashten.push(props.tQrashten)  
    answor.push(props.tAnswors)  
const mytest={
    //כאן יש את האישיות מבין מהסרהגר

}
    function finish(){
//כאן צריך לעבור על כל תשובה ולסכום את הציון הסופי
// לבדוק אם הגיע לציון סף ואשר אם התקבל
}
    var i=0;
    return (<>
         {!put&&qrashten && qrashten.length > 0 &&<Box
            sx={{
                position: "absolute",
                top: "50%",
                left: "50%",
                transform: "translate(-50%, -50%)",
                width: "90%",
                margin: "auto",
                maxWidth: 450,
                bgcolor: "#ffffff",
                outline: "none",
                borderRadius: 3,
                minHeight: 150,
                p: 3,
                textAlign: "center",
                color: "blue",
                boxShadow: `5px 5px 10px #67787f, -5px -5px 10px #637c66`,
            }}
        >
        {
            qrashten?.map(t => i++ &&
                <TextFields > { t.qrashten1 }</TextFields>&&
                <InputLabel id="demo-simple-select-label">שאלה +{i}</InputLabel>&&
                <Select
                    labelId="demo-simple-select-label"
                    id="demo-simple-select"
                    value={theAnswor}
                    label="qrashten"
                    style={{ width: "18%" }}
                    onChange={(e)=>settheAnswor(e.target.value)}>
                {
                    answor && answor.length > 0
                    && answor?.map(p => <MenuItem value={p}>{p}</MenuItem>)
                }
            </Select>                             
                
        )}
        {/* {!isgive&& */}
        <Button
        onClick={finish}
        >סיים</Button>
        {/* } */}
        {/* {isgive&& */}
        <Button
        onClick={()=>setput(true)}
        >הוסף שאלות\תשובות</Button>
        {/* } */}
       </Box >}
    
    {put&&<NewTest props={props}></NewTest>}
    </>)
}