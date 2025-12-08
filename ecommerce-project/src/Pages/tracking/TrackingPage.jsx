import { Header } from '../../components/Header';
import { Link } from 'react-router';
import { useParams } from 'react-router';
import { useState,useEffect } from 'react';
import axios from 'axios';
import './TrackingPage.css';
import dayjs from 'dayjs';

export function TrackingPage({ cart }) {

    const [order, setOrder] = useState(null);

    useEffect(() => {

        const fetchOrderData =  async () =>{
            const response = await axios.get(`/api/orders/${orderId}?expand=products`);
            setOrder(response.data)
        }
fetchOrderData();
    },[orderId])
 
const { orderId, productId } = useParams();


if(!order) return null;


const matchingOrder = order.find(orderId);
const matchingProduct = order.products.find(productId);
  
    return (
        <>
            <title>Tracking</title>


            <Header cart={cart}/>

            <div className="tracking-page">
                <div className="order-tracking">
                    <Link className="back-to-orders-link link-primary" to="/orders">
                        View all orders
                    </Link>

                    <div className="delivery-date">
                        Arriving on {dayjs(matchingOrder.matchingProduct.estimatedDeliveryTimeMs).format('MMMM D')}
                    </div>

                    <div className="product-info">
                        {matchingProduct.name}
                    </div>

                    <div className="product-info">
                        Quantity:{ matchingOrder.matchingProduct.quantity};
                    </div>

                    <img className="product-image" src={matchingProduct.image} />

                    <div className="progress-labels-container">
                        <div className="progress-label">
                            Preparing
                        </div>
                        <div className="progress-label current-status">
                            Shipped
                        </div>
                        <div className="progress-label">
                            Delivered
                        </div>
                    </div>

                    <div className="progress-bar-container">
                        <div className="progress-bar"></div>
                    </div>
                </div>
            </div>
        </>
    )
}