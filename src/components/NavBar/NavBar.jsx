import React from 'react';
import Link from './Link';
const navLinks = [
            {
                id: 1,
                name: "Home",
                path: "/"
            },
            {
                id: 2,
                name: "About",
                path: "/about"
            },
            {
                id: 3,
                name: "Services",
                path: "/services"
            },
            {
                id: 4,
                name: "Blog",
                path: "/blog"
            },
            {
                id: 5,
                name: "Contact",
                path: "/contact"
            }
            ];
const NavBar = () => {
    return (
        <nav>

            <ul className='flex gap-5'>
                {
                    navLinks.map((link) => <Link key={link.id} link={link}></Link>)
                }
            </ul>
            {/* <ul className='flex gap-3.5'>
                <li><a href="/">Home</a></li>
                <li><a href="/">About</a></li>
                <li><a href="/">Contact</a></li>
                <li><a href="/">Blogs</a></li>
            </ul> */}
           {/* <ul className='flex gap-3.5'>
            {
               navLinks.map((link) => <li href={link.path}>{link.name}</li>) 
            }
           </ul> */}
        </nav>
    );
};

export default NavBar;