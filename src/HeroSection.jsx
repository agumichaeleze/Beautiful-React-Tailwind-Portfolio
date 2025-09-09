import { ArrowDown } from "lucide-react";

function HeroSection () {
    return(
        <section id="hero" className=" relative min-h-screen flex flex-col items-center justify-center px-5">
            <div className="container mx-auto max-w-6xl text-center z-10">
                <div className="space-y-5">
                    <h1 className="text-4xl md:text-6xl font-bold">
                    <span className="">HI, I'M </span>
                    <span className="text-purple-950">AGU MICHAEL </span>
                    <span>EZE</span>
                </h1>

                <p className="text-lg md:text-xl mx-auto max-2-2xl">I create web sites with moderm technologies.
                    Specializing in front-end development, I build interfaces that are both beautiful and function
                </p>

                <div className="mt-2">
                    <a href="#projects" 
                    className="bg-blue-700 text-2xl md:text-3xl rounded-2xl py-2 px-5 text-white"> 
                        View My Works
                    </a>
                </div>
                </div>
            </div>

            <div className="absolute bottom-8 flex flex-col items-center  mx-auto justify-center ">
                <span className="text-sm md:text-2xl mb-2">Scroll</span>
                <ArrowDown className="h-5 w-5 text-blue-700"/>
            </div>
        </section>
    );
}
export default HeroSection