
"use client";
import React from 'react';

const ErrorPage = ({ error, reset }) => {
    return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-blue-100 to-indigo-200">
            <div className="bg-white rounded-xl shadow-lg p-8 flex flex-col items-center max-w-md">
                <svg className="w-16 h-16 text-indigo-500 mb-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <h1 className="text-3xl font-bold text-indigo-700 mb-2">Oops! Something went wrong</h1>
                {error && (
                    <div className="bg-red-100 text-red-700 rounded p-2 mb-4 w-full text-center">
                        <strong>Error:</strong> {error.message}
                    </div>
                )}
                <p className="text-gray-600 mb-4 text-center">It looks like you hit a snag. Take a deep breath, grab your notes, and try again. Learning is all about overcoming challenges!</p>
                <button onClick={reset} className="mt-2 px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700 transition">Try Again</button>
                <a href="/" className="mt-2 px-4 py-2 bg-gray-200 text-indigo-700 rounded hover:bg-gray-300 transition">Go Back Home</a>
            </div>
            <p className="mt-8 text-gray-500 text-sm">Study Theme &mdash; Keep calm and keep learning!</p>
        </div>
    );
};

export default ErrorPage;
