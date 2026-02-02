import { BrowserRouter, Routes, Route } from "react-router-dom";
import User from "./PramUser";

function Params() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/user/:id" element={<User />} />
      </Routes>
    </BrowserRouter>
  );
}

export default Params;