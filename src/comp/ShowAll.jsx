import { CheckBox } from "@mui/icons-material"
import { ToggleButton } from "@mui/material"
import { useEffect, useState } from "react"

export const ShowAll = () => {
    const [data, setData] = useState(null)
    const [dataNames, setDataNames] = useState(null)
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
                // בנקודת הנחה שכל האובייקטים במבנה זהה
                // יצירת מערך עם כל הכותרות
                data && data?.length > 0 && setDataNames(Object.keys(data[0]))
            })
            .catch((e) => console.log(e))
    }

    useEffect(() => { getAllSubject() }, [])
    return (<>
    
    {data && data.length > 0 ?

        data.map(d=> dataNames.map(n=>n==1&&<button>{data[d].n}</button>)) 

          : <div class="loader"></div>}
          {data && data.length > 0 ?
            <table>
                <tr>
                    {
                        dataNames && dataNames?.length > 0 &&
                        dataNames.map(k => <th>{k}</th>)
                    }
                </tr> 
                {
                    data.map(d =>
                        <tr>
                            {                               
                                dataNames.map(k => <td>{d[k]}</td>)
                            }
                        </tr>
                    )
                }
            </table>
            : <div class="loader"></div>}
 <ToggleButton
    value="check"
    elected={data}
    onChange={() => {
    //   setSelected(!selected);
     }}
      >
    {/* <CheckBox>✔</CheckBox> */}<CheckBox></CheckBox>
    </ToggleButton> 



        




    </>)

}