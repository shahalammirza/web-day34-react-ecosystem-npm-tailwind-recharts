import { CircleCheckBig } from 'lucide-react';
import React from 'react';

const Feature = ({feature}) => {
    return (
        <p className='flex gap-3 mt-5'><CircleCheckBig></CircleCheckBig>{feature}</p>
    );
};

export default Feature;