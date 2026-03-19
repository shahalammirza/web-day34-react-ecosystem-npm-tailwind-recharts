import React from 'react';
import Feature from './Feature';

const PricingCard = ({pricing}) => {
    const {name, price, description, features} = pricing
    console.log(features)
    return (
        <div className='bg-amber-600 border-4 p-4 rounded-2xl flex flex-col'>
            <div className="card_header">
                <h1 className='text-6xl font-bold'>{name}</h1>
                <h3 className='text-4xl'>{price}</h3>
            </div>
            <div className="card_body bg-amber-300 p-4 rounded-2xl flex-1 mt-5">
                <p>{description}</p>
                {
                    features.map((feature, index) => <Feature key={index} feature={feature}></Feature>)
                }
            </div>
            <button className="btn w-full mt-5">Wide</button>
        </div>

    );
};

export default PricingCard;