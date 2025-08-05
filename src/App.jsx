import "./App.css";
import { Route, Routes } from "react-router-dom";
import Home from "./Pages/Home/home";
import Login from "./Pages/Login/login";
import Protect from "./Components/Protected/protect";
import Details from "./Pages/DetailPage/detail";
import NotFound from "./Components/NotFound/notfound";

function App() {
  return (
    <>
      <Routes>
        <Route
          path="/home"
          element={
            <Protect>
              <Home />
            </Protect>
          }
        />
        <Route path="/" element={<Login />} />
        <Route path="*" element={<NotFound />} />
        <Route
          path="/home/:id"
          element={
            <Protect>
              <Details />
            </Protect>
          }
        />
      </Routes>
    </>
  );
}

export default App;
