import React from 'react';
import Pricingfeature from './Pricingfeature';

const PricingCard = ({ pricing }) => {
    const { name, price, description, features } = pricing;
    return (
        <div className=' flex flex-col border bg-amber-300 rounded-2xl p-4' >
            <div>
                <h1 className='text-7xl'>{name}</h1>
                <h4 className='text-4xl'>{price}</h4>
            </div>
            {/* {card body} */}
            <div className='bg-amber-200 p-4 rounded-2xl mt-5 flex-1'>
                {description}
                {
                    features.map((feature, index) => <Pricingfeature
                        key={index}
                        feature={feature}></Pricingfeature>)

                }

            </div>
            <button className="btn w-full bg-black text-white">Subscribe</button>
        </div>
    );
};

export default PricingCard;