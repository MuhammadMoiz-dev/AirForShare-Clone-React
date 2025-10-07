import { useEffect, useRef } from 'react';
import { db, setDoc, doc, getDoc } from './config/firebase';
import Swal from 'sweetalert2';
import './App.css';



const SocialIcon = ({ pathD }) => (
  <a href="#" className="mx-2 text-gray-500 hover:text-gray-700 transition duration-150">
    <svg fill="currentColor" viewBox="0 0 24 24" className="w-6 h-6">
      <path d={pathD} />
    </svg>
  </a>
);


const App = () => {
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

      Swal.fire({
        title: "Add Successfully",
        text: "You clicked the button!",
        icon: "success"
      });
    })
  }
  async function del() {
    await setDoc(doc(db, "Airforshare", "LA"), {
      value: ''

    }).then(() => {
      inpref.current.value = ''
      Swal.fire({
        title: "Delete Successfully",
        text: "You clicked the button!",
        icon: "error"
      });
    })
  }


  return (
    <div className="min-h-screen bg-gray-50 font-sans antialiased flex flex-col">

      {/* 1. Header (Navbar) */}
      <header className="w-full bg-white shadow-sm sticky top-0 z-10 border-b border-gray-100">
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
      </header>

      {/* 2. Main Content Card Area */}
      <main className="flex-grow p-4 sm:p-8 lg:p-12">
        {/* White Card container, centered and large with a distinct shadow */}
        <div className="max-w-6xl mx-auto my-8 bg-white rounded-xl shadow-2xl overflow-hidden min-h-[500px]">
          <div className="flex h-full">

            {/* Left Sidebar (Icons Panel) - Narrow and white */}
            <div className="w-20 p-4 border-r border-gray-100 flex flex-col items-center space-y-8 bg-white">
              {/* Hamburger Menu Icon - Darker color to indicate selection/interactivity */}
              <div className="p-2 mt-2 text-gray-700">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-8 w-8"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </div>

              {/* Document Icon - Lighter gray color */}
              <div className="p-2 text-gray-400">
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
              </div>
            </div>

            {/* Main Input and Content Area */}
            <div className="flex-grow p-10 relative">
              {/* Heading: "Text" - Very large and bold */}
              <h1 className="text-6xl font-extrabold text-gray-900 mb-6 tracking-tight">
                Text
              </h1>

              {/* Text Area for input */}
              <textarea
                ref={inpref}
                className="w-full text-lg text-gray-700 placeholder-gray-400 resize-none focus:outline-none h-[calc(100%-120px)]"
                placeholder="Type something..."
                rows={10}
                style={{ minHeight: '300px' }}
              ></textarea>

              {/* Save Button - Positioned absolutely at the bottom right */}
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
        </div>
      </main>

      {/* 3. Footer */}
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
    </div>
  );
};

export default App;

