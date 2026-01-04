import React from 'react';
import Navbar from './Navbar';

const Layout = ({ children }) => {
    return (
        <div className="min-h-screen bg-brand-black text-white selection:bg-neon-purple selection:text-white">
            <Navbar />
            <main className="pt-16 min-h-[calc(100vh-64px)]">
                {children}
            </main>
        </div>
    );
};

export default Layout;
