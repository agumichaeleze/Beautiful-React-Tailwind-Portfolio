import { ArrowUp } from "lucide-react";


function Footer () {
        return (
            <footer className="relative bg-gray-900 text-gray-300 py-6 mt-16">
                <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between px-6">
                    
                    {/* Copyright */}
                    <p className="text-sm text-center md:text-left">
                    &copy; {new Date().getFullYear()}
                    <span className="text-purple-500 font-semibold">
                        KingMichaelTech.co
                    </span>
                    . All Rights Reserved.
                    </p>

                    {/* Scroll to top button */}
                    <a href="#hero"
                        className="mt-4 md:mt-0 inline-flex items-center justify-center p-3 rounded-full bg-purple-600 text-white shadow-md hover:bg-purple-700 transition transform hover:scale-110">
                        <ArrowUp size={18} />
                    </a>
                </div>
            </footer>
        );
}
export default Footer