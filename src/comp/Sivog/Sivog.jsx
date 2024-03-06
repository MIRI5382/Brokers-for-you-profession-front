import { Margin, Merge, Search } from "@mui/icons-material";
import { Box, Button, InputLabel, MenuItem, Modal, Select, ToggleButton } from "@mui/material";
import { useEffect, useState } from "react";


export const Sivog = ({ showModal, onToggle }) => {
    const [data, setData] = useState(null)
    const [dataAll, setDataAll] = useState(null)
    const [selectCtegury, setSelectCtegury] = useState("")
    const [selectMin, setSelectMin] = useState("")
    const [selectCity, setSelectCity] = useState("")
    const min = ["בת", "בן"]
    const handleChangeCity = (e) => {
        setSelectCity(e.target.value)
    }
    const handleChangeMin = (e) => {
        setSelectMin(e.target.value)
    }
    const handleChangeCtegury = (e) => {
        setSelectCtegury(e.target.value)
    }
    const serviceURL = `https://localhost:7061/api/SubjectControler/GetAllSubject`
    const serviceURLBySivog = ` 'https://localhost:7061/api/SubjectControler/GetBySivog'`
    const givBySivog = async () => {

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
            .then((dataAll) => {
                setDataAll(dataAll)
            })
            .catch((e) => console.log(e))
    }
    useEffect(() => { getAllSubject() }, [])
    //const IntroModal = ({ showModal, onToggle }) => {
    return (<div style={{ paddingLeft: "850px" }}>


        <Box
            sx={{
                position: "absolute",
                top: "50%",
                left: "50%",
                transform: "translate(-50%, -50%)",
                width: "90%",
                margin: "auto",
                maxWidth: 450,
                bgcolor: "#ffffff",
                outline: "none",
                borderRadius: 3,
                minHeight: 150,
                p: 3,
                textAlign: "justify",
                boxShadow: `5px 5px 10px #67787f, -5px -5px 10px #637c66`,
            }}
        >
            <form id="f">

                <InputLabel id="demo-simple-select-label">עיר</InputLabel>
                <Select
                    labelId="demo-simple-select-label"
                    id="demo-simple-select"
                    value={selectCity}
                    label="categury"
                    style={{ width: "30%" }}
                    onChange={handleChangeCity}>
                    {
                        dataAll && dataAll.length > 0 &&
                        dataAll.map(p => <MenuItem value={p}>{p.city}</MenuItem>)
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
                    style={{ width: "30%" }}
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
                    style={{ width: "30%" }}
                    onChange={handleChangeCtegury}
                >
                    {
                        dataAll && dataAll.length > 0 &&
                        dataAll.map(p => <MenuItem value={p}>{p.categury}</MenuItem>)
                    }
                </Select>
                <br></br><br></br>
                <ToggleButton
                    style={{ color: "blue" }}
                    type="submit"
                    onClick={givBySivog()}
                >חפש<Search></Search></ToggleButton>
            </form>
        </Box>

        {
            data && (data.length > 0 ?
                data.map(p => <Button>{p}</Button>)
                :<div>
            <h1>לא נמצא מקצוע הכולל את כל הסינונים המבוקשים ,😪</h1>
            <h1>ניתן לחפש ע"י פרמטרים שונים </h1>
            <h1>או להמתין שתתעדכן  המערכת במקצוע מבוקש</h1></div>)

        }

    </div>)
}
export default Sivog;