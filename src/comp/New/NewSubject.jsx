import { useEffect, useState } from "react"
import { NewCourse } from "./NewCourse"
import { SubjectOutlined } from "@mui/icons-material"
import { InputLabel, MenuItem, Select, TextField, ToggleButton } from "@mui/material"
import { NewMenager } from "./NewMenager"
import { stayl } from "../../comp/stayl.css"
import axios from "axios"

export const NewSubject = () => {
  const [UpDateSubject, setUpDateSubject] = useState(false);
  const selected = ["boy", "girl"];
  const [fmcourse, setfmcourc] = useState(false)
  const [mnager, setMnager] = useState(false)
  const [select, setSelect] = useState("")
  const [mydata, setmydata] = useState({})
  const [myerror, setMyError] = useState({})
  const handleChange = (e) => {
    setSelect(e.target.value)
    setItemSubject({...itemSubject,sortStudents:e.target.value}) ;
  }
  const valiC = (values) => {
    if (!values.target.value)
      setMyError({ ...myerror, errorCity: "Required" })
    else {
      setMyError({ ...myerror, errorCity: "" })
      setItemSubject({...itemSubject,city:values.target.value}) ;
    }
  }
  const valiL = (values) => {
    
    if (!values.target.value)
      setMyError({ ...myerror, errorLoungth: "Required" })
    else {
      setMyError({ ...myerror, errorLoungth: "" })
      setItemSubject({...itemSubject,lengthOf:values.target.value}) ;
    }
  }
  const valiS = (values) => {
    if (!values.target.value)
      setMyError({ ...myerror, errorSort: "Required" })
    else {
      setMyError({ ...myerror, errorSort: "" })
      setItemSubject({...itemSubject,sortStudents:values.target.value}) ;
    }
  }
  const valiN = (values) => {
    if (!values.target.value)
      setMyError({ ...myerror, errorName: "Required" })
    else {
      setMyError({ ...myerror, errorName: "" })
      setItemSubject({...itemSubject,subjectName:values.target.value}) ;
    }
  }
  const valiPunMen = (values) => {
    if (!values.target.value)
      setMyError({ ...myerror, errorPun: "Required" })
    else if (!/^[0-9]\w{8,9}$/i.test(values.target.value)) 
    {
      setMyError({ ...myerror, errorPun: "Pun isnt ok,fix" });
      setItemSubject({...itemSubject,contactManPhone:values.target.value}) ;
    }
    else setMyError({ ...myerror, errorPun: "" });
  };
  const vluePric=(e)=>{
      setItemSubject({...itemSubject,price:e.target.value}) ;
  }
  const vluePlice=(e)=>{
    setItemSubject({...itemSubject,place:e.target.value}) ;
}
const valinumin=(e)=>{
    setItemSubject({...itemSubject,maxNumInscribed:e.target.value}) ;
}
const valinamemen=(e)=>{
    setItemSubject({...itemSubject,contactMan:e.target.value}) ;
}
  const [itemSubject,setItemSubject] =useState( 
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
      "sGivenCourse": null 
  })
  const erors=()=>{
    setMyError({ ...myerror, errorPun: " " });
    setMyError({ ...myerror, errorName: " " });
    setMyError({ ...myerror, errorMin: " " });
    setMyError({ ...myerror, errorLoungth: " " });
    setMyError({ ...myerror, errorCity: " " });
  }
const pustSubject=async()=>{
  debugger
  axios.get(`https://localhost:7061/api/SubjectControler/PostSubject`,itemSubject)
  .then(res => {
      const myData = res.data
      setmydata({ myData })
      console.log(mydata)
      setfmcourc(true);
  })
}
useEffect(() => { erors() }, [])

  return (<div style={{ paddingLeft: "650px" }}>
    <div id="newSubject">
      {/* <AccountCircle style={{width:"10%",height:"15%"}}></AccountCircle> */}
      {!fmcourse && <h1>טופס מקצוע</h1>}
      {!fmcourse && <SubjectOutlined style={{ width: "10%", height: "15%" }}></SubjectOutlined>}
      {!fmcourse &&
        //<FormControl fullWidth>           
        <form id="newSubject">
          {/* {UpDateSubject&&<label>{data.sortStodent}</label>} */}
          {myerror.errorName && <label>{myerror.errorName}</label>}
          <TextField
            type="text"
            label="שם מקצוע"
            onChange={(e) => valiN(e)}
            error={myerror.errorName}
          > {/* {UpDateSubject&&data.name} */}</TextField>
          <br></br>
          <br></br>
          {myerror?.errorMin&& <label id="lablError">{myerror.errorMin}</label>}
          <InputLabel id="demo-simple-select-label">מין הנרשמים </InputLabel>
          <Select
            labelId="demo-simple-select-label"
            id="demo-simple-select"
            value={select}
            label="sortStudent"
            style={{ width: "18%" }}
            onChange={handleChange}>
            {/* &&(e)=>valiS(e) */}
            {
              selected && selected.length > 0
              && selected.map(p => <MenuItem value={p}>{p}</MenuItem>)
            }
            {/* {UpDateSubject&&data.sortStodent} */}
          </Select>
          <br></br>
          <br></br>
          <TextField
            type="number"
            label="מחיר "
            onChange={(e)=>vluePric(e)}
          > {/* {UpDateSubject&&data.price} */}</TextField>
          <br></br>
          <br></br>
          <TextField
            type="text"
            label="מקום פעילות"
            value={itemSubject.place}
            onChange={(e)=>vluePlice(e)}
          > {/* {UpDateSubject&&data.plec} */}</TextField>
          <br></br>
          <br></br>
          {myerror?.errorCity && <label id="lablError">{myerror.errorCity}</label>}
          <TextField
            type="text"
            label="עיר "
            onChange={(e) => valiC(e)}
            error={myerror.errorCity}
          > {/* {UpDateSubject&&data.city} */}</TextField>

          <br></br>
          <br></br>
          <TextField
            type="text"
            label="קובץ מבחן"
            value={itemSubject.tests}
          > {/* {UpDateSubject&&data.test} */}</TextField>

          <br></br>
          <br></br>
          {!myerror?.errorLoungth && <label id="lablError">{myerror.errorLoungth}</label>}
          <TextField
            type="text"
            label="אורך שנות הלימוד"
            onChange={(e) => valiL(e)}
            error={myerror.errorLoungth}
          > {/* {UpDateSubject&&data.longth} */}</TextField>

          <br></br>
          <br></br>
          <TextField
            type="text"
            label="שם איש קשר"
            value={itemSubject.contactMan}
             onChange={(e) => valinamemen(e)}
          > {/* {UpDateSubject&&data.namemen} */}</TextField>

          <br></br>
          <br></br>
          {myerror?.errorPun && <label id="lablError">{myerror.errorPun}</label>}
          <TextField
            type="text"
            label="טלפון איש קשר"
            onChange={(e) => valiPunMen(e)}
            error={myerror.errorPun}
          > {/* {UpDateSubject&&data.punmen} */}</TextField>

          <br></br>
          <br></br>
          <TextField
            type="text"
            label="מספר משתתפים מקסימלי"
            value={itemSubject.maxNumInscribed}
             onChange={(e) => valinumin(e)}
          > {/* {UpDateSubject&&data.numincrebed} */}</TextField>

          <br></br>
          <br></br>
         {/* {myerror.errorPun=""&&  */}
          <ToggleButton
            style={{ color: "blue" }}
            type="submit"    
            onClick={() => 
              pustSubject()            
            }>הוסף מקצוע</ToggleButton>
          <ToggleButton
            style={{ color: "blue" }}
            type="submit"
            onClick={() => {
              pustSubject();
            }}>דלג לשמירה</ToggleButton>

        </form>}
      {/* <ul>
        <li><Link id="b" to={"NewMenager"}><NewMenager />דלג לשמירה</Link> </li>
        <li><Link id="b" to={"/NewCourse"}><NewCourse />הוסף מקצוע</Link></li>
      </ul> */}


      {/* {mnager && <NewMenager />}
      {fmcourse && <NewCourse />} */}

    </div>

  </div>)
}



