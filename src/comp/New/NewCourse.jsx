import { useState } from "react"
import { NewTime } from "./NewTime"
import { Button, InputLabel, Select, TextField } from "@mui/material"
import { Add, CheckBox, LibraryBooks } from "@mui/icons-material"
import { MenuItem } from "@mui/material"
import { ToggleButton } from "@mui/material"
import { Link } from "react-router-dom"
import { PustCours } from "../../redux/API/courss"
import { NewMenager } from "./NewMenager"
export const NewCourse = (data) => {
  debugger
  const [UpDateCours, setUpDateCours] = useState(false);
  const [cod, setCod] = useState(false);
  // const cod=0
  const [myerror, setMyError] = useState({ errorName: " ", errorStart: " ", errorEnd: " ", errorSor: " " });

  // if (data != null) {
  //   setCod(true)
  //       // cod=data.data
  //   // setUpDateCours(true)
  // }
  const valiN = (values) => {
    if (!values.value)
      setMyError({ ...myerror, errorName: 'Required' })
    else {
      setMyError({ ...myerror, errorName: '' })
      setCours({ ...cours, nameOfCourse: values.value });
    }
  }
  const valiS = (values) => {
    if (!values.value)
      setMyError({ ...myerror, errorStart: 'Required' })
    else {
      setMyError({ ...myerror, errorStart: '' })
      setCours({ ...cours, dateOfCourseStart: values.value });
    }
  }
  const valiE = (values) => {
    if (!values.value)
      setMyError({ ...myerror, errorEnd: 'Required' })
    else {
      setMyError({ ...myerror, errorEnd: '' })
      setCours({ ...cours, dateOfCourseEnd: values.value });
    }
  }
  const valiSort = (values) => {
    if (!values.value)
      setMyError({ ...myerror, errorSor: 'Required' })
    else {
      setMyError({ ...myerror, errorSor: '' })
      setCours({ ...cours, sortCourse: values.value });
    }
  }

  let selectedL = ["digital", "frontal"]
  let selectedS = ["1", "2", "3"]
  const [canContinu, setCanContinu] = useState(false);
  const [time, setTime] = useState(false)
  const [agen, setAgen] = useState(false)
  const [result, setresult] = useState()
  const [ok, setOk] = useState(false)
  const [mnager, setMnager] = useState(false)
  const [selectSort, setSelectSort] = useState("")
  const [selectedAge, setSelectedAge] = useState("")
  const handleChangeL = (e) => {
    setSelectSort(e.target.value)
    valiSort(e.target)
  }
  const handleChange = (e) => {
    setSelectedAge(e.target.value)
    setCours({ ...cours, numQuality: e.target.value });
  }
  async function login() {
    debugger
    console.log("i in login")
    if (myerror.errorEnd == '' &&
      myerror.errorName == '' &&
      myerror.errorSor == '' &&
      myerror.errorStart == '') {
      setCanContinu(true);
      setresult(await PustCours(cours))
    }

  }
  const [cours, setCours] = useState({
    "codeCourse": 0,
    "codeSubject": data.data,
    "nameOfCourse": "null",
    "dateOfCourseStart": "2024-04-01T10:52:38.173Z",
    "dateOfCourseEnd": "2024-04-01T10:52:38.173Z",
    "numQuality": 0,
    "sortCourse": "digital",
    "times": []
  })

  return (<>
    <div style={{ border: "2%", borderRadius: "4%", borderColor: "black" }}>
      {!time && !mnager && <h1>טופס קורס</h1>}
      {!time && !mnager && <LibraryBooks style={{ width: "8%", height: "12%" }}></LibraryBooks>}
      {!time && !mnager && (!agen || agen) && <form component="form" >
        {/* {cod&&<label>קורס למקצוע בקוד{data.data}</label>} */}
        {data.data && <label>קורס למקצוע בקוד{data.data}</label>}
        <br></br>
        <br></br>
        <label style={{ color: "red" }}>{myerror.errorName}</label>
        <TextField
          type="text"
          label="שם קורס"
          onChange={(e) => valiN(e.target)}
          error={myerror.errorName}
        > {UpDateCours && data.courc.name}</TextField>
        <br></br>
        <br></br>
        <label style={{ color: "red" }}>{myerror.errorStart}</label>
        <TextField
          type="date"
          label="תאריך התחלה קרוב"
          onChange={(e) => valiS(e.target)}
          error={myerror.errorStart}
        >{UpDateCours && data.courc.startdata}</TextField>

        <br></br>
        <br></br>
        <label style={{ color: "red" }}>{myerror.errorEnd}</label>
        <TextField
          type="date"
          label="תאריך סיום קרוב"
          onChange={(e) => valiE(e.target)}
          error={myerror.errorEnd}
        >{UpDateCours && data.courc.enddata} </TextField>
        <br></br>
        <br></br>
        <InputLabel id="demo-simple-select-label">רמה</InputLabel>
        <Select
          labelId="demo-simple-select-label"
          id="demo-simple-select"
          value={selectedAge}
          label="Lavel"
          style={{ width: "30%" }}
          onChange={handleChange}>
          {
            selectedS && selectedS.length > 0
            && selectedS?.map(p => <MenuItem value={p}>{p}</MenuItem>)
          }
          {UpDateCours && data.courc.lavel}
        </Select>

        <br></br>
        <br></br>
        <label style={{ color: "red" }}>{myerror.errorSor}</label>
        <InputLabel id="demo-simple-select-label">סוג הפעלת הקורס</InputLabel>
        <Select
          labelId="demo-simple-select-label"
          id="demo-simple-select"
          value={selectSort}
          label="Sort"
          style={{ width: "30%" }}
          // onChange={(e) => valiSort(e.target)}
          // error={myerror.errorSor}
          onChange={handleChangeL}
        >
          {selectedL && selectedL.length > 0 &&
            selectedL.map(p => <MenuItem value={p}>{p}</MenuItem>)
          }
          {UpDateCours && data.courc.sort}
        </Select>
        <br></br>
        <br></br>
        <ToggleButton
          style={{ color: "blue" }}
          onClick={() => {
            login()
            setMnager(true)
          }
          }>הוסף פרטי מנהל</ToggleButton>
        <ToggleButton
          style={{ color: "blue" }}
          onClick={() => {
            setTime(true);
            login()
          }}> <Add></Add> זמנים</ToggleButton>
        <ToggleButton
          style={{ color: "blue" }}
          onClick={() => {
            setAgen(true);
            login()
          }}> <Add></Add> קורס</ToggleButton>
        <ToggleButton
          style={{ color: "blue" }}
          onClick={() => {
            setOk(true);
            login()
          }}>אשר</ToggleButton>

        {!canContinu &&
          <p style={{ color: "red" }}>יש לסיים למלא את הפרטים הניצרכים כנדרש</p>}
      </form>}        
      {mnager && <NewMenager />}

    </div>
  </>)
}
