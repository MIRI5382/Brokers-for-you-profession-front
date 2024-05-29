import { Route, Routes } from "react-router-dom"
import Sivog from "./Sivog/Sivog"
import { NewSubject } from "./New/NewSubject"
import { ShowAll } from "./ShowAll"
import { NavBar } from "./NavBar"
import { Head } from "./Head/Head"
import { NewMenager } from "./New/NewMenager"
import { NewCourse } from "./New/NewCourse"
import { NewTime } from "./New/NewTime"
import { SearchSubjectByName } from "./Head/SearchSubjectByName"
import { TableSivog } from "./tables/TableSivog"
import { MyAry } from "./MyAry/MyAry"
import { useDispatch } from "react-redux"
import { useEffect } from "react"
import { setIsGiveSubject } from "../redux/slices/subjectsSlice"
import { TablShowItem } from "./tables/TablShowItem"
import { Courss } from "./tables/Courss"
import { Inscribed } from "./tables/Inscribed"
import { Menager } from "./tables/Menager"
import { Times } from "./tables/Times"
import { NewInscribed } from "./New/NewInscribed"
import { Ilearn } from "./MyAry/Ilearn"
import { IgiveSubject } from "./MyAry/IgiveSubject"


export const MyRouting = () => {

    return (<>
        <Routes> 
            <Route path="NewCourse" element={<NewCourse></NewCourse>}></Route>
            <Route path="TablShowItem" element={<TablShowItem></TablShowItem>}></Route>
            <Route path="ShowCours" element={<Courss></Courss>}></Route>
            <Route path="NewInscribed" element={<NewInscribed></NewInscribed>}></Route>
            <Route path="Ilearn" element={<Ilearn></Ilearn>}></Route>
            <Route path="IgiveSubject" element={<IgiveSubject></IgiveSubject>}></Route>
            
            <Route path="" element={<Head></Head>} ></Route>
            <Route path="SearchBySivog" element={<Sivog></Sivog>}></Route>
            <Route path="ShowAll" element={<ShowAll></ShowAll>}></Route>
            {/* <Route path="SearchByName" element={<SearchSubjectByName></SearchSubjectByName>} ></Route> */}
            <Route path="MyAry" element={<MyAry></MyAry>}></Route>
            <Route path="NewSubject" element={<NewSubject></NewSubject>}></Route>
           
            <Route path="ShowInscribed" element={<Inscribed></Inscribed>}></Route>
            <Route path="ShowMenager" element={<Menager></Menager>}></Route>
            <Route path="TableSivog" element={<TableSivog></TableSivog>}></Route>
            <Route path="ShowTime" element={<Times></Times>}></Route>
            <Route path="NewMenager" element={<NewMenager></NewMenager>}></Route>
               
                {/* <Route path="NewMenager"element={<NewMenager/>}></Route>
            <Route path="NewCourse"element={<NewCourse/>}>
                <Route path="Time"element={<NewTime/>}></Route>
               
            </Route> */}
            
        </Routes>


    </>)
}