import { useEffect, useState } from "react"
import { NewCourse } from "./NewCourse"
import { SubjectOutlined } from "@mui/icons-material"
import { InputLabel, MenuItem, Select, TextField, ToggleButton } from "@mui/material"
import { NewMenager } from "./NewMenager"
import { stayl } from "../../comp/stayl.css"
import axios from "axios"
import { PustSubject } from "../../utils/subjects"
import { useSelector } from "react-redux"

export const NewSubject = ({ props }) => {
  debugger
  const allCategury = useSelector(s => s.subjects.sivogs.categries)
  const [UpDateSubject, setUpDateSubject] = useState(false);
  ifUpdate();
 
  function ifUpdate() {
    if (props != null&&!UpDateSubject)    
      setUpDateSubject(true)             
  }
  const selected = ["נשים", "גברים","נשים/גברים"];
  const [fmcourse, setfmcourc] = useState(false)
  const [finish, setFinish] = useState(false)
  const [other, setother] = useState(false)
  const [mnager, setMnager] = useState(false)
  const [select, setSelect] = useState("")
  const [myerror, setMyError] = useState({ errorCategory: "", errorName: "", errorCity: "", errorLoungth: "", errorPun: "", errorMin: "" })
  // if(!UpDateSubject)
      // setMyError({ errorCategory: " ", errorName: " ", errorCity: " ", errorLoungth: " ", errorPun: " ", errorMin: " " })
  const [ok, setOk] = useState()
  const [result, setresult] = useState();
  
  function okfunc() {
    debugger
    if (myerror.errorName == '' &&
      myerror.errorCity == '' &&
      myerror.errorLoungth == '' &&
      myerror.errorPun == '' &&
      myerror.errorMin == '') 
      {
        setOk(true);
        return true;
      }
  }

  async function nologin() { 
    if(okfunc())
    {
      setresult(await PustSubject(itemSubject))
      if (result > 0)
      {
        setFinish(true);
      }    
    }
    else setFinish(false);
  }
  const handleChangeCaterogy = (e) => {
    debugger
    if(e.target.value=="אחר")
    { 
       setother(true)    
    }
    setSelect(e.target.value)
    setMyError({ ...myerror, errorCategory: '' })
    setItemSubject({ ...itemSubject, categury: e.target.value });
  }
  const handleChange = (e) => {
    setSelect(e.target.value)
    setMyError({ ...myerror, errorMin: '' })
    setItemSubject({ ...itemSubject, sortStudents: e.target.value });
    okfunc()
  }
  const valiC = (values) => {
    if (!values.target.value)
      setMyError({ ...myerror, errorCity: "Required" })
    else {
      setMyError({ ...myerror, errorCity: '' })
      setItemSubject({ ...itemSubject, city: values.target.value });   
    }
    okfunc()
  }
  const valiL = (values) => {
    if (!values.target.value)
      setMyError({ ...myerror, errorLoungth: "Required" })
    else if (!/[0-9]$/i.test(values.target.value))
      setMyError({ ...myerror, errorLoungth: "isnt ok,fix" })
    else {
      setMyError({ ...myerror, errorLoungth: '' })
      setItemSubject({ ...itemSubject, lengthOf: values.target.value });  
    }
    okfunc()
  }
  const valiN = (val) => {
    if (!val)
      setMyError({ ...myerror, errorName: "Required" })
    else {
      setMyError({ ...myerror, errorName: '' })
      setItemSubject({ ...itemSubject, subjectName: val });
    } 
    okfunc()
  }
  const valiPunMen = (values) => {
    if (!values.target.value)
      setMyError({ ...myerror, errorPun: "Required" })
    else if (!/^[0-9]\w{8,9}$/i.test(values.target.value)) {
      setMyError({ ...myerror, errorPun: "Pun isnt ok,fix" });
      setItemSubject({ ...itemSubject, contactManPhone: values.target.value });
    }
    else {
      setMyError({ ...myerror, errorPun: '' }); 
    } 
    okfunc()
  };
  const vluePric = (e) => {
    setItemSubject({ ...itemSubject, price: e.target.value });
  }
  const vluePlice = (e) => {
    setItemSubject({ ...itemSubject, place: e.target.value });
  }
  const valinumin = (e) => {
    setMyError({ ...myerror, errorMin: '' })
    setItemSubject({ ...itemSubject, maxNumInscribed: e.target.value });
    okfunc()
  }
  const valinamemen = (e) => {
    setItemSubject({ ...itemSubject, contactMan: e.target.value });
  }
  const [itemSubject, setItemSubject] = useState(
    {

      "codeSubject": 0,
      "subjectName": null,
      "sortStudents": null,
      "price": 0,
      "place": null,
      "city": null,
      "tests": null,
      "lengthOf": 0,
      "contactMan": null,
      "contactManPhone": null,
      "maxNumInscribed": 0,
      "numInscribed": null,
      "categury": "null",
      "sCourses": [],
      "sInscribed": [],
      "sGivenCourse": []
    })


  return (<div style={{ paddingLeft: "650px" }}>

    <div id="newSubject">
      {!fmcourse &&
      !finish&&!ok&&<form id="newSubject">
          <h1>טופס מקצוע<SubjectOutlined style={{ width: "10%", height: "15%" }}></SubjectOutlined></h1>
          {UpDateSubject && <label>קוד {props.codeSubject}</label>}
          <br></br>
          {myerror?.errorName && <label>{myerror?.errorName}</label>}
          <TextField
            type="text"
            label="שם מקצוע"
            onChange={(e) =>{
              debugger
              valiN(e.target.value)
            } }
            error={myerror?.errorName}
            value={itemSubject.subjectName||UpDateSubject&& props.subjectName }
          ></TextField>
          <br></br>
          <br></br>
          {myerror?.errorMin && <label id="lablError">{myerror?.errorMin}</label>}
          <InputLabel id="demo-simple-select-label">מין הנרשמים *</InputLabel>
          <Select
            labelId="demo-simple-select-label"
            id="demo-simple-select"
            value={select||(UpDateSubject && props.sortStudents)}
            label="sortStudent"
            style={{ width: "18%" }}
            onChange={handleChange}>
            {
              selected && selected.length > 0
              && selected?.map(p => <MenuItem value={p}>{p}</MenuItem>)
            }
          </Select>
          <br></br>
          <br></br>
          <TextField
            type="number"
            label="מחיר "
            onChange={(e) => vluePric(e)}
            value={itemSubject.price||UpDateSubject&& props.price}
          ></TextField>
          <br></br>
          <br></br>
          <TextField
            type="text"
            label="מקום פעילות"
            value={itemSubject.place||UpDateSubject&& props.place}
            onChange={(e) => vluePlice(e)}     
          ></TextField>
          <br></br>
          <br></br>
          {myerror?.errorCity && <label id="lablError">{myerror?.errorCity}</label>}
          <TextField
            type="text"
            label="עיר "
            onChange={(e) => valiC(e)}
            error={myerror?.errorCity}
            value={itemSubject.city||UpDateSubject&& props.city}
          ></TextField>

          <br></br>
          <br></br>
          {/* <TextField
            type="text"
            label="קובץ מבחן"
            value={itemSubject.tests||UpDateSubject ? props.tests:""}
          ></TextField> */}
          <InputLabel id="demo-simple-select-label">קטגוריה*</InputLabel>
          {!other?<Select
            labelId="demo-simple-select-label"
            id="demo-simple-select"
            value={select||(UpDateSubject &&( props.categury=="null"?"":props.categury))}
            label="kategory"
            style={{ width: "18%" }}
            onChange={handleChangeCaterogy}>
            {
              allCategury
              && allCategury.map(p =>         
                <MenuItem value={p}>{p}</MenuItem>
              )
            }
            <MenuItem value={"אחר"}>אחר</MenuItem>
          </Select>:<TextField
            onChange={handleChangeCaterogy}>
          </TextField>}

          <br></br>
          <br></br>
          {!myerror?.errorLoungth && <label id="lablError">{myerror?.errorLoungth}</label>}
          <TextField
            type="text"
            label="אורך שנות הלימוד"
            onChange={(e) => valiL(e)}
            error={myerror?.errorLoungth}
            value={itemSubject.lengthOf||UpDateSubject&& props.lengthOf}
           > 
            {UpDateSubject && props.lengthOf}  
          </TextField>

          <br></br>
          <br></br>
          <TextField
            type="text"
            label="שם איש קשר"
            value={itemSubject.contactMan||UpDateSubject && props.contactMan}
            onChange={(e) => valinamemen(e)}
          ></TextField>

          <br></br>
          <br></br>
          {myerror?.errorPun && <label id="lablError">{myerror.errorPun}</label>}
          <TextField
            type="text"
            label="טלפון איש קשר"
            onChange={(e) => valiPunMen(e)}
            error={myerror?.errorPun}
            value={itemSubject.contactManPhone||UpDateSubject&&props.contactManPhone}
          ></TextField>

          <br></br>
          <br></br>
          <TextField
            type="text"
            label="מספר משתתפים מקסימלי"
            value={itemSubject.maxNumInscribed||UpDateSubject && props.maxNumInscribed}
            onChange={(e) => valinumin(e)}
          ></TextField>

          <br></br>
          <br></br>
          {/* {myerror.errorPun=""&&  */}
          <ToggleButton
            style={{ color: "blue" }}
            onClick={() => {
              nologin()
              setfmcourc(true)
            }
            }>הוסף קורס</ToggleButton>
          <ToggleButton
            style={{ color: "blue" }}
            onClick={() => {
              nologin()
              setMnager(true)
            }
            }>הוסף פרטי מנהל</ToggleButton>
          <ToggleButton
            style={{ color: "blue" }}
            onClick={nologin}
          >דלג לשמירה</ToggleButton>

        </form>}
      {!finish &&!ok&& <p style={{ color: "red" }}>יש לסיים למלא את הפרטים הניצרכים כנדרש</p>}
      {fmcourse && finish && <NewCourse data={result} />}
      {!(result > 0)&&finish  && <p>הוכנסו נתונים שגוים😢</p>}

      {mnager &&ok&& <NewMenager />}
      {fmcourse &&ok&& <NewCourse />}

    </div>

  </div>)
}



