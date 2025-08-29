import React from 'react';
import Marquee from 'react-fast-marquee';

const LatestNews = () => {
    return (
        <div className='flex items-center gap-5 bg-base-200 p-3'>
            <p className='bg-secondary p-3 text-white font-bold'>Latest</p>
            <Marquee speed={60} direction="left">
                <p className='font-bold'>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Omnis eum asperiores, necessitatibus distinctio dicta eveniet!</p>
            </Marquee>

        </div>
    );
};

export default LatestNews;