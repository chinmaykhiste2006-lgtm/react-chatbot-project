import axios from 'axios';
import { CheckoutHeader } from './CheckoutHeader';
import { useState, useEffect } from 'react';
import { OrderSummary } from './orderSummary';
import { PaymentSummary } from './PaymentSummary';
import './CheckoutPage.css';


export function CheckoutPage({ cart }) {
    const [deliveryOptions, setDeliveryOptions] = useState([]);
    const [paymentSummary, setPaymentSummary] = useState(null);

    useEffect(() => {
        axios.get('/api/delivery-options?expand=estimatedDeliveryTime')
            .then((response) => {
                setDeliveryOptions(response.data);
            });

        axios.get('/api/payment-summary')
            .then((response) => {
                setPaymentSummary(response.data);
            });
    }, []);


    return (
        <>
            <title>Checkout</title>

            <CheckoutHeader cart={cart} />

            <div className="checkout-page">
                <div className="page-title">Review your order</div>

                <div className="checkout-grid">
                    <OrderSummary deliveryOptions={deliveryOptions}
                    cart={cart}/>

                    <PaymentSummary  paymentSummary={paymentSummary}/>
                    
                </div>
            </div>
        </>
    );
}