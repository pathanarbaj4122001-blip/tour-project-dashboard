
import { Header } from "./header";

export function Navbar() {
  return (
    <>
    <Header />
      <section className="navbar-nav">
        <div className="container">
          <ul className="menu_list">
            <li className="dropdown_mainmenu">
              {" "}
              <a href="/dashboard" className="dropdown_item">
                {" "}
                <i className="fa fa-gauge" /> Dashboard
              </a>{" "}
            </li>
         
       
      
            <li className="dropdown_mainmenu">
              {" "}
              <a href="/tour_packages" className="dropdown_item">
                {" "}
                <i className="fa fa-bar-chart" /> Tour Package
              </a>{" "}
            </li>
         

         
            <li className="dropdown_mainmenu">
              {" "}
              <a href="/category" className="dropdown_item">
                {" "}
                <i className="fa fa-bar-chart" /> Category Manager
              </a>{" "}
            </li>

            <li className="dropdown_mainmenu">
              {" "}
              <a href="/tag" className="dropdown_item">
                {" "}
                <i className="fa fa-bar-chart" /> Tag Manager
              </a>{" "}
            </li>
          
            <li className="dropdown_mainmenu">
              {" "}
              <a href="/blog" className="dropdown_item">
                {" "}
                <i className="fa fa-bar-chart" /> Blog
              </a>{" "}
            </li>

            <li className="dropdown_mainmenu">
              <a href="javascript:void(0)" className="dropdown_item">
                <i className="fa fa-bar-chart" /> <span>Api Provider</span>{" "}
                <i className="fa fa-angle-down" />{" "}
              </a>
              <ul className="dropdown_menu">
                <li className="dropdown-submenu">
                  <a
                    href="/api_provider"
                    className="dropdown_item"
                  >
                    {" "}
                    <i className="fa fa-credit-card" />{" "}
                    <span>Api Provider</span>{" "}
                  </a>
                </li>
                <li className="dropdown-submenu">
                  <a
                    href="/api_field"
                    className="dropdown_item"
                  >
                    {" "}
                    <i className="fa fa-credit-card" />{" "}
                    <span>Api Field</span>{" "}
                  </a>
                </li>
              </ul>
            </li>

            <li className="dropdown_mainmenu">
              <a href="javascript:void(0)" className="dropdown_item">
                <i className="fa fa-bar-chart" /> <span>Management</span>{" "}
                <i className="fa fa-angle-down" />{" "}
              </a>
              <ul className="dropdown_menu">
              <li className="dropdown-submenu">
                  <a
                    href="/subscription"
                    className="dropdown_item"
                  >
                    {" "}
                    <i className="fa fa-credit-card" />{" "}
                    <span>Subscriptions</span>{" "}
                  </a>
                </li>
                <li className="dropdown-submenu">
                  <a
                    href="/plans"
                    className="dropdown_item"
                  >
                    {" "}
                    <i className="fa fa-credit-card" />{" "}
                    <span>Plan Management</span>{" "}
                  </a>
                </li>
                <li className="dropdown-submenu">
                  <a
                    href="/flight_suppliers"
                    className="dropdown_item"
                  >
                    {" "}
                    <i className="fa fa-credit-card" />{" "}
                    <span>Flight Suppliers</span>{" "}
                  </a>
                </li>
                <li className="dropdown-submenu">
                  <a
                    href="/hotel_suppliers"
                    className="dropdown_item"
                  >
                    {" "}
                    <i className="fa fa-credit-card" />{" "}
                    <span>Hotels Suppliers</span>{" "}
                  </a>
                </li>

              </ul>
            </li>
       
            
           
          </ul>
        </div>
      </section>
    </>
  );
}
