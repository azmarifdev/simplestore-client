'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { ShoppingCart, User, LogOut, Menu, X } from 'lucide-react';

const Navbar = () => {
    const { user, logout } = useAuth();
    const { getTotalItems } = useCart();
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isClient, setIsClient] = useState(false);

    useEffect(() => {
        setIsClient(true);
    }, []);

    return (
        <nav className="bg-white shadow-md sticky top-0 z-50">
            <div className="container mx-auto px-4">
                <div className="flex justify-between items-center h-16">
                    <Link href="/" className="text-2xl font-bold text-gray-800">
                        SimpleStore
                    </Link>

                    {/* Desktop Menu */}
                    <div className="hidden md:flex items-center space-x-8">
                        <Link href="/" className="text-gray-600 hover:text-gray-800 transition-colors">
                            Home
                        </Link>
                        <Link href="/products" className="text-gray-600 hover:text-gray-800 transition-colors">
                            Products
                        </Link>

                        <Link href="/cart" className="relative text-gray-600 hover:text-gray-800 transition-colors">
                            <ShoppingCart className="w-6 h-6" />
                            {isClient && getTotalItems() > 0 && (
                                <span className="absolute -top-2 -right-2 bg-blue-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                                    {getTotalItems()}
                                </span>
                            )}
                        </Link>

                        {isClient && user ? (
                            <div className="flex items-center space-x-4">
                                <Link href="/orders" className="text-gray-600 hover:text-gray-800 transition-colors">
                                    Orders
                                </Link>
                                <div className="flex items-center space-x-2">
                                    <User className="w-5 h-5" />
                                    <span className="text-gray-700">{user.name}</span>
                                </div>
                                <button
                                    onClick={logout}
                                    className="flex items-center space-x-1 text-gray-600 hover:text-gray-800 transition-colors">
                                    <LogOut className="w-5 h-5" />
                                    <span>Logout</span>
                                </button>
                            </div>
                        ) : isClient ? (
                            <div className="flex items-center space-x-4">
                                <Link href="/login" className="text-gray-600 hover:text-gray-800 transition-colors">
                                    Login
                                </Link>
                                <Link
                                    href="/register"
                                    className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
                                    Register
                                </Link>
                            </div>
                        ) : (
                            <div className="flex items-center space-x-4">
                                <div className="w-16 h-8 bg-gray-200 rounded animate-pulse"></div>
                                <div className="w-20 h-8 bg-gray-200 rounded animate-pulse"></div>
                            </div>
                        )}
                    </div>

                    {/* Mobile menu button */}
                    <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
                        {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                    </button>
                </div>

                {/* Mobile Menu */}
                {isMenuOpen && (
                    <div className="md:hidden py-4 border-t">
                        <div className="flex flex-col space-y-4">
                            <Link href="/" className="text-gray-600 hover:text-gray-800">
                                Home
                            </Link>
                            <Link href="/products" className="text-gray-600 hover:text-gray-800">
                                Products
                            </Link>
                            <Link href="/cart" className="flex items-center space-x-2 text-gray-600 hover:text-gray-800">
                                <ShoppingCart className="w-5 h-5" />
                                <span>Cart {isClient && `(${getTotalItems()})`}</span>
                            </Link>

                            {isClient && user ? (
                                <>
                                    <Link href="/orders" className="text-gray-600 hover:text-gray-800">
                                        Orders
                                    </Link>
                                    <div className="flex items-center space-x-2 text-gray-700">
                                        <User className="w-5 h-5" />
                                        <span>{user.name}</span>
                                    </div>
                                    <button
                                        onClick={logout}
                                        className="flex items-center space-x-2 text-gray-600 hover:text-gray-800">
                                        <LogOut className="w-5 h-5" />
                                        <span>Logout</span>
                                    </button>
                                </>
                            ) : isClient ? (
                                <>
                                    <Link href="/login" className="text-gray-600 hover:text-gray-800">
                                        Login
                                    </Link>
                                    <Link href="/register" className="text-gray-600 hover:text-gray-800">
                                        Register
                                    </Link>
                                </>
                            ) : (
                                <div className="animate-pulse">
                                    <div className="h-4 bg-gray-200 rounded w-20 mb-2"></div>
                                    <div className="h-4 bg-gray-200 rounded w-24"></div>
                                </div>
                            )}
                        </div>
                    </div>
                )}
            </div>
        </nav>
    );
};

export default Navbar;
