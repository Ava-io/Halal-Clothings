import Layout from "./components/PageLayout/Layout";
import PageTwoLayout from "./components/Page-Two/PageTwoLayout/PageTwoLayout";
import { Route, Routes } from "react-router-dom";

const App = () => {
  return (
    <div>
      <Routes>
        <Route element={<Layout />} path=""></Route>
        <Route element={<PageTwoLayout />} path="/page-two"></Route>
      </Routes>
    </div>
  );
};

export default App;
