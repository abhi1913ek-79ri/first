
"use client";
import Link from "next/link";
import React from "react";

const NotFoundPage = () => {
    return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-blue-100 to-indigo-200">
            <div className="bg-white rounded-xl shadow-lg p-8 flex flex-col items-center max-w-md">
                <svg className="w-16 h-16 text-indigo-500 mb-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <h1 className="text-3xl font-bold text-indigo-700 mb-2">404 - Page Not Found</h1>
                <p className="text-gray-600 mb-4 text-center">Looks like you took a wrong turn in your study journey.<br />Don't worry, even the best learners get lost sometimes!</p>
                <Link href="/" className="mt-2 px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700 transition">Go Back Home</Link>
            </div>
            <p className="mt-8 text-gray-500 text-sm">Study Theme &mdash; Every mistake is a step towards mastery!</p>
        </div>
    );
};

export default NotFoundPage;
