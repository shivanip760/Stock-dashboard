import React,{useState} from 'react';
import { Link } from "react-router-dom";

const Menu = () => {
  const[selectedMenu,setSelectedMenu]=useState(0);
  const[isProfileDropdownOpen,setIsProfileDropdownOpen]=useState(false);

  const handleMenuClick=(index)=>{
    setSelectedMenu(index);
  };
  const handleProfileClick=()=>{
    setIsProfileDropdownOpen(!isProfileDropdownOpen);
  };

  const menuClass="menu";
  const activeMenuClass="menu active";

    return (
    <div className="menu-container">
      <img src='logo.png' style={{width:"50px"}}/>
      <div className="menus">
        <ul>
          <li >
            <Link to="/" className="menu" onClick={()=>handleMenuClick(0)}>
            <p className={selectedMenu=== 0 ? activeMenuClass : menuClass}>Dashboard</p></Link>
          </li>
          <li>
            <Link to="/orders" className="menu" onClick={()=>handleMenuClick(1)}>
            <p className={selectedMenu=== 1 ? activeMenuClass : menuClass}>Orders</p></Link>
          </li>
          <li>
            <Link to="/holdings" className="menu" onClick={()=>handleMenuClick(2)}>
            <p className={selectedMenu=== 2 ? activeMenuClass : menuClass}>Holdings</p></Link>
          </li>
          <li>
            <Link to="/positions" className="menu" onClick={()=>handleMenuClick(3)}>
            <p className={selectedMenu=== 3 ? activeMenuClass : menuClass}>Positions</p></Link>
          </li>
          <li>
            <Link to="/funds" className="menu" onClick={()=>handleMenuClick(4)}>
            <p className={selectedMenu=== 4 ? activeMenuClass : menuClass}>Funds</p></Link>
          </li>
          <li>
            <Link to="/apps" className="menu" onClick={()=>handleMenuClick(5)}>
            <p className={selectedMenu=== 5 ? activeMenuClass : menuClass}>Apps</p></Link>
          </li>
        </ul>
        <div style={{ width: '1px', height: '30px', backgroundColor: 'black' }}></div>
        <hr />
        <div className="profile" onClick={handleProfileClick} >
          <div className="avatar">ZU</div>
          <p className="username" >USERID</p>
        </div>
      </div>
    </div>
  );
};

export default Menu;