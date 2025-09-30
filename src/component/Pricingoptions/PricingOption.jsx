
import React, { use } from 'react';
import PricingCard from '../PricingCard/PricingCard';
import DaisyPricigng from '../DaisyPricing/DaisyPricigng';


const PricingOption = ({ pricingPromise }) => {

    const pricingData = use(pricingPromise)

    console.log(pricingData)
    return (
        <div>
            <h2 className='text-5xl'>Get our membership</h2>
            <div className='grid md:grid-cols-2 lg:grid-cols-3 gap-8'>
                {
                    // pricingData.map(pricing => <PricingCard
                    //     key={pricing.id}
                    //     pricing={pricing}></PricingCard>)
                }
                {
                    pricingData.map(pricing => <DaisyPricigng
                        key={pricing.id}
                        pricing={pricing}
                    ></DaisyPricigng>)
                }
            </div>

        </div>
    );
};

export default PricingOption;
