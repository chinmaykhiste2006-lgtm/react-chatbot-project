import dayjs from "dayjs";
import { formatMoney } from "../../utils/money";
import { DeliveryOptions } from "./DeliveryOptions";
import { useState } from "react";
import axios from "axios";

export function CartProducts({cartItem, selectedDeliveryOption, loadCart, deleteCartItem, deliveryOptions}) {

    const [isUpdate, setIsUpdate] = useState(false);
    const [quantity, setQuantity] = useState(cartItem.quantity);
  
    const changeQuantity = (event) => {

        setQuantity(event.target.value);
    }

    const updateCartItem = async () => {
        if (!isUpdate) {
          setIsUpdate(true);   
          return;
        }

        await axios.put(`/api/cart-items/${cartItem.productId}`, {
          quantity: Number(quantity)
        });
      
        await loadCart();
        setIsUpdate(false);     
      };
      

    

    return (
<div key={cartItem.productId} className="cart-item-container">
                        <div className="delivery-date">
                            Delivery date: {
                                dayjs(selectedDeliveryOption?.
                                    estimatedDeliveryTimeMs).format('dddd, MMMM D')
                            }
                        </div>

                        <div className="cart-item-details-grid">
                            <img className="product-image"
                                src={cartItem.product.image} />

                            <div className="cart-item-details">
                                <div className="product-name">
                                    {cartItem.product.name}
                                </div>
                                <div className="product-price">
                                    {formatMoney(cartItem.product.priceCents)}
                                </div>
                                <div className="product-quantity">
                                    <span>
                                        Quantity:<input type="text" 
                                        style={{opacity : isUpdate ? 1 : 0}}
                                        onChange={changeQuantity}
                                        value={quantity}
                                        onKeyDown={(e) => {
                                            if (e.key === "Enter") {
                                              updateCartItem();   
                                            }

                                            else if(e.key === "Escape"){
                                                setQuantity(cartItem.quantity);
                                                setIsUpdate(false);
                                            }
                                          }}/> <span className="quantity-label">{cartItem.quantity}</span>
                                    </span>
                                    <span className="update-quantity-link link-primary"
                                    onClick={updateCartItem}
                                    >
                                        Update
                                    </span>
                                    <span className="delete-quantity-link link-primary"
                                    onClick={deleteCartItem}>
                                        Delete
                                    </span>
                                </div>
                            </div>
                            <DeliveryOptions deliveryOptions={deliveryOptions}
                            cartItem={cartItem}
                            loadCart={loadCart}/>
                        </div>
                    </div>

    );
}