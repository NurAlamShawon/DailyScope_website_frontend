import React from 'react';
import {loadStripe} from '@stripe/stripe-js';
import { Elements } from '@stripe/react-stripe-js';
import PaymentForm from './PaymentForm';
import { useLocation } from 'react-router';



const stripePromise = loadStripe(import.meta.env.VITE_publishable_key);

const Payment = () => {

    const location=useLocation();
     const { price } = location.state || {};

    return (
      <Elements stripe={stripePromise}>
        <PaymentForm price={price}></PaymentForm>
      </Elements>
    );
};

export default Payment;