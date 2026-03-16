import React from 'react';

const Link = ({link}) => {
    return (
        <li className='py-3 px-5 hover:bg-amber-300'><a href={link.path}>{link.name}</a></li>
    );
};

export default Link;