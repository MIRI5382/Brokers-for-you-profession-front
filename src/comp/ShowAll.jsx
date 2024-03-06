
import { Button, Table, ToggleButton } from "@mui/material"
import { useEffect, useState } from "react"

export const ShowAll = () => {
    const serviceURL = `https://localhost:7061/api/SubjectControler/GetAllSubject`;
    const [data, setData] = useState()
    const [dataNames, setDataNames] = useState()
    const [all, setAll] = useState(false)

    // const getData = async () => {
    //     debugger
    //     const f = await getAllSubject()
    //     debugger
    //     setData(f);
    // }

    const getAllSubject = async () => {
        fetch(serviceURL)
            .then((response) => {
                return response.json()
            })
            .then((data) => {
                console.log(data)
                setData(data)
            })
            .catch((e) => console.log(e))
    }
    useEffect(() => { getAllSubject() }, [])
    return (<div style={{ direction: "ltr" }}>
        {data && data.length > 0 &&
            <div style={{ display: 'flex', flexDirection: 'row', width: "80px", height: "100px" }}>
                {data.map(x =>
                    <div id="allSubject" style={{ display: "flex", flexDirection: "row", paddingTop: "20px", paddingLeft: "10px" }}>
                        <Button
                            onClick={(e) => setAll(true)}
                            style={{ height: "60px", width: "120px", backgroundColor: "cadetblue", color: "burlywood", fontSize: "25px" }}
                        >{x.subjectName}
                        </Button>
                    </div>)}
            </div>
        }
        {all && <Table
            title="ijoij"
        >
            <tr>
                <td>hfghg</td>
                <td>rrrr</td>
            </tr>


        </Table>}

    </div>)

}