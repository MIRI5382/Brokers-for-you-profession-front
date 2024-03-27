import { useState } from "react"
import { NewTime } from "./NewTime"
import { Button, InputLabel, Select, TextField } from "@mui/material"
import { CheckBox, LibraryBooks } from "@mui/icons-material"
import { MenuItem } from "@mui/material"
import { ToggleButton } from "@mui/material"
import { Link } from "react-router-dom"
export const NewCourse = () => {
    const [UpDateCours,setUpDateCours]=useState(false);
    const [myerror,setMyError]=useState({errorName:"",errorStart:"",errorEnd:"",errorSor:""});
    const [finishN,setFinishN]=useState(false);
    const [finishS,setFinishS]=useState(false);
    const [finishE,setFinishE]=useState(false);
    const [finishSort,setFinishSort]=useState(false);
    const errors={};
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
      const valiS = (values) => {
        if(!values.value)
        {
          errors.start = 'Required';
           setFinishS(false)
        }    
        else
        {
          setMyError({ ...myerror, errorStart: errors.start })
          setFinishS(true)
        }       
      }
      const valiE = (values) => {
        if(!values.value)
        {
          errors.end = 'Required';
           setFinishE(false)
        }    
        else
        {
          setMyError({ ...myerror, errorEnd: errors.end })
          setFinishE(true)
        }       
      }

      const valiSort = (values) => {
        if(!values.value)
        {
          errors.sort = 'Required';
           setFinishS(false)
        }    
        else
        {
          setMyError({ ...myerror, errorSor: errors.sort })
          setFinishS(true)
        }       
      }

    let selectedL = ["פרונטלי", "דגטלי"]
    let selectedS = ["בסיסיית", "בינונית", "גבוה"]
    const [time, setTime] = useState(false)
    const [agen, setAgen] = useState(false)
    const [selectSort, setSelectSort] = useState("")
    const [selectedAge, setSelectedAge] = useState("")

    const handleChangeL = (e) => {
        setSelectSort(e.target.value)
    }
    const handleChange = (e) => {
        setSelectedAge(e.target.value)
    }

    return (<>
        <div style={{border:"2%",borderRadius:"4%",borderColor:"black"}}>
            <p>new course component!!!!!</p>
            {!time &&<h1>טופס קורס</h1> }
            {!time && <LibraryBooks style={{ width: "8%", height: "12%" }}></LibraryBooks>}
            {!time && (!agen || agen) && <form component="form" >
            <label style={{color:"red"}}>{myerror.errorName}</label>
                <TextField
                    type="text"
                    label="שם קורס"
                    onChange={(e) => valiN(e.target)}
                    error={myerror.errorName}
                >{/* {UpDateCours&&data.courc.name} */}</TextField>
                <br></br>
                <br></br>
                <label style={{color:"red"}}>{myerror.errorStart}</label>
                <TextField
                    type="date"
                    label="תאריך התחלה קרוב"
                    onChange={(e) => valiS(e.target)}
                    error={myerror.errorStart}
                >{/* {UpDateCours&&data.courc.startdata} */}</TextField>
                
                <br></br>
                <br></br>
                <label style={{color:"red"}}>{myerror.errorEnd}</label>
                <TextField
                    type="date"
                    label="תאריך סיום קרוב"
                    onChange={(e) => valiE(e.target)}
                    error={myerror.errorEnd}
                >{/* {UpDateCours&&data.courc.enddata} */}</TextField>
                <br></br>
                <br></br>
                <InputLabel id="demo-simple-select-label">רמה</InputLabel>
                <Select
                    // labelId="demo-simple-select-label"
                    // id="demo-simple-select"
                    value={selectedAge}
                    label="Lavel"
                    style={{ width: "30%" }}
                    onChange={handleChange}         >
                    {
                        selectedS && selectedS.length > 0
                        && selectedS.map(p => <MenuItem value={p}>{p}</MenuItem>)
                    }
                    {/* {UpDateCours&&data.courc.lavel} */}
                </Select>

                <br></br>
                <br></br>
                <label style={{color:"red"}}>{myerror.errorSor}</label>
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
                    {/* {UpDateCours&&data.courc.sort} */}
                </Select>
                <br></br>
                <br></br>
                <Button 
           type="submit" 
           onChange={()=>{
            setTime(true);
           }}
            variant="contained" >
        Login
      </Button>
                <ToggleButton
                    style={{ color: "blue" }}
                    type="submit"
                    onChange={() => {
                        setTime(true);
                    }}>אשר ועבור</ToggleButton>
                <ToggleButton
                    style={{ color: "blue" }}
                    type="submit"
                    onChange={() => {
                        setAgen(true);
                    }}>אשר והוסף</ToggleButton>
            </form>}
            {/* <ul>                                         
               <li><Link id="b" to={""}>אשר והוסף<NewCourse></NewCourse></Link></li> 
               <li><Link id="b" to={"AddTime"}>אשר ועבור<NewTime /></Link></li>                  
            </ul> */}
            
            {agen && <NewCourse/>}
        </div>
    </>)
}
