import axios from "axios";
import { BASE_URL } from "../../utils/baseURL"
const cours_URL = `${BASE_URL}/CoursControler`;
//  https://localhost:7061/api/CoursControler/PostCours 


export const PustCours = async (itemCours) => {
    debugger
    console.log(itemCours)
    let myData
    try {
        myData = await axios.post(`${cours_URL}/PostCours`, itemCours)
        console.log("PustCours " +myData)
        if (myData != 0)
            alert(" הקורס נשמר בהצלחה ,בקוד " + myData)
        else alert("נסה שוב😥, יש בעיה בנתונים")
    } catch (e) { alert("נסה שוב😥, יש בעיה בנתונים") }
    return myData;
}
export const putCors = async (itemCours) => {
    debugger
    console.log(itemCours)
    try {
        const myData = await axios.put(`${cours_URL}/PutCours`,  itemCours )
        if (myData.data)
            alert(" השינוים נשמרו בהצלחה ")
        else alert("נסה שוב😥, יש בעיה בנתונים")
        return myData
    } catch (e) {
        alert("נסה שוב😥, יש בעיה בגישה")
    }
}
export const deletCors = async (itemCours) => {
    debugger
    console.log(itemCours)
    try {
        const myData = await axios.delete(`${cours_URL}/DeleteOne`, { data: itemCours })
        if (myData.data)
            alert(" השינוים נשמרו בהצלחה ")
        else alert("נסה שוב😥, יש בעיה בנתונים")
        return myData.data
    } catch (e) {
        alert("נסה שוב😥, יש בעיה בגישה")
    }
}

export const deletAllCors = async (itemCours) => {
    debugger
    console.log(itemCours)
    try {
        const myData = await axios.delete(`${cours_URL}/DeleteAll`, { data: itemCours })
        if (myData.data)
            alert(" השינוים נשמרו בהצלחה ")
        else alert("נסה שוב😥, יש בעיה בנתונים")
        return myData.data
    } catch (e) {
        alert("נסה שוב😥, יש בעיה בגישה")
    }
}
