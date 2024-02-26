import { Margin, Merge, Search } from "@mui/icons-material";
import { Button, InputLabel, MenuItem, Select, ToggleButton } from "@mui/material";
import { useEffect, useState } from "react";


export const Sivog=()=>{
const [data, setData] = useState(null)
const [selectCtegury, setSelectCtegury] = useState("")
const [selectMin,setSelectMin]=useState("")
const [selectCity,setSelectCity]=useState("")
const min=["בת","בן"]
const handleChangeCity=(e)=>{
    setSelectCity(e.target.value)
}
const handleChangeMin=(e)=>{
    setSelectMin(e.target.value)
}
const handleChangeCtegury=(e)=>{
    setSelectCtegury(e.target.value)
}
const serviceURL = `https://localhost:7061/api/SubjectControler/GetAllSubject`
const serviceURLBySivog = `https://localhost:7061/api/SubjectControler/GetAllSubject`
const givBySivog=async () => {
    fetch(serviceURLBySivog)
    .then((response) => {    
        return response.json()
    })
    .then((data) => {
        setData(data)
    })
    .catch((e) => console.log(e))
}
const getAllSubject = async () => {
    fetch(serviceURL)
        .then((response) => {    
            return response.json()
        })
        .then((data) => {
            setData(data)
        })
        .catch((e) => console.log(e))
}
useEffect(() => { getAllSubject() }, [])
    return(<div style={{paddingLeft:"850px"}}>
    <form id="f">
       
    <InputLabel id="demo-simple-select-label">עיר</InputLabel>
           <Select
              labelId="demo-simple-select-label"
              id="demo-simple-select"
              value={selectCity}
              label="categury"
              style={{width:"30%"}}
              onChange={handleChangeCity}>
           {
              data&& data.length>0&&
              data.map(p=><MenuItem value={p}>{p.city}</MenuItem>)
           }
       </Select>                  
       <br></br>
       <br></br>
       <InputLabel id="demo-simple-select-label">מין</InputLabel>
           <Select
              labelId="demo-simple-select-label"
              id="demo-simple-select"
              value={selectMin}
              label="מין"
              style={{width:"30%"}}
              onChange={handleChangeMin}
            >
            {
               min && min.length > 0
               && min.map(p => <MenuItem value={p}>{p}</MenuItem>)
            }
           </Select>
           
     <InputLabel id="demo-simple-select-label">קטגוריה</InputLabel>
           <Select
              labelId="demo-simple-select-label"
              id="demo-simple-select"
              value={selectCtegury}
              label="categury"
              style={{width:"30%"}}
              onChange={handleChangeCtegury}
            >
           {
              data&& data.length>0&&
              data.map(p=><MenuItem value={p}>{p.categury}</MenuItem>)
           }
           </Select> 
       <br></br><br></br>
       <ToggleButton
           style={{color:"blue"}}
            type="submit"      
            onClick={givBySivog} 
       >חפש<Search></Search></ToggleButton>
    </form>
    

    </div>)
  }
  export default Sivog;