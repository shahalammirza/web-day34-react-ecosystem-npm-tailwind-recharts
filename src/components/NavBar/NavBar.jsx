import React, { useState } from 'react';
import Link from './Link';
import { Menu, X } from 'lucide-react';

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
    const [open, setOpen] = useState(false);

    const links = navLinks.map((link) => <Link key={link.id} link={link}></Link>)

    return (
        <nav className='flex justify-between mx-10 items-center'>

            <span className='flex gap-3' onClick={() => setOpen(!open)}>
                {open ? <X className='md:hidden'></X> : <Menu className='md:hidden'></Menu>}
                
                <ul className={`md:hidden top-10 absolute duration-500 text-black bg-amber-100 ${open ? 'left-14' : '-left-36'}`}>
                    {
                        links
                    }
                </ul>

                <h3>My NavBar</h3>
            </span>

            <ul className='md:flex gap-5 hidden'>
                {
                    links
                }
            </ul>
            <h3>Login</h3>
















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