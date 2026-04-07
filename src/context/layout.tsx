import { Outlet } from "react-router-dom";
import { Navbar } from "../component/common/navbar";
import { Footer } from "../component/common/footer";


export const Layout = () => {
  return (
    <>
      <Navbar />
      <Outlet />
      <Footer />
    </>
  );
};
