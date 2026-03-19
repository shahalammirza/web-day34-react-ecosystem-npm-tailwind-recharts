import { Cone } from 'lucide-react';
import React, { use } from 'react';
import PricingCard from '../PricingCard/PricingCard';
import DaisyCard from '../DaisyCard/DaisyCard';




const PricingOptions = ({pricingPromise}) => {
    // console.log(pricingPromise)
    const pricingData = use(pricingPromise)
    return (
        <div>
            <h1 className='text-6xl text-center my-8'>All Membership are here</h1>
            <div className='grid md:grid-cols-3 gap-8'>
                {/* {
                    pricingData.map((pricing => <PricingCard key={pricing.id} pricing={pricing}></PricingCard>))
                } */}

                {
                    pricingData.map((pricing => <DaisyCard pricing={pricing}></DaisyCard>))
                }
            </div>
        </div>
    );
};

export default PricingOptions;