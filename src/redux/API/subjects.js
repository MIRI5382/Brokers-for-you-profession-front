import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import { BASE_URL } from "../../utils/baseURL";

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
