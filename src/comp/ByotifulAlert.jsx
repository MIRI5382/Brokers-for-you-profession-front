import { Box, Button } from "@mui/material"
import { useEffect, useState } from "react"

export const ByotyfulAlert = (props) => {
    debugger   
   
    const [closlabl, setcloslabl] = useState(false)
    // if(closlabl)closlabl=false
    // useEffect(() => {
       
    // }, [closlabl])

    return (<>
   
    {console.log("closlabl "+closlabl)}

{!closlabl&&<Box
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
            <Button
        onClick={()=>{
            setcloslabl(true)
           }}
        >❌</Button>
            <div>
                <h1>{props.message}</h1>
            </div></Box>}
    </>)
}

export const BeforDelete=()=>{
    return(<>
    <Box
    sx={{
        position: "absolute",
        top: "50%",
        left: "50%",
        transform: "translate(-50%, -50%)",
        width: "30%",
        margin: "auto",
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
       ⁉ בטוח שברצונך למחוק
        <Button
        // onClick={}
        >בטוח💯÷</Button>
        <Button>ממש לא</Button>


    </Box>
    </>)
}