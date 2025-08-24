import Link from 'next/link'
import React from 'react'


const Header = () => {
    return (
        <nav className="bg-white shadow-md">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-16 items-center">
                    <div className="flex-shrink-0">
                        <Link href="/" className="text-xl font-bold text-blue-600">Logo</Link>
                    </div>
                    <div>
                        <ul className="flex space-x-6">
                            <li>
                                <Link href="/" className="text-gray-700 hover:text-blue-600">Home</Link>
                            </li>
                            <li>
                                <Link href="/about" className="text-gray-700 hover:text-blue-600">About</Link>
                            </li>
                            <li>
                                <Link href="/services" className="text-gray-700 hover:text-blue-600">Services</Link>
                            </li>
                            <li>
                                <Link href="/contact" className="text-gray-700 hover:text-blue-600">Contact</Link>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </nav>
    );
}

export default Header
