import React from 'react';
import { Link, NavLink } from 'react-router';


const Header = () => {
    return (
        <div className='space-x-4'>
            <h2>This is header section</h2>
            <NavLink to={"/"}>Home</NavLink>
            <NavLink to={"/about"}>About</NavLink>
            <NavLink to={"/users"}>Users</NavLink>
            <NavLink to={"/users2"}>Users 2</NavLink>
            <NavLink to={"/posts"}>Posts</NavLink>
        </div>
    );
};

export default Header;