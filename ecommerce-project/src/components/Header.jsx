import { Link } from 'react-router';
import './header.css';
import { useState } from 'react';

export function Header({ cart }) {
let totalQuantity = 0;

cart.forEach((cartItem) => {
    totalQuantity+=cartItem.quantity;
})

const [text, setText] = useState('');

function changeText(event){

    setText(event.target.value);
}

    return (
        <>
            <div className="header">
                <div className="left-section">
                    <Link to="/" className="header-link">
                        <img className="logo"
                            src="images/logo-white.png" />
                        <img className="mobile-logo"
                            src="images/mobile-logo-white.png" />
                    </Link>
                </div>

                <div className="middle-section">
                    <input className="search-bar" type="text" placeholder="Search" 
                    onChange={changeText}/>

                    <button className="search-button"
                    onClick={console.log(text)}>
                        <img className="search-icon" src="images/icons/search-icon.png" />
                    </button>
                </div>

                <div className="right-section">
                    <Link className="orders-link header-link" to="/orders">

                        <span className="orders-text">Orders</span>
                    </Link>
                    

                    <Link className="cart-link header-link" to="/checkout">
                        <img className="cart-icon" src="images/icons/cart-icon.png" />
                        <div className="cart-quantity">{totalQuantity}</div>
                        <div className="cart-text">Cart</div>
                    </Link>
                </div>
            </div>
        </>
    )
}