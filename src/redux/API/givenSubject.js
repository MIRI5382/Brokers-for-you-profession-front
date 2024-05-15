import axios from "axios";
import {BASE_URL} from"../../utils/baseURL"
const menager_URL=`${BASE_URL}/GivensubjectControler`;

export const PustMenager = async (itemMenager) => {
    debugger
    console.log(itemMenager)
    axios.post(`${menager_URL}/Post`, itemMenager)
        .then(res => {
            const myData = res.data
            if(myData!=0)
               alert(" נרשמת בהצלחה ,בקוד "+myData)
            else alert("נסה שוב😥, יש בעיה בנתונים") 
            return myData;
        })
}