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
          else alert("נסה שוב😥, יש בעיה בגישה") 
            return myData;
        })
}

export const deletTime = async (item) => {
    debugger
    console.log(item)
    try{
       const myData=await axios.delete(`${time_URL}/DeleteTime`,{data:item})
       if(myData.data)
         alert(" השינוים נשמרו בהצלחה ")
       else   alert("נסה שוב😥, יש בעיה בנתונים")
       return myData.data
    }catch(e){
      alert("נסה שוב😥, יש בעיה בגישה")}            
}

export const deletAllTimes = async (item) => {
    debugger
    console.log(item)
    try{
       const myData=await axios.delete(`${time_URL}/DeleteAllTimes`,{data:item})
       if(myData.data)
         alert(" השינוים נשמרו בהצלחה ")
       else   alert("נסה שוב😥, יש בעיה בנתונים")
       return myData.data
    }catch(e){
      alert("נסה שוב😥, יש בעיה בנתונים")}            
}