
import { Button, ToggleButton } from "@mui/material"
import { useEffect, useState } from "react"

export const ShowAll = () => {
    const [data, setData] = useState()
    const [dataNames, setDataNames] = useState()
    const serviceURL = `https://localhost:7061/api/SubjectControler/GetAllSubject`

    const getAllSubject = async () => {
        fetch(serviceURL)
            .then((response) => {
                debugger
                return response.json()
            })
            .then((data) => {
                console.log(data)
                debugger
                setData(data)
            })
            .catch((e) => console.log(e))
    }
    useEffect(() => { getAllSubject() }, [])
    return (<div style={{direction:"ltr"}}>
        {data && data.length > 0 &&
        <div>
            {data.map(x=>
                <div id="allSubject"style={{display:"flex",flexDirection:"row",paddingTop:"20px",paddingLeft:"1580px"}}>
                    <Button 
                    style={{height:"60px", width:"120px",backgroundColor:"cadetblue",color:"burlywood",fontSize:"25px"}}
                    >{x.subjectName}
                    </Button>
                </div>)}
        </div>
            
            }
     








    </div>)

}