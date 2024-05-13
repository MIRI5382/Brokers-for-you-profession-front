import { Button, TextField } from "@mui/material"
import { useState } from "react";

export const SearchSubjectByName = () => {
    let find;
    const findName = async (e) => {
        //if havre func thet do contant
        /*
 
         for (let i = 0; i < data?.length - 1; i++) {
             d?.push(data[i]?.subjectName)
         }
         let j = 0;
         for (let i = 0; i < data?.length - 1; i++) {
             while (my?.length >= 0 && d?.length >= 0) {
                 if (my[j] == d[i][j])
                    find.push(d[i])
                 else break;    
             }
         }*/

    }
    const f = true;
    return (<>
        <TextField
            type="search"
            label="חפש לפי שם"
            onChange={(e) => findName(e)}
        ></TextField>
        {!f && <p>not have items</p>}
        {find && find.length > 0 &&
            <div>
                {find?.map(x =>
                    <div id="allSubject" >
                        {/* style={{ display: "flex", flexDirection: "row", paddingTop: "20px", paddingLeft: "1580px" }} */}
                        <Button
                            style={{ height: "60px", width: "120px", backgroundColor: "cadetblue", color: "burlywood", fontSize: "25px" }}
                        >{x.subjectName}
                        </Button>
                    </div>)}
            </div>
        }

    </>)

}