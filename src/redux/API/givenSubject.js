import axios from "axios";
import {BASE_URL} from"../../utils/baseURL"
const menager_URL=`${BASE_URL}/GivensubjectControler`;

export const PustMenager = async (itemMenager) => {
    debugger
    console.log(itemMenager)
    axios.post(`${menager_URL}/Post`, itemMenager)
        .then(res => {
            const myData = res.data
            return myData;
        })
}