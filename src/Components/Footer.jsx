import React from 'react'


const SocialIcon = ({ pathD }) => (
    <a href="#" className="mx-2 text-gray-500 hover:text-gray-700 transition duration-150">
        <svg fill="currentColor" viewBox="0 0 24 24" className="w-6 h-6">
            <path d={pathD} />
        </svg>
    </a>
);


function Footer() {
    return (
        <footer className="w-full py-8 text-center bg-gray-50 mt-auto">
            {/* Copyright Text */}
            <p className="text-sm text-gray-500 mb-2">
                &copy; 2011-2025 AirForShare.com
            </p>
            {/* Made By text */}
            <p className="text-sm text-gray-500 mb-4">
                Made in <span className="font-semibold text-gray-600 hover:text-red-600 transition duration-150 cursor-pointer">BirdsCorp.com</span> with <span className="text-red-500">♥</span>
            </p>
            {/* Social Media Icons */}
            <div className="flex justify-center mt-4">
                {/* Facebook Icon path (Simplified) */}
                <SocialIcon pathD="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15h-3v-3h3v-2c0-3 1.85-4.5 4.32-4.5.96 0 1.94.18 1.94.18V7.5h-1.5c-1.4 0-1.83.87-1.83 1.76V12h3.38l-.54 3h-2.84v6.8c4.56-.93 8-4.96 8-9.8z" />
                {/* Twitter Icon path (Simplified) */}
                <SocialIcon pathD="M22.46 6c-.73.33-1.51.55-2.33.64.84-.5 1.49-1.3 1.8-2.28-.79.47-1.67.8-2.61.98-.75-.8-1.81-1.3-3-1.3-2.27 0-4.11 1.84-4.11 4.11 0 .32.04.64.11.94C8.01 9.4 4.25 7.47 1.7 4.54c-.34.58-.53 1.25-.53 1.96 0 1.42.72 2.68 1.81 3.41-.66-.02-1.28-.2-1.82-.5v.05c0 1.99 1.42 3.65 3.3 4.03-.35.1-.72.15-1.11.15-.27 0-.53-.03-.79-.07.52 1.63 2.05 2.81 3.86 2.85-1.41 1.11-3.19 1.78-5.12 1.78-.33 0-.65-.02-.97-.06C3.3 20.3 5.75 21 8.35 21c9.73 0 15.03-8.06 15.03-15.03 0-.23-.01-.46-.03-.69.83-.6 1.55-1.34 2.12-2.19z" />
            </div>
        </footer>
    )
}

export default Footer
