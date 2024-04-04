
import "./Head.css"
import { Box, Button } from "@mui/material"
import axios from "axios"
import { useState } from "react"
import { TablShowItem } from "../tables/TablShowItem"

export const Head = () => {
    debugger
    const [myData, setData] = useState("")
    const newSubject = async () => {
        axios.get(`https://localhost:7061/api/SubjectControler/SubjectClos`)
            .then(res => {
                const myData = res.data
                setData({ myData })
            })
    }
    return (<div>
        <div id="HeadRash"style={{display:"flex"}} >
        
            <div style={{ paddingLeft: "200px", paddingTop: "40px" }}>
                <Button
                    type="button"
                    style={{ width: "500px", height: "300px", backgroundColor: "black", fontSize: "50px", color: "firebrick" }}
                    onClick={() => newSubject()}
                >
                    מקצועות שסוגרים רישום
                </Button>
            </div>
            <div style={{ display: "flex", paddingLeft: "210px", paddingTop: "40px" }}>
                <Button
                    type="button"
                    style={{ width: "500px", height: "300px", backgroundColor: "black", color: "lightseagreen", fontSize: "50px" }}
                >
                    מקצועות חדשים שהתוספו
                </Button>
            </div>
        </div>
        {myData && (myData.length > 0 ? myData?.map(p => <Button>{p}</Button>):
          <Box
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
              color:"blue",
              boxShadow: `5px 5px 10px #67787f, -5px -5px 10px #637c66`,
          }}
         >
                   <p> ! כל המקצועות פתוחים לרשום</p>

            ⏳מהרי להרשם למקצוע הרצוי לפני שנועלים את הרישום 
            
   </Box>)}
    </div>)
}





