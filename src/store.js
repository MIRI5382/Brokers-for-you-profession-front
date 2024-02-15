import { configureStore, combineSlices } from "@reduxjs/toolkit";
import { productReducer } from "./redux/product/productReducer";
import { categoryReducer } from "./redux/category/categoryReducer";

//בניית מחסן גלובאלי
//קישור של המתווכים- הרדוסרים למחסן
//המתווכים הללו יוכלו לגשת למידע של המחסן
//וכן לערוך בו שינויים

//combineReducers
//חיברנו את המתווכים
let reducers=combineSlices(productReducer,categoryReducer)


//חיבור בין המתווכים למחסן
export const myStore=configureStore(reducers)
window.store=myStore;

 