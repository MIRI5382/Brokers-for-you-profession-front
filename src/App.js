import { BrowserRouter } from "react-router-dom";
import "./App.css"
import { NavBar } from "./comp/NavBar";
import { MyRouting } from "./comp/MyRouting";
import { Head } from "./comp/Head/Head";
import { NewSubject } from "./comp/New/NewSubject";

function App() {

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
