import { Search } from "@mui/icons-material";
import { Box, Button, InputLabel, MenuItem, Modal, Select, ToggleButton } from "@mui/material";
import { useEffect, useState } from "react";
import { GetBySivog } from "../../utils/subjects";
import { useDispatch, useSelector } from "react-redux";
import { getAllSubject } from "../../redux/API/subjects";
import { TablShowItem } from "../tables/TablShowItem";
import "./Sivog.css"
import { TableSivog } from "../tables/TableSivog";
import { setIsGiveSubject } from "../../redux/slices/subjectsSlice";
import { useNavigate } from "react-router-dom";


export const Sivog = () => {
    debugger
    const dispatch = useDispatch();
    const sivogs = useSelector(s => s.subjects.sivogs)
    console.log(sivogs)
    const allSubjects = useSelector(s => s.subjects.subjects)
    const [subjectsToShow, setSubjectsToShow] = useState(allSubjects);
    const [selectCtegury, setSelectCtegury] = useState('')
    const [selectMin, setSelectMin] = useState('')
    const [selectCity, setSelectCity] = useState('');
    const [wasSivog, setWasSivog] = useState(false);
    const nevigat = useNavigate();
    const GetAllSubjectsBySivog = () => {
        debugger
        const newSubjectsToShow = allSubjects?.filter(s =>
            (selectCtegury == '' || s.categury == selectCtegury)
            && (selectMin == '' || s.sortStudents == selectMin)
            && (selectCity == '' || s.city == selectCity)
        )
        setSubjectsToShow(newSubjectsToShow);
        setWasSivog(true)
    }
    function otherRezult() {
        debugger
        let newSubjectsToShow = null
        if (selectCtegury != '') {
            newSubjectsToShow = allSubjects?.filter(s =>
                (selectCtegury == '' || s.categury == selectCtegury)
                && (selectMin == '' || s.sortStudents == selectMin))      
        }
        else if(selectCity != ''||newSubjectsToShow?.length==0){
            newSubjectsToShow = newSubjectsToShow?.filter(s =>
                (selectMin == '' || s.sortStudents == selectMin)
                && (selectCity == '' || s.city == selectCity))
        }
        if(newSubjectsToShow?.length==0){
            newSubjectsToShow=allSubjects
        }
        setSubjectsToShow(newSubjectsToShow);
        setWasSivog(true)
    }
    return (
        <div >
            {!wasSivog && <Box
                sx={{
                    position: "absolute",
                    top: "60%",
                    left: "50%",
                    transform: "translate(-50%, -50%)",
                    width: "35%",
                    maxWidth: 450,
                    borderRadius: 3,
                    alignContent: "center",
                    textAlign: "center",
                    alignItems: "center",
                    textAlign: "center",
                    p: 3,
                    boxShadow: ` 0px 0px 3px //#endregion `,
                }}
            >
                <form id="f">
                    <InputLabel id="demo-simple-select-label">עיר</InputLabel>
                    <Select
                        sx={{
                            width: "40px",
                            height: "10%"
                        }}
                        labelId="demo-simple-select-label"
                        id="demo-simple-select"
                        value={selectCity}
                        label="city"
                        style={{ width: "30%" }}
                        onChange={(e) => setSelectCity(e.target.value)}>
                        {sivogs && sivogs.cities &&
                            sivogs.cities.map
                                (p => <MenuItem value={p}>{p}</MenuItem>)}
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
                        onChange={(e) => { setSelectMin(e.target.value) }}
                    >
                        {
                            sivogs && sivogs.min.map(p => <MenuItem value={p}>{p}</MenuItem>)
                        }
                    </Select>

                    <InputLabel id="demo-simple-select-label">קטגוריה</InputLabel>
                    <Select
                        labelId="demo-simple-select-label"
                        id="demo-simple-select"
                        value={selectCtegury}
                        label="categury"
                        style={{ width: "30%" }}
                        onChange={(e) => { setSelectCtegury(e.target.value) }}>
                        {
                            sivogs.categries && sivogs.categries.map(p => <MenuItem value={p}>{p}</MenuItem>)
                        }
                    </Select>
                    <br></br><br></br>
                    <ToggleButton
                        style={{ color: "blue" }}
                        type="submit"
                        onClick={(e) => { e.preventDefault(); GetAllSubjectsBySivog() }}
                    >חפש<Search></Search>
                    </ToggleButton>

                </form>
            </Box>}
            <div>
                {
                    wasSivog && subjectsToShow && (subjectsToShow.length > 0 ?
                        nevigat("/TableSivog",{state:subjectsToShow})
                        : <Box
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
                                textAlign: "center",
                                color: "blue",
                                boxShadow: `5px 5px 10px #67787f, -5px -5px 10px #637c66`,
                            }}
                        >
                            <div>
                                <h4>לא נמצא מקצוע הכולל את כל הסינונים המבוקשים ,😪</h4>
                                <h7>ניתן לחפש ע"י פרמטרים שונים </h7>
                                <h7>או להמתין שתתעדכן  המערכת במקצוע מבוקש</h7>
                                <p></p>
                                <Button
                                    onClick={otherRezult}
                                    sx={{ backgroundColor: "blanchedalmond" }}
                                >לתוצאות קרובות </Button>
                            </div></Box>)}
            </div>
        </div>
    )
}
export default Sivog;
