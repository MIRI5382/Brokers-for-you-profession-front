import axios from "axios";
import {BASE_URL} from"../../utils/baseURL"
const cours_URL=`${BASE_URL}/CoursControler`;
//  https://localhost:7061/api/CoursControler/PostCours 


export const PustCours = async (itemCours) => {
    debugger
    console.log(itemCours)
    axios.post(`${cours_URL}/PostCours`, itemCours)
        .then(res => {
            const myData = res.data
            if(myData!=0)
              alert(" הקורס נשמר בהצלחה ,בקוד "+myData)
            else alert("נסה שוב😥, יש בעיה בנתונים") 
            return myData;
        })
}
export const DeletCours = async (itemCours) => {
    debugger
    console.log(itemCours)
    axios.delete(`${cours_URL}/PostCours`, itemCours)
        .then(res => {
            const myData = res.data
            if(myData!=0)
              alert(" הקורס נשמר בהצלחה ,בקוד "+myData)
            else alert("נסה שוב😥, יש בעיה בנתונים") 
            return myData;
        })
}