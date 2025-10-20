import React from 'react';
import Herosection from '../Components/Herosection/Herosection';
import PlanSection from '../Components/PlanSection/PlanSection';
import Statistics from '../Components/Statistics/Statistics';
import UserReview from '../Components/UserReview/UserReview';
import AllPublishersection from '../Components/AllPublishersection/AllPublishersection';
import TrendingArticles from '../Components/TrendingArticles/TrendingArticles';

const Home = () => {
    return (
        <div>
            <TrendingArticles/>
            <Herosection/>
            <AllPublishersection/>
            <PlanSection/>
            <Statistics/>
            <UserReview/>
            
        </div>
    );
};

export default Home;