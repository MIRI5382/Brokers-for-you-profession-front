import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import { BASE_URL } from "../../utils/baseURL";
import { useSelector } from "react-redux";

const subjects_URL = `${BASE_URL}/SubjectControler`

export const getAllSubject = createAsyncThunk(
    'subjects/getAll',
    async () => {
        try {
            const response = await axios.get(`${subjects_URL}/GetAllSubject`)
            return response.data;
        }
        catch (e) {
            console.log(e)
        }

    }
)

export const PutSubject = async (itemSubject) => {
    debugger
    console.log(itemSubject)
    axios.put(`${subjects_URL}/put`, itemSubject)
        .then(res => {
            const myData = res.data
            console.log(myData)
            if(myData)
               alert(" נשמרו שינוים בהצלחה")
            else alert("נסה שוב😥, יש בעיה בנתונים") 
            console.log(myData)
            return myData;
        })
}

export const newSubject = async () => {  
    debugger
     try{                
        const respon=await axios.get(`https://localhost:7061/api/SubjectControler/NewSubject`)                
        console.log("myDataNew "+respon.data)
        return respon;
    }catch(e){
           return e}
           
}

// export const newS=async ()=>{
//     // const subjects = useSelector(store => store.subjects.subjects);
// const newArr=[]
// const subjects =await getAllSubject()
//     debugger
//     for(var i=subjects?.length-1;i>subjects?.length-10;i--)
//     {
//         newArr?.push(subjects[i])      
//     }
//   return newArr;
// }