import { useState } from "react"
import { NewCourse } from "./NewCourse"
import { SubjectOutlined } from "@mui/icons-material"
import { InputLabel, MenuItem, Select, TextField, ToggleButton } from "@mui/material"
import { FormControl } from "@mui/material"
import { NewMenager } from "./NewMenager"
import { Link } from "react-router-dom"

export const NewSubject = () => {
  const [UpDateSubject,setUpDateSubject]=useState(false);
  const [finishP,setFinishP]=useState(false);
  const [finishN,setFinishN]=useState(false);
  const [finishM,setFinishM]=useState(false);
  const [finishL,setFinishL]=useState(false);
  const [finishC,setFinishC]=useState(false);
  const [myerror,setMyError]=useState({errorName:"",errorMin:"",errorLoungth:0,errorCity:"",errorPun:""})
  const selected = ["boy", "girl"];
  const [fmcourse, setfmcourc] = useState(false)
  const [mnager, setMnager] = useState(false)
  const [select, setSelect] = useState("")
  const errors={};
  const handleChange = (e) => {
    setSelect(e.target.value)
  }
  const valiC = (values) => {
    if(!values.value)
    {
      errors.city = 'Required';
       setFinishC(false)
    }    
    else
    {
      setMyError({ ...myerror, errorCity: errors.city })
      setFinishC(true)
    }       
  }
  const valiL = (values) => {
    if(!values.value)
    {
      errors.loungth = 'Required';
      setFinishL(false)
    }    
    else
    {
      setMyError({ ...myerror, errorLoungth: errors.loungth })
      setFinishL(true)
    }       
  }
  const valiM= (values) => {
    if(!values.value)
    {
      errors.min = 'Required';
       setFinishM(false)
    }    
    else
    {
      setMyError({ ...myerror, errorMin: errors.min })
      setFinishM(true)
    }       
  }
  const valiN = (values) => {
    if(!values.value)
    {
      errors.name = 'Required';
       setFinishN(false)
    }    
    else
    {
      setMyError({ ...myerror, errorName: errors.name })
      setFinishN(true)
    }       
  }

    const valiPunMen = (values) => {   
      if (!values.value) {
          errors.pun = 'Required';
          setFinishP(false);
      } else if (!/^[0-9]\w{8,9}$/i.test(values.value)) {
          errors.pun = 'Pun isnt ok,fix';
          setFinishP(false);
      }
      setMyError({ ...myerror, errorPun: errors.pun })
      setFinishP(true);
  };
  
  return (<div style={{ paddingLeft: "650px" }}>
    <div id="newSubject">
      <p>new subject component</p>

      {/* <AccountCircle style={{width:"10%",height:"15%"}}></AccountCircle> */}
      {!fmcourse && <h1>טופס מקצוע</h1>}
      {!fmcourse && <SubjectOutlined style={{ width: "10%", height: "15%" }}></SubjectOutlined>}
      {!fmcourse &&
        //<FormControl fullWidth>           
        <form id="newSubject">
           {/* {UpDateSubject&&<label>{data.sortStodent}</label>} */}
          <TextField
            type="text"
            label="שם מקצוע"
            onChange={(e)=>valiN(e.target)}
            error={myerror.errorName}
          > {/* {UpDateSubject&&data.name} */}</TextField>
          <br></br>
          <br></br>
          <InputLabel id="demo-simple-select-label">מין הנרשמים </InputLabel>
          <Select
            labelId="demo-simple-select-label"
            id="demo-simple-select"
            value={select}
            label="sortStudent"
            style={{ width: "18%" }}       
            onChange={handleChange}>
              {/* &&(e)=>valiM(e.target) */}
            {
              selected && selected.length > 0
              && selected.map(p => <MenuItem value={p}>{p}</MenuItem>)
            }
            {/* {UpDateSubject&&data.sortStodent} */}
          </Select>
          <br></br>
          <br></br>
          <TextField
            type="text"
            label="מחיר "
          > {/* {UpDateSubject&&data.price} */}</TextField>
          <br></br>
          <br></br>
          <TextField
            type="text"
            label="מקום פעילות"
          > {/* {UpDateSubject&&data.plec} */}</TextField>
          <br></br>
          <br></br>
          <TextField
            type="text"
            label="עיר "
            onChange={(e)=>valiC(e.target)}
            error={myerror.errorCity}
          > {/* {UpDateSubject&&data.city} */}</TextField>

          <br></br>
          <br></br>
          <TextField
            type="text"
            label="קובץ מבחן"
          > {/* {UpDateSubject&&data.test} */}</TextField>

          <br></br>
          <br></br>
          <TextField
            type="text"
            label="אורך שנות הלימוד"
            onChange={(e)=>valiL(e.target)}
            error={myerror.errorLoungth}
          > {/* {UpDateSubject&&data.longth} */}</TextField>

          <br></br>
          <br></br>
          <TextField
            type="text"
            label="שם איש קשר"
          > {/* {UpDateSubject&&data.namemen} */}</TextField>

          <br></br>
          <br></br>
          <TextField
            type="text"
            label="טלפון איש קשר"
            onChange={(e)=>valiPunMen(e.target)}          
            error={errors.errorPun}
          > {/* {UpDateSubject&&data.punmen} */}</TextField>

          <br></br>
          <br></br>
          <TextField
            type="text"
            label="מספר משתתפים מקסימלי"
          > {/* {UpDateSubject&&data.numincrebed} */}</TextField>

          <br></br>
          <br></br>
          <ToggleButton
          style={{color:"blue"}}
          type="submit"
          onClick={() => {
            setfmcourc(true);
         }}>הוסף מקצוע</ToggleButton>
          <ToggleButton
          style={{color:"blue"}}
          type="submit"
          onClick={() => {
            setMnager(true);
         }}> דלג לשמירה</ToggleButton>                

        </form>}
      {/* <ul>
        <li><Link id="b" to={"NewMenager"}><NewMenager />דלג לשמירה</Link> </li>
        <li><Link id="b" to={"/NewCourse"}><NewCourse />הוסף מקצוע</Link></li>
      </ul> */}


    {mnager&&<NewMenager/>}
    {fmcourse&&<NewCourse/>}

    </div>

  </div>)
}



