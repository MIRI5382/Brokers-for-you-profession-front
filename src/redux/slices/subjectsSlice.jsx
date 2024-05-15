import { createSlice } from "@reduxjs/toolkit";
import { getAllSubject } from "../API/subjects";
import { PustSubject } from "../../utils/subjects";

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
// const chenchIsMenger=(menager)=>{
//   isGiveSubject=menager;
// }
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
                let cities = action.payload?.map(s => s.city);
                state.sivogs.cities = Array.from(new Set(cities))
                const categries = action.payload?.map(s => s.categury);
                state.sivogs.categries = Array?.from(new Set(categries))
                state.subjects = action.payload;
                let allInscribed = []
                action.payload?.map(s => { s.sInscribed?.map(p =>
                    //{ if(p==null){}else{
                       allInscribed?.push(p)
                    // } }                    
                    )});
                state.allInscribed = allInscribed
                let aMenager = []
                action.payload?.map(s => {s.sGivenCourse?.map(p =>aMenager?.push(p))});                                                           
                state.allMenager = aMenager
            })
});

export const { setIsGiveSubject } = subjectsSlice.actions;


export default subjectsSlice.reducer;
