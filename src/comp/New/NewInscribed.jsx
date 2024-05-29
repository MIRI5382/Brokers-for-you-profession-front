import { AccountCircle, Person2, Person2Outlined, Person2Sharp, PersonOutline, PersonOutlined, PersonPinCircle } from "@mui/icons-material";
import { InputLabel, MenuItem, Select, TextField, ToggleButton } from "@mui/material"
import React, { useState } from "react"
import { postIncrbed } from "../../redux/API/inscribed";
import { ShowTest } from "../Tast/ShowTest";
import { useLocation } from "react-router-dom";
import { stayl } from "../../comp/stayl.css"

export const NewInscribed = ({ data }) => {
  debugger
  
const location = useLocation();
 data = location.state;

  const [UpDateInscribed, setUpDateInscribed] = useState(false);
  const [myerror, setMyError] = useState({ errorPun: " ", errorTz: " ", errorName: " ", errorAge: " ", errorMin: " " });
  const [nofinish, setFinish] = useState();
  const [result, setresult] = useState(false);
  const errors = {};
  function nologin() {
    debugger
    if (myerror.errorTz == '' &&
      myerror.errorName == '' &&
      myerror.errorAge == '' &&
      myerror.errorMin == '')
      {
        setFinish(false);
      postIncrbed(inscribed);
      if(result>0)
         setresult(true)
      }
    else setFinish(true);
  }
  //if heav test
  // function nologin() {
  //   debugger
  //   if (!(myerror.errorTz == '' &&
  //     myerror.errorName == '' &&
  //     myerror.errorAge == '' &&
  //     myerror.errorMin == ''))
  //       setFinish(true);   
  //   else setcontinu(true)
  // }
  //----------tz---------------
  const valiTz = (values) => {
    if (!values.value) {
      errors.tz = 'Required';
    } else if (!/^[0-9]\w{8,9}$/i.test(values.value)) {
      errors.tz = 'Tz isnt ok,fix';
    } else {
      errors.tz = '';
      setInscribed({ ...inscribed, tzInscribed: values.value })
    }
    setMyError({ ...myerror, errorTz: errors.tz })
  };
  //----------name---------------
  const valiN = (values) => {
    if (!values.value) {
      errors.name = 'Required';
    }
    else {
      errors.name = '';
      setInscribed({ ...inscribed, inscribedName: values.value })
    }
    setMyError({ ...myerror, errorName: errors.name })

  }
  //----------age---------------
  const valiA = (values) => {
    if (!values.value) {
      errors.age = 'Required';
    }
    if (values.value < 18) {
      errors.age = 'אין להרשם לפני הגעה לגיל 18';
    } else {
      errors.age = '';
      setInscribed({ ...inscribed, age: values.value })
    }
    setMyError({ ...myerror, errorAge: errors.age })
  }
  //----------min---------------
  const valiM = (values) => {
    var z=data.sortStudents
    if (!values.value) {
      errors.min = 'Required';
    } else if (values.value != data.sortStudents&&data.sortStudents!="נשים/גברים" )
      errors.min = '  הקורס ל'+z+'  בלבד  .';
    else {
      errors.min = '';
      setInscribed({ ...inscribed, sortInscribed: values.value })
    }
    setMyError({ ...myerror, errorMin: errors.min })
  }
  const valiPun = (values) => {
    debugger
    if (!values.value)
      errors.pun = 'Required';
    else if (!/^[0-9]\w{8,9}$/i.test(values.value))
      errors.pun = 'Pun isnt ok,fix';
    else {
      errors.pun = ""
      setInscribed({ ...inscribed, phoneInscribed: values.value })
    }
    setMyError({ ...myerror, errorPun: errors.pun })

  };
  const selected = ["נשים", "גברים"]
  const [select, setSelect] = useState("")
  const handleChange = (e) => {
    setSelect(e.target.value);
    valiM(e.target);
  }
  const [inscribed, setInscribed] = useState({
    "tzInscribed": "string",
    "inscribedName": "string",
    "age": 0,
    "sortInscribed": "string",
    "inscribedSubjectCode": data.codeSubject,
    "phoneInscribed": "string",
    "tests": "yes"
  })
  return (<>
    <div style={{paddingLeft:"600px"}}>
      {!nofinish&&<form style={{ paddingRight: "23%" }}>
        <h id="h1"><PersonOutlined style={{ width: "10%", height: "15%" }}></PersonOutlined>טופס רישום למקצוע {data.subjectName}</h>
        {UpDateInscribed && <label>{data.Inscribed.tz}</label>}
        <label style={{ color: "red" }}>{myerror.errorTz}</label>
        <br></br>
        <br></br>
        <TextField
          sx={{
            width: "43%",
            height: "7%"
          }}
          type="text"
          label="*ת.ז"
          onChange={(e) => valiTz(e.target)}
          error={myerror.errorTz}
        ></TextField>
        <br></br>
        <br></br>
        <label style={{ color: "red" }}>{myerror.errorName}</label>
        <br></br>
        <br></br>
        <TextField
          label="*שם משפחה"
          onChange={(e) => valiN(e.target)}
          error={myerror.errorName}
        > {UpDateInscribed && data.Inscribed.namelest}</TextField>
        <TextField
          sx={{
            paddingRight: "5%"
          }}
          type="text"
          label="שם פרטי"
        // onChange={(e) =>setInscribed({...inscribed,inscribedName:values.value})}
        >{UpDateInscribed && data.Inscribed.name}</TextField>
        <br></br>
        <br></br>
        <label style={{ color: "red" }}>{myerror.errorAge}</label>
        <br></br>
        <br></br>
        <TextField
          type=""
          label="*גיל"
          onChange={(e) => valiA(e.target)}
          error={myerror.errorAge}
        > {UpDateInscribed && data.Inscribed.age}</TextField>
        <label style={{ color: "red" }}>{myerror.errorMin}</label>
        <label style={{ color: "red" }}>{myerror.errorPun}</label>
        <TextField
          sx={{
            paddingRight: "5%"
          }}
          label="*טלפון"
          onChange={(e) => valiPun(e.target)}
          error={myerror.errorPun}
        > {UpDateInscribed && data.Inscribed.age}</TextField>
        <br></br>
        <br></br>
        <InputLabel id="demo-simple-select-label">מין הנרשם *</InputLabel>
        <Select
          labelId="demo-simple-select-label"
          id="demo-simple-select"
          value={select}
          label="sortStudent"
          style={{ width: "18%" }}
          error={myerror.errorMin}
          onChange={handleChange}>
          {
            selected && selected.length > 0
            && selected?.map(p => <MenuItem value={p}>{p}</MenuItem>)
          }
          {UpDateInscribed && data.Inscribed.min}
        </Select>
        <br></br>
        <br></br>
        <ToggleButton
          style={{ color: "blue" }}
          onClick={nologin}
        > אשר</ToggleButton>
      </form>}
      {nofinish && <p style={{ color: "red" }}>יש לסיים למלא את הפרטים הניצרכים כנדרש</p>}
    {/* {continu&&<ShowTest props={data}></ShowTest>} */}
    </div>
  </>)


}