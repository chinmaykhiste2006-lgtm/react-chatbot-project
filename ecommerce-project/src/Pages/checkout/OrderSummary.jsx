import axios from "axios";
import { CartProducts } from "./CartProducts";


export function OrderSummary({cart, deliveryOptions, loadCart }) {

    return (
        <div className="order-summary">
            {cart.map((cartItem) => {
                const selectedDeliveryOption = deliveryOptions.find((deliveryOption) => {
                    return deliveryOption.id === cartItem.deliveryOptionId
                })

const deleteCartItem = async () => {
    await axios.delete(`/api/cart-items/${cartItem.productId}`);
    await loadCart();
}



return (
             <CartProducts key={cartItem.productId}
              cartItem={cartItem}
             selectedDeliveryOption={selectedDeliveryOption}
             loadCart={loadCart}
             deleteCartItem={deleteCartItem}
             deliveryOptions={deliveryOptions}
             />       
                )
            })}
        </div>
    );
}