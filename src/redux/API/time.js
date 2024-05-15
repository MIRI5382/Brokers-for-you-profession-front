import axios from "axios";
import { BASE_URL } from "../../utils/baseURL";
const time_URL=`${BASE_URL}/TimeControler`

export const PustCours = async (time) => {
    debugger
    console.log(time)
    axios.post(`${time_URL}/PostTimes`, time)
        .then(res => {
            const myData = res.data
            if(myData!=0)
            alert(" הזמנים נשמרו בהצלחה ,בקוד "+myData)
          else alert("נסה שוב😥, יש בעיה בנתונים") 
            return myData;
        })
}