import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { db, doc, setDoc, getDoc } from "../config/firebase";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const CLOUD_NAME = "dkbqwnc8i";
const UPLOAD_PRESET = "12121212";

const File = () => {
    const [saving, setSaving] = useState(false);
    const inpref = useRef(null);
    const [uploaded, setUploaded] = useState([]);
    const [loading, setLoading] = useState(false);

    // 📥 Fetch files from Firestore
    useEffect(() => {
        async function fetchFiles() {
            try {
                const docRef = doc(db, "Files", "LA");
                const docSnap = await getDoc(docRef);
                if (docSnap.exists()) {
                    setUploaded(docSnap.data().file || []);
                    toast.info("Fetched saved files.", { position: "top-center" });
                } else {
                    toast.warning("No saved files found.", { position: "top-center" });
                }
            } catch (error) {
                toast.error("Error fetching files!", { position: "top-center" });
                console.error(error);
            }
        }
        fetchFiles();
    }, []);

    // 📤 Upload files to Cloudinary
    const handleFileChange = async (e) => {

        const selectedFiles = Array.from(e.target.files);
        if (selectedFiles.length === 0) return;

        setLoading(true);
        toast.info("Uploading files...", { position: "top-center" });

        const uploadedData = [];

        for (const file of selectedFiles) {
            const formData = new FormData();
            formData.append("file", file);
            formData.append("upload_preset", UPLOAD_PRESET);

            try {
                const res = await fetch(
                    `https://api.cloudinary.com/v1_1/${CLOUD_NAME}/upload`,
                    {
                        method: "POST",
                        body: formData,
                    }
                );
                const data = await res.json();
                uploadedData.push({
                    name: file.name,
                    url: data.secure_url,
                    type: file.type,
                });
            } catch (error) {
                toast.error(`Upload failed: ${file.name}`, { position: "top-center" });
                console.error("Upload failed:", error);
            }
        }

        setUploaded((prev) => [...prev, ...uploadedData]);
        e.target.value = "";
        setLoading(false);

        toast.success("✅ Files uploaded successfully!", { position: "top-center" });
    };

    // 💾 Save to Firestore
    // 💾 Save to Firestore
    const save = async () => {
        setSaving(true); // disable button
        try {
            await setDoc(doc(db, "Files", "LA"), {
                file: uploaded,
            });
            toast.success("✅ Files saved to Firestore!", { position: "top-center" });
        } catch (error) {
            toast.error("Error saving files!", { position: "top-center" });
            console.error(error);
        } finally {
            setSaving(false); // re-enable button
        }
    };


    // 🧹 Clear all files
    // 🧹 Clear all files from UI and Firestore
    const clearAll = async () => {
        try {
            // Clear Firestore document data
            await setDoc(doc(db, "Files", "LA"), {
                file: [], // set file array empty
            });

            // Clear UI state
            setUploaded([]);

            toast.success("🧹 All files removed from Firestore!", { position: "top-center" });
        } catch (error) {
            console.error("Error clearing files:", error);
            toast.error("Failed to clear files from Firestore!", { position: "top-center" });
        }
    };


    return (
        <main className="flex-grow p-4 sm:p-8 lg:p-12">
            {/* Toast Notification Container */}
            <ToastContainer
                position="top-center"
                autoClose={2000}
                hideProgressBar={false}
                newestOnTop={true}
                closeOnClick
                pauseOnHover
                theme="colored"
            />

            <div className="max-w-6xl mx-auto my-8 bg-white rounded-xl shadow-2xl overflow-hidden min-h-[500px]">
                <div className="flex h-full">
                    {/* Sidebar */}
                    <aside className="w-20 bg-gray-50 border-r border-gray-100 flex flex-col items-center py-6 space-y-8">
                        <Link to={"/"}>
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

                    {/* Main Section */}
                    <section className="flex-1 p-10">
                        <h1 className="text-5xl font-bold text-gray-900 mb-8">Files</h1>

                        {/* Hidden File Input */}
                        <input
                            type="file"
                            ref={inpref}
                            onChange={handleFileChange}
                            className="hidden"
                            multiple
                        />

                        {/* Drop Zone */}
                        <div
                            onClick={() => inpref.current.click()}
                            className="border-2 border-dashed border-gray-300 rounded-2xl flex flex-col justify-center items-center py-24 text-center transition hover:border-indigo-400 hover:bg-indigo-50 cursor-pointer"
                        >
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
                                {loading
                                    ? "Uploading files..."
                                    : "Click or drag files to upload (5MB max each)"}
                            </p>
                        </div>

                        {/* Uploaded File Cards */}
                        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6 mt-10">
                            {uploaded.map((file, index) => (
                                <div
                                    key={index}
                                    className="bg-gray-50 border rounded-xl shadow-sm p-4"
                                >
                                    {file.type?.startsWith("image/") ? (
                                        <img
                                            src={file.url}
                                            alt={file.name}
                                            className="w-full h-48 object-cover rounded-lg mb-3"
                                        />
                                    ) : (
                                        <div className="h-48 flex items-center justify-center bg-gray-100 text-gray-500 rounded-lg mb-3">
                                            <span>📄</span>
                                        </div>
                                    )}
                                    <h3 className="font-semibold text-gray-700 truncate">
                                        {file.name}
                                    </h3>
                                    <a
                                        href={file.url}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="text-indigo-600 text-sm hover:underline"
                                    >
                                        View File
                                    </a>
                                </div>
                            ))}
                        </div>

                        {/* Buttons */}
                        <div className="flex justify-end gap-4 mt-10">
                            <button
                                onClick={clearAll}
                                className="px-8 py-3 rounded-xl border border-gray-300 bg-white text-gray-700 font-semibold hover:bg-gray-100 transition"
                            >
                                Clear
                            </button>
                            <button
                                onClick={save}
                                disabled={saving}
                                className={`px-8 py-3 rounded-xl font-semibold transition ${saving
                                    ? "bg-gray-400 text-white cursor-not-allowed"
                                    : "bg-indigo-600 text-white hover:bg-indigo-700"
                                    }`}
                            >
                                {saving ? "Saving..." : "Save to Firestore"}
                            </button>

                        </div>
                    </section>
                </div>
            </div>
        </main>
    );
};

export default File;
