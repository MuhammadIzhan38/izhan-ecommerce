

import { Link } from 'react-router';
import './header.css';

// 1. Receive setSearchQuery as a prop
export function Header ({ cart, setSearchQuery }) {
    let totalQuantity = 0;

    cart.forEach((cartItem) => {
        totalQuantity += cartItem.quantity;
    })
   
    return (
        <div className="header">
            <div className="left-section">
                <Link to="/" className="header-link" style={{ textDecoration: 'none' }}>
                    <div className="logo" style={{
                        color: '#ffffff',
                        fontSize: '26px',
                        fontWeight: 'bold',
                        fontFamily: 'Arial, sans-serif',
                        letterSpacing: '-1px',
                        cursor: 'pointer'
                    }}>
                        Izhan
                    </div>
                </Link>
            </div>

            <div className="middle-section">
                {/* 2. Add onChange event to capture text as you type */}
                <input 
                    className="search-bar" 
                    type="text" 
                    placeholder="Search" 
                    onChange={(e) => setSearchQuery(e.target.value)}
                />

                <button className="search-button">
                    <img className="search-icon" src="images/icons/search-icon.png" alt="Search"/>
                </button>
            </div>

            <div className="right-section">
                <Link className="orders-link header-link" to="/orders">
                    <span className="orders-text">Orders</span>
                </Link>

                <Link className="cart-link header-link" to="/checkout">
                    <img className="cart-icon" src="images/icons/cart-icon.png" alt="Cart"/>
                    <div className="cart-quantity">{totalQuantity}</div>
                    <div className="cart-text">Cart</div>
                </Link>
            </div>
        </div>
    )
}