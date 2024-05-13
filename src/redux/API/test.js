import axios from "axios";
import {BASE_URL} from"../../utils/baseURL"

const cours_URL=`${BASE_URL}/Tast`;


export const postTest = async (itemTest) => {
    debugger
    console.log(itemTest)
    axios.post(`${cours_URL}/Post`, itemTest)
        .then(res => {
            const myData = res.data
            return myData;
        })
}