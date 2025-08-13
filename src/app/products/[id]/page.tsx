'use client';

import React, { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import axios from 'axios';
import { useCart } from '../../context/CartContext';
import { ShoppingCart, ArrowLeft, Star, Truck, Shield, RotateCcw } from 'lucide-react';
import toast from 'react-hot-toast';
import { config } from '../../../config/env';
import Image from 'next/image';

interface Product {
    _id: string;
    name: string;
    description: string;
    price: number;
    image: string;
    category: string;
    stock: number;
    createdAt: string;
}

const ProductDetailsPage = () => {
    const params = useParams();
    const router = useRouter();
    const { addToCart } = useCart();
    const [product, setProduct] = useState<Product | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState('');
    const [quantity, setQuantity] = useState(1);
    const [selectedImage, setSelectedImage] = useState('');

    const productId = params?.id as string;

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                setIsLoading(true);
                const response = await axios.get(`${config.BASE_URL}/api/products/${productId}`);
                setProduct(response.data);
                setSelectedImage(response.data.image);
            } catch (error) {
                console.error('Error fetching product:', error);
                setError('Failed to load product details');
            } finally {
                setIsLoading(false);
            }
        };

        if (productId) {
            fetchProduct();
        }
    }, [productId]);

    const handleAddToCart = () => {
        if (!product) return;

        if (product.stock > 0) {
            for (let i = 0; i < quantity; i++) {
                addToCart({
                    id: product._id,
                    name: product.name,
                    price: product.price,
                    image: product.image,
                });
            }
            toast.success(`${quantity} x ${product.name} added to cart!`);
        } else {
            toast.error('Product is out of stock!');
        }
    };

    const handleQuantityChange = (newQuantity: number) => {
        if (newQuantity >= 1 && newQuantity <= (product?.stock || 0)) {
            setQuantity(newQuantity);
        }
    };

    if (isLoading) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
            </div>
        );
    }

    if (error || !product) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                <div className="text-center">
                    <h2 className="text-2xl font-bold text-gray-800 mb-4">Product Not Found</h2>
                    <p className="text-gray-600 mb-4">{error || 'The product you are looking for does not exist.'}</p>
                    <button
                        onClick={() => router.push('/products')}
                        className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors">
                        Back to Products
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Header */}
            <div className="bg-white shadow-sm">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
                    <button
                        onClick={() => router.back()}
                        className="flex items-center space-x-2 text-gray-600 hover:text-gray-800 transition-colors">
                        <ArrowLeft className="w-5 h-5" />
                        <span>Back</span>
                    </button>
                </div>
            </div>

            {/* Product Details */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <div className="bg-white rounded-lg shadow-lg overflow-hidden">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 p-8">
                        {/* Product Images */}
                        <div className="space-y-4">
                            <div className="aspect-square rounded-lg overflow-hidden bg-gray-100">
                                <Image
                                    src={selectedImage}
                                    alt={product.name}
                                    width={500}
                                    height={500}
                                    className="w-full h-full object-cover"
                                />
                            </div>

                            {/* Additional images could go here if available */}
                            <div className="flex space-x-2">
                                <div
                                    onClick={() => setSelectedImage(product.image)}
                                    className={`w-20 h-20 rounded-lg overflow-hidden cursor-pointer border-2 ${
                                        selectedImage === product.image ? 'border-blue-600' : 'border-gray-200'
                                    }`}>
                                    <Image
                                        src={product.image}
                                        alt={product.name}
                                        width={80}
                                        height={80}
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Product Info */}
                        <div className="space-y-6">
                            <div>
                                <span className="inline-block bg-blue-100 text-blue-800 text-sm font-medium px-3 py-1 rounded-full mb-3">
                                    {product.category}
                                </span>
                                <h1 className="text-3xl font-bold text-gray-900 mb-4">{product.name}</h1>
                                <div className="flex items-center space-x-2 mb-4">
                                    <div className="flex items-center">
                                        {[...Array(5)].map((_, i) => (
                                            <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                                        ))}
                                    </div>
                                    <span className="text-gray-600">(4.8) 234 reviews</span>
                                </div>
                                <p className="text-4xl font-bold text-blue-600 mb-6">${product.price}</p>
                            </div>

                            <div>
                                <h3 className="text-lg font-semibold text-gray-900 mb-3">Description</h3>
                                <p className="text-gray-700 leading-relaxed">{product.description}</p>
                            </div>

                            {/* Stock Status */}
                            <div className="flex items-center space-x-2">
                                <span
                                    className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${
                                        product.stock > 10
                                            ? 'bg-green-100 text-green-800'
                                            : product.stock > 0
                                            ? 'bg-yellow-100 text-yellow-800'
                                            : 'bg-red-100 text-red-800'
                                    }`}>
                                    {product.stock > 10
                                        ? 'In Stock'
                                        : product.stock > 0
                                        ? `Only ${product.stock} left`
                                        : 'Out of Stock'}
                                </span>
                            </div>

                            {/* Quantity Selector */}
                            {product.stock > 0 && (
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">Quantity</label>
                                    <div className="flex items-center space-x-3">
                                        <button
                                            onClick={() => handleQuantityChange(quantity - 1)}
                                            disabled={quantity <= 1}
                                            className="w-10 h-10 rounded-lg border border-gray-300 flex items-center justify-center hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed">
                                            -
                                        </button>
                                        <span className="text-lg font-medium w-12 text-center">{quantity}</span>
                                        <button
                                            onClick={() => handleQuantityChange(quantity + 1)}
                                            disabled={quantity >= product.stock}
                                            className="w-10 h-10 rounded-lg border border-gray-300 flex items-center justify-center hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed">
                                            +
                                        </button>
                                    </div>
                                </div>
                            )}

                            {/* Add to Cart Button */}
                            <div className="space-y-4">
                                <button
                                    onClick={handleAddToCart}
                                    disabled={product.stock === 0}
                                    className={`w-full flex items-center justify-center space-x-2 py-4 px-6 rounded-lg text-lg font-medium transition-colors ${
                                        product.stock > 0
                                            ? 'bg-blue-600 hover:bg-blue-700 text-white'
                                            : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                                    }`}>
                                    <ShoppingCart className="w-5 h-5" />
                                    <span>{product.stock > 0 ? 'Add to Cart' : 'Out of Stock'}</span>
                                </button>

                                <button
                                    onClick={() => router.push('/products')}
                                    className="w-full py-4 px-6 rounded-lg text-lg font-medium border-2 border-gray-300 text-gray-700 hover:bg-gray-50 transition-colors">
                                    Continue Shopping
                                </button>
                            </div>

                            {/* Features */}
                            <div className="border-t pt-6">
                                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                                    <div className="flex items-center space-x-2">
                                        <Truck className="w-5 h-5 text-green-600" />
                                        <span className="text-sm text-gray-600">Free Shipping</span>
                                    </div>
                                    <div className="flex items-center space-x-2">
                                        <Shield className="w-5 h-5 text-blue-600" />
                                        <span className="text-sm text-gray-600">2 Year Warranty</span>
                                    </div>
                                    <div className="flex items-center space-x-2">
                                        <RotateCcw className="w-5 h-5 text-purple-600" />
                                        <span className="text-sm text-gray-600">30 Day Returns</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Related Products Section */}
                <RelatedProducts currentProductId={product._id} category={product.category} />
            </div>
        </div>
    );
};

// Related Products Component
const RelatedProducts: React.FC<{ currentProductId: string; category: string }> = ({ currentProductId, category }) => {
    const [relatedProducts, setRelatedProducts] = useState<Product[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchRelatedProducts = async () => {
            try {
                setIsLoading(true);
                const response = await axios.get(`${config.BASE_URL}/api/products`);
                const filtered = response.data
                    .filter((p: Product) => p._id !== currentProductId && p.category === category)
                    .slice(0, 4); // Show only 4 related products
                setRelatedProducts(filtered);
            } catch (error) {
                console.error('Error fetching related products:', error);
            } finally {
                setIsLoading(false);
            }
        };

        fetchRelatedProducts();
    }, [currentProductId, category]);

    if (isLoading) {
        return (
            <div className="mt-12">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Related Products</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {[...Array(4)].map((_, i) => (
                        <div key={i} className="bg-gray-200 rounded-lg h-64 animate-pulse"></div>
                    ))}
                </div>
            </div>
        );
    }

    if (relatedProducts.length === 0) return null;

    return (
        <div className="mt-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Related Products</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {relatedProducts.map((product) => (
                    <div
                        key={product._id}
                        className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
                        <div className="relative">
                            <Image
                                src={product.image}
                                alt={product.name}
                                width={200}
                                height={150}
                                className="w-full h-40 object-cover"
                            />
                        </div>
                        <div className="p-4">
                            <h3 className="text-sm font-semibold text-gray-800 mb-2 line-clamp-1">{product.name}</h3>
                            <p className="text-lg font-bold text-blue-600 mb-2">${product.price}</p>
                            <button
                                onClick={() => (window.location.href = `/products/${product._id}`)}
                                className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors">
                                View Details
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ProductDetailsPage;
