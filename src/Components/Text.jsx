import React from 'react'
import { useEffect, useRef } from 'react';
import { db, setDoc, doc, getDoc } from '../config/firebase';
import Swal from 'sweetalert2';
import { Link } from 'react-router-dom';
import { toast, ToastContainer } from "react-toastify";





function Text() {
    const inpref = useRef('')
    useEffect(() => {
        async function fetch() {

            const docRef = doc(db, "Airforshare", "LA");
            const docSnap = await getDoc(docRef);

            if (docSnap.exists()) {
                inpref.current.value = docSnap.data().value
            }
        }
        fetch()
    }, [])

    async function Save() {
        await setDoc(doc(db, "Airforshare", "LA"), {
            value: inpref.current.value

        }).then(() => {
            toast.info("Add Successfully", { position: "top-center" });
        })
    }
    async function del() {
        await setDoc(doc(db, "Airforshare", "LA"), {
            value: ''

        }).then(() => {
            inpref.current.value = ''
            toast.error("Delete Successfully", { position: "top-center" });

        })
    }


    return (
        < main className="flex-grow p-4 sm:p-8 lg:p-12" >
            <ToastContainer
                position="top-center"
                autoClose={2000}
                hideProgressBar={false}
                newestOnTop={true}
                closeOnClick
                pauseOnHover
                theme="colored"
            />
            < div className="max-w-6xl mx-auto my-8 bg-white rounded-xl shadow-2xl overflow-hidden min-h-[500px]" >
                <div className="flex h-full">

                    <aside className="w-20 bg-gray-50 border-r border-gray-100 flex flex-col items-center py-6 space-y-8">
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

                        <Link to={'/file'}>
                            <button className="hover:text-indigo-700 transition">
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
                        </Link>
                    </aside>

                    <div className="flex-grow p-10 relative">
                        <h1 className="text-6xl font-extrabold text-gray-900 mb-6 tracking-tight">
                            Text
                        </h1>
                        <textarea
                            ref={inpref}
                            className="w-full text-lg text-gray-700 placeholder-gray-400 resize-none focus:outline-none h-[calc(100%-120px)]"
                            placeholder="Type something..."
                            rows={10}
                            style={{ minHeight: '300px' }}
                        ></textarea>
                        <div className="absolute bottom-10 flex gap-3  right-10">
                            <button onClick={del} className="px-10 py-3  text-lg font-semibold text-gray-700 bg-white border border-gray-300 rounded-xl shadow-lg hover:shadow-xl transition duration-300 ease-in-out">
                                Delete
                            </button>
                            <button onClick={Save} className="px-10 py-3 text-lg font-semibold text-gray-700 bg-white border border-gray-300 rounded-xl shadow-lg hover:shadow-xl transition duration-300 ease-in-out">
                                Save
                            </button>
                        </div>
                    </div>
                </div>
            </div >
        </main >
    )
}

export default Text
