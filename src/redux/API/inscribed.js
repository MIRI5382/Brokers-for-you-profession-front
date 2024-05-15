import axios from "axios";
import { BASE_URL } from "../../utils/baseURL";
const inscrbed_URL=`${BASE_URL}/InscribedControl`
export const postIncrbed = async (inscribed) => {
    debugger
    console.log(inscribed)
    axios.post(`${inscrbed_URL}/Post`, inscribed)
        .then(res => {
            const myData = res.data
            if(myData!=-1)
              alert(" נרשמת בהצלחה ,בקוד "+myData)
            else alert("(המלצה-נסה לשנות ת.ז) נסה שוב😥, יש בעיה בנתונים")
            return myData;
        })
}