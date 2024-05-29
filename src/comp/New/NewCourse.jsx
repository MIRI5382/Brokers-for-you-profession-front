import { useEffect, useState } from "react"
import { stayl } from "../../comp/stayl.css"
import { Button, InputLabel, Select, TextField } from "@mui/material"
import { Add, CheckBox, LibraryBooks } from "@mui/icons-material"
import { MenuItem } from "@mui/material"
import { ToggleButton } from "@mui/material"
import { Link, useLocation } from "react-router-dom"
import { PustCours, putCors } from "../../redux/API/courss"
import { NewMenager } from "./NewMenager"
import { useDispatch, useSelector } from "react-redux"
import { setIsGiveSubject } from "../../redux/slices/subjectsSlice"
import { NewTime } from "./NewTime"
export const NewCourse = () => {
  debugger
  const location = useLocation();
  const data = location.state;
  let props = null
  const subjects = useSelector(store => store.subjects.subjects);
  fullp()
  function fullp() {
    if (data > 0) {
      for (var i = 0; i < subjects?.length; i++) {
        for (var j = 0; j < subjects[i].sCourses.length ; j++) {
          if (subjects[i].sCourses[j].codeCourse == data) 
              props = subjects[i].sCourses[j];
        }
      }     
    }
  }


  const [myerror, setMyError] = useState({ errorName: " ", errorStart: " ", errorEnd: " ", errorSor: " " });
  const valiN = (values) => {
    if (!values.value)
      setMyError({ ...myerror, errorName: 'Required' })
    else {
      setMyError({ ...myerror, errorName: '' })
      setCours({ ...cours, nameOfCourse: values.value });
      noError()
    }
  }
  const valiS = (values) => {
    if (!values.value)
      setMyError({ ...myerror, errorStart: 'Required' })
    else {
      setMyError({ ...myerror, errorStart: '' })
      setCours({ ...cours, dateOfCourseStart: values.value });
      noError()
    }
  }
  const valiE = (values) => {
    if (!values.value)
      setMyError({ ...myerror, errorEnd: 'Required' })
    else {
      setMyError({ ...myerror, errorEnd: '' })
      setCours({ ...cours, dateOfCourseEnd: values.value });
      noError()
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
    setSelectSort(e)
    if (!e)
      setMyError({ ...myerror, errorSor: 'Required' })
    else {
      setMyError({ ...myerror, errorSor: '' })
      setCours({ ...cours, sortCourse: e });
      noError()
    }
  }
  const handleChange = (e) => {
    setSelectedAge(e.target.value)
    setCours({ ...cours, numQuality: e.target.value });
    noError()
  }
  let e = 0
  function noError() {
    if (data && e == 0)
      setMyError({ errorName: "", errorStart: "", errorEnd: "", errorSor: "" })
    if (myerror.errorEnd == '' &&
      myerror.errorName == '' &&
      myerror.errorSor == '' &&
      myerror.errorStart == '') {
      setCanContinu(true);
      e++
      return true
    }
    e++
    return false
  }
  async function login() {
    debugger
    console.log("i in login")
    if (noError()) {
      debugger
      if (data) await putCors(cours)
      else setresult(await PustCours(cours))
    }
    else setCanContinu(true);
  }
  debugger
  const [cours, setCours] = useState({

    codeCourse: (data && data != null) ? data : 0,
    codeSubject: data != null ? props.codeSubject : data,
    nameOfCourse: data != null ? props.nameOfCourse : "string",
    dateOfCourseStart: data != null ? props.dateOfCourseStart : "2024-04-01T10:52:38.173Z",
    dateOfCourseEnd: data ? props.dateOfCourseEnd : "2024-04-01T10:52:38.173Z",
    numQuality: data ? props.numQuality : 0,
    sortCourse: data ? props.sortCourse : "digital",
    times: data ? props.times : []
  })
  debugger
  return (<>
    <div style={{ border: "2%", borderRadius: "4%", borderColor: "black" }}>
      <h1>טופס קורס</h1>
      <LibraryBooks style={{ width: "8%", height: "12%" }}></LibraryBooks>
      <form component="form" >
        {props && <label>קורס למקצוע בקוד{data}</label>}
        <br></br>
        <br></br>
        <TextField
          type="text"
          label="קוד מקצוע"
          onChange={(e) => setCours({ ...cours, codeSubject: e.target.value })}
        ></TextField>
        <label style={{ color: "red" }}>{myerror.errorName}</label>
        <TextField
          type="text"
          label="שם קורס"
          onChange={(e) => valiN(e.target)}
          error={myerror.errorName}
          value={cours.nameOfCourse}
        ></TextField>
        <br></br>
        <br></br>
        <label style={{ color: "red" }}>{myerror.errorStart}</label>
        <TextField
          type="date"
          label="תאריך התחלה קרוב"
          onChange={(e) => valiS(e.target)}
          error={myerror.errorStart}
          value={cours.dateOfCourseStart}
        ></TextField>
        <br></br>
        <br></br>
        <label style={{ color: "red" }}>{myerror.errorEnd}</label>
        <TextField
          type="date"
          label="תאריך סיום קרוב"
          onChange={(e) => valiE(e.target)}
          error={myerror.errorEnd}
          value={cours.dateOfCourseEnd}
        ></TextField>
        <br></br>
        <br></br>
        <InputLabel id="demo-simple-select-label">רמה</InputLabel>
        <Select
          labelId="demo-simple-select-label"
          id="demo-simple-select"
          value={selectedAge || cours.numQuality}
          label="Lavel"
          style={{ width: "30%" }}
          onChange={handleChange}
        >
          {
            selectedS && selectedS.length > 0
            && selectedS?.map(p => <MenuItem value={p}>{p}</MenuItem>)
          }
        </Select>

        <br></br>
        <br></br>
        <label style={{ color: "red" }}>{myerror.errorSor}</label>
        <InputLabel id="demo-simple-select-label">סוג הפעלת הקורס</InputLabel>
        <Select
          labelId="demo-simple-select-label"
          id="demo-simple-select"
          value={selectSort || cours.sortCourse}
          label="Sort"
          style={{ width: "30%" }}
          error={myerror.errorSor}
          onChange={(e) => handleChangeL(e.target.value)}
        >
          {selectedL && selectedL.length > 0 &&
            selectedL.map(p => <MenuItem value={p}>{p}</MenuItem>)
          }
        </Select>
        <br></br>
        <br></br>
        {!data && <ToggleButton
          style={{ color: "blue" }}
          onClick={() => {
            setTime(true);
            login()
          }}> <Add></Add> זמנים</ToggleButton>
          && <ToggleButton
            style={{ color: "blue" }}
            onClick={() => {
              setAgen(true);
              login()
            }}> <Add></Add> קורס</ToggleButton>}
        <ToggleButton
          style={{ color: "blue" }}
          onClick={() => {
            debugger
            login()
          }}>אשר</ToggleButton>

        {!canContinu &&
          <p style={{ color: "red" }}>יש לסיים למלא את הפרטים הניצרכים כנדרש</p>}
      </form>
      {time && <NewTime props={result}></NewTime>}
    </div>
  </>)
}
