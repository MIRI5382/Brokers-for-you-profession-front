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
export const deletAllInscribed = async (iteminscribed) => {
    debugger
    console.log(iteminscribed)
    try {
        const myData = await axios.delete(`${inscrbed_URL}/delete`, { data: iteminscribed})
        if (myData.data)
            alert(" השינוים נשמרו בהצלחה ")
        else alert("נסה שוב😥, יש בעיה בנתונים")
        return myData.data
    } catch (e) {
        alert("נסה שוב😥, יש בעיה בגישה")
    }
}