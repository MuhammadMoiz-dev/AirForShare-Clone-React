import React, { useRef } from "react";
import { Link } from "react-router-dom";

const File = () => {
    const inpref = useRef("");

    return (
        <main className="min-h-screen bg-gray-50 flex flex-col items-center py-10">
            {/* Card Container */}
            <div className="w-full max-w-5xl bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100">
                <div className="flex h-full">
                    {/* Sidebar */}
                    <aside className="w-20 bg-gray-50 border-r border-gray-100 flex flex-col items-center py-6 space-y-8">
                        {/* Menu Icon */}
                        <Link to={'/'}>
                            <button className="text-gray-600 hover:text-indigo-600 transition">
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    className="h-7 w-7"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    stroke="currentColor"
                                    strokeWidth={2}
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        d="M4 6h16M4 12h16M4 18h16"
                                    />
                                </svg>
                            </button>
                        </Link>

                        {/* Document Icon */}
                        <button className="text-indigo-500 hover:text-indigo-700 transition">
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                className="h-8 w-8"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                                strokeWidth={2}
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                                />
                            </svg>
                        </button>
                    </aside>

                    {/* Main Content */}
                    <section className="flex-1 p-10">
                        {/* Header */}
                        <h1 className="text-5xl font-bold text-gray-900 mb-8">Files</h1>

                        {/* Drop Zone (Styled Like Upload UI) */}
                        <div className="border-2 border-dashed border-gray-300 rounded-2xl flex flex-col justify-center items-center py-24 text-center transition hover:border-indigo-400 hover:bg-indigo-50">
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                className="h-12 w-12 text-indigo-400 mb-4"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                                strokeWidth={2}
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    d="M7 16a4 4 0 01-.88-7.9A5 5 0 1115.9 6h.1a5 5 0 011 9.9H7z"
                                />
                            </svg>
                            <p className="text-gray-500 text-lg">
                                Drag and drop any files up to <span className="font-semibold">2 files, 5MB each</span>{" "}
                                or <span className="text-indigo-600 cursor-pointer hover:underline">Browse</span>
                            </p>
                            <p className="text-gray-400 mt-2">
                                <span className="text-indigo-500 cursor-pointer hover:underline">Upgrade</span> to get more space
                            </p>
                        </div>

                        {/* Bottom Buttons */}
                        <div className="flex justify-end gap-4 mt-10">
                            <button className="px-8 py-3 rounded-xl border border-gray-300 bg-white text-gray-700 font-semibold hover:bg-gray-100 transition">
                                Delete
                            </button>
                            <button className="px-8 py-3 rounded-xl bg-indigo-600 text-white font-semibold hover:bg-indigo-700 transition">
                                Save
                            </button>
                        </div>
                    </section>
                </div>
            </div>
        </main>
    );
};

export default File;
