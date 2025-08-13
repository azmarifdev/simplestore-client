'use client';

import React from 'react';
import Link from 'next/link';
import { useCart } from '../context/CartContext';
import { ShoppingCart, Eye } from 'lucide-react';
import toast from 'react-hot-toast';
import Image from 'next/image';

interface Product {
    _id: string;
    name: string;
    description: string;
    price: number;
    image: string;
    category: string;
    stock: number;
}

interface ProductCardProps {
    product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
    const { addToCart } = useCart();

    const handleAddToCart = (e: React.MouseEvent) => {
        e.preventDefault(); // Prevent navigation when clicking add to cart
        e.stopPropagation();

        if (product.stock > 0) {
            addToCart({
                id: product._id,
                name: product.name,
                price: product.price,
                image: product.image,
            });
            toast.success(`${product.name} added to cart!`);
        } else {
            toast.error('Product is out of stock!');
        }
    };

    return (
        <Link href={`/products/${product._id}`} className="block">
            <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1 cursor-pointer">
                <div className="relative group">
                    <Image
                        src={product.image}
                        alt={product.name}
                        width={300}
                        height={200}
                        className="w-full h-48 object-cover"
                    />
                    {product.stock === 0 && (
                        <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
                            <span className="text-white font-bold text-lg">Out of Stock</span>
                        </div>
                    )}

                    {/* Hover overlay with view details */}
                    <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-300 flex items-center justify-center">
                        <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                            <div className="bg-white rounded-full p-2">
                                <Eye className="w-5 h-5 text-gray-700" />
                            </div>
                        </div>
                    </div>
                </div>

                <div className="p-4">
                    <div className="mb-2">
                        <span className="inline-block bg-blue-100 text-blue-800 text-xs font-medium px-2 py-1 rounded-full">
                            {product.category}
                        </span>
                    </div>

                    <h3 className="text-lg font-semibold text-gray-800 mb-2 line-clamp-1 hover:text-blue-600 transition-colors">
                        {product.name}
                    </h3>
                    <p className="text-gray-600 text-sm mb-3 line-clamp-2">{product.description}</p>

                    <div className="flex items-center justify-between mb-3">
                        <span className="text-2xl font-bold text-blue-600">${product.price}</span>
                        <span
                            className={`text-sm font-medium ${
                                product.stock > 10
                                    ? 'text-green-600'
                                    : product.stock > 0
                                    ? 'text-yellow-600'
                                    : 'text-red-600'
                            }`}>
                            Stock: {product.stock}
                        </span>
                    </div>

                    <div className="flex space-x-2">
                        <button
                            onClick={handleAddToCart}
                            disabled={product.stock === 0}
                            className={`flex-1 flex items-center justify-center space-x-2 py-2 px-4 rounded-lg transition-colors ${
                                product.stock > 0
                                    ? 'bg-blue-600 hover:bg-blue-700 text-white'
                                    : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                            }`}>
                            <ShoppingCart className="w-4 h-4" />
                            <span>Add to Cart</span>
                        </button>
                    </div>
                </div>
            </div>
        </Link>
    );
};

export default ProductCard;
