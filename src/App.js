import { BrowserRouter } from "react-router-dom";
import "./App.css"
import { NavBar } from "./comp/NavBar";
import { MyRouting } from "./comp/MyRouting";
import { Head } from "./comp/Head/Head";
import { NewSubject } from "./comp/New/NewSubject";
import { useEffect } from "react";
import { getAllSubject } from "./redux/API/subjects";
import { useDispatch } from "react-redux";

function App() {
  const dispatch = useDispatch()
  useEffect(() => {
    dispatch(getAllSubject());

  })

  return (
    <>
      <BrowserRouter>
        <NavBar></NavBar>
        {/* <Head></Head> */}
        <MyRouting></MyRouting>

      </BrowserRouter>
    </>
  );
}

export default App;
