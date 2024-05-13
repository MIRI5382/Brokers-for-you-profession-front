import axios from "axios";
import { BASE_URL } from "../utils/baseURL";

const subjects_URL = `${BASE_URL}/SubjectControler`

export const PustSubject = async (itemSubject) => {
    debugger
    console.log(itemSubject)
    axios.post(`${subjects_URL}/PostSubject`, itemSubject)
        .then(res => {
            const myData = res.data
            console.log(myData)
            return myData;
        })
}

export const  DeletS=async (itemSubject)=> {
    debugger
    console.log('item subject', `${subjects_URL}/delete`)
    try {
        const myData =await axios.delete(`${subjects_URL}/delete`, itemSubject)
        return myData
    } catch (e) {
        return e
    }
}




