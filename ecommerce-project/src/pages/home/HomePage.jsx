

import axios from 'axios';
import { useEffect, useState } from 'react';
import './HomePage.css';
import { Header } from '../../components/Header'; // Adjust path if necessary based on your folder structure
import { ProductsGrid } from './ProductsGrid';

export function HomePage ({ cart, loadCart }) {
    const [products, setProducts] = useState([]);
    
    // 1. Create state to hold the search text
    const [searchQuery, setSearchQuery] = useState(''); 

    useEffect(() => {
        const getHomeData = async () => {
            const response = await axios.get('/api/products')
            setProducts(response.data);
        };
        getHomeData();
    }, []);

    // 2. Filter products based on the search query
    // If query is empty, it returns all products.
    // We convert both to lowercase so "Apple" matches "apple"
    const filteredProducts = products.filter((product) => 
        product.name.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return(
    <>
        {/* 3. Pass the setSearchQuery function to the Header */}
        <Header cart={cart} setSearchQuery={setSearchQuery} />
        
        <title>Ecommerce Project</title>

        <div className="home-page">
            {/* 4. Pass the FILTERED products to the grid, not the original list */}
            <ProductsGrid products={filteredProducts} loadCart={loadCart} />
        </div>
    </>
    );
}