import { useState } from "react"
import { NewTime } from "./NewTime"
import { Button, InputLabel, Select, TextField } from "@mui/material"
import { CheckBox, LibraryBooks } from "@mui/icons-material"
import { MenuItem } from "@mui/material"
import { ToggleButton } from "@mui/material"
export const NewCourse = () => {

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
            {!time && <LibraryBooks style={{ width: "8%", height: "12%" }}></LibraryBooks>}
            {!time && (!agen || agen) && <form component="form" >
                <TextField
                    type="text"
                    label="שם קורס"
                ></TextField>
                <br></br>
                <br></br>
                <TextField
                    type="date"
                    label="תאריך התחלה קרוב"
                ></TextField>
                <br></br>
                <br></br>
                <TextField
                    type="date"
                    label="תאריך סיום קרוב"
                ></TextField>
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
                </Select>

                <br></br>
                <br></br>
                <InputLabel id="demo-simple-select-label">סוג הפעלת הקורס</InputLabel>
                <Select
                    labelId="demo-simple-select-label"
                    id="demo-simple-select"
                    value={selectSort}
                    label="Sort"
                    style={{ width: "30%" }}
                    onChange={handleChangeL}
                >
                    {selectedL && selectedL.length > 0 &&
                        selectedL.map(p => <MenuItem value={p}>{p}</MenuItem>)
                    }
                </Select>
                <br></br>
                <br></br>
                {/* <Button 
           type="submit" 
           onChange={()=>{
            setTime(true);
           }}
            variant="contained" >
        Login
      </Button> */}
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
            {time && <NewTime />}
        </div>
    </>)
}
