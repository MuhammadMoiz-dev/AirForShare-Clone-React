import React from 'react'

function NavBar() {
    return (
        < header className="w-full bg-white shadow-sm sticky top-0 z-10 border-b border-gray-100" >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex justify-between items-center">
                {/* Logo 'a' - Dark blue/indigo color and large font */}
                <div className="flex-shrink-0">
                    <a href="#" className="text-4xl font-extrabold text-indigo-600 leading-none">
                        AirForShare
                    </a>
                </div>



                <div>
                    <button>Login / Register</button>
                </div>
            </div>
        </header >
    )
}

export default NavBar
