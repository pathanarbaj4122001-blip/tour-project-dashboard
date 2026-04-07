
import Logo from "../../assets/images/home/admin-logo.png"

export function Header() {
  return (
    <>
      <header className="header">
        <div className="container">
          <div className="header-left">
            <a className="logo">
              <img src={Logo} alt="" />{" "}
            </a>
          </div>
          <div className="header-right">
            <div className="left">
              <a
                href="/account-statements/viewAdminAccounts.html"
                className="ac"
              >
                {" "}
              </a>
            </div>
            <div className="right">
              <a className="credit-balance">
                {" "}
                <i className="fa-regular fa-money-bill-1" /> Credit Balance: USD
                4000{" "}
              </a>
              <a className="admin-user">
                {" "}
                <i className="fa fa-user" /> Mr Jack{" "}
                <i className="fa fa-caret-down" />
              </a>
            </div>
          </div>
        </div>
      </header>
    </>
  );
}
