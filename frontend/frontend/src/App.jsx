import { Routes, Route } from "react-router-dom";
import Layout from "./Layout";

import EmployeeList from "./pages/EmployeeList";
import AddEmployee from "./pages/AddEmployee";
import EditEmployee from "./pages/EditEmployee";
import ViewEmployee from "./pages/ViewEmployee";


export default function App() {
  return (
    <Layout>
      <Routes>
       
        <Route path="/employee" element={<EmployeeList />} />
        <Route path="/add" element={<AddEmployee />} />
        <Route path="/edit/:id" element={<EditEmployee />} />
        <Route path="/view/:id" element={<ViewEmployee />} />
      
      </Routes>
    </Layout>
  );
}
