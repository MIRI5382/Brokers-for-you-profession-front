import { useState } from "react"
import { NewMenager } from "./NewMenager"
import { DateRange } from "@mui/icons-material"
import { ToggleButton, TextField, Select, MenuItem, InputLabel } from "@mui/material"
import { PustCours } from "../../redux/API/courss"
import { PustTime } from "../../redux/API/time"



export const NewTime = (props) => {

  const [UpDateTime, setUpDateTime] = useState(false);
  const [myerror, setMyError] = useState({ errorHour: " ", errorDay: " " });
  const [add, setAdd] = useState(false);
  if (props.props > 0)
    setAdd(true)
  const valiD = (values) => {
    if (!values.value)
      setMyError({ ...myerror, errorDay: 'Required' })
    else {
      setMyError({ ...myerror, errorDay: '' })
      setTime({ ...time, daysOfCourse: values.value })
    }
  }
  const valiH = (values) => {
    if (!values.value)
      setMyError({ myerror, errorHour: 'Required' })
    else {
      setMyError({ ...myerror, errorHour: '' })
      setTime({ ...time, hourOfCourse: values.value })
    }
  }
  let selectedD = ["מצ''שק", "שישי", "חמישי", "רביעי", "שלישי", "שני", "ראשון"]
  const [select, setselect] = useState(false)
  const handleChange = (e) => {
    setselect(e.target.value)
    valiD(e.target)
  }
  const [time, setTime] = useState({
    "codeTime": 0,
    "codeCourse":2,//props.props,
    "hourOfCourse": 0,
    "daysOfCourse": "string"
  })
  return (<div>
    {<form>
      <h id="h1">טופס זמנים<DateRange style={{ width: "10%", height: "15%" }}></DateRange></h>
 <br></br>
 <br></br>
        <TextField          
            type="text"
            label="קוד קורס"
            onChange={(e) => setTime({...time,codeCourse:e.target.value})}
          ></TextField>  
      <br></br>
      <br></br>
      <label style={{ color: "red" }}>{myerror.errorHour}</label> <TextField
        type="number"
        label="שעה"
        onChange={(e) => valiH(e.target)}
        error={myerror.errorHour}
      >{/* {UpDateCours&&data.courc.tims.hour} */}</TextField>
      <br></br>
      <br></br>
      <label style={{ color: "red" }}>{myerror.errorDay}</label>
      <InputLabel id="demo-simple-select-label">יום</InputLabel>
      <Select
        labelId="demo-simple-select-label"
        id="demo-simple-select"
        value={select}
        label="יום"
        style={{ width: "30%" }}
        error={myerror.errorDay}
        onChange={handleChange}>
        {
          selectedD && selectedD.length > 0
          && selectedD?.map(p => <MenuItem value={p}>{p}</MenuItem>)
        }
        {/* {UpDateCours&&data.courc.tins.day} */}
      </Select>

      <br></br>
      <br></br>
      <ToggleButton
        style={{ color: "blue" }}
        type="submit"
        onChange={() => PustTime(time)
        }>Login</ToggleButton>

    </form>}


  </div>)
}