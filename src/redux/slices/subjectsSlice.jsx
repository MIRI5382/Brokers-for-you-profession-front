import { createSlice } from "@reduxjs/toolkit";
import { getAllSubject } from "../API/subjects";
import { PustSubject } from "../../utils/subjects";
debugger
const initialState = {
    
    subjects: null,
    sivogs:
    {
        categries: null,
        cities: null,
        min: ["נשים", "גברים"]
    },
    allInscribed: null,
    allMenager: null,
    isGiveSubject: false,
};

const subjectsSlice = createSlice({
    name: 'subjects',
    initialState,
    reducers: {
        setIsGiveSubject: (state, action) => {
            state.isGiveSubject = action.payload;
        }
    },
    extraReducers: (builder) =>
        builder
            .addCase(getAllSubject.fulfilled, (state, action) => {
                debugger
                let cities = action.payload?.map(s => s.city);
                state.sivogs.cities = Array.from(new Set(cities))
                const categries = action.payload?.map(s => s.categury);
                state.sivogs.categries = Array?.from(new Set(categries))
                state.subjects = action.payload;
                let allInscribed = []
                
                action.payload?.map(s => { s.sInscribed?.map(p =>                               
                    allInscribed?.push(p)                                    
                )});
                state.allInscribed = allInscribed
                let aMenager = []
                action.payload?.map(s => {s.sGivenCourse?.map(p =>aMenager?.push(p))});                                                           
                state.allMenager = aMenager
            })
});


export default subjectsSlice.reducer;
export const { setIsGiveSubject } = subjectsSlice.actions;
