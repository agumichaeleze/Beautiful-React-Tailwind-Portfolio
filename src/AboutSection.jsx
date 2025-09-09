// import { Briefcase, Code, User } from "lucide-react";


// function AboutSection () {
//     return(
//         <section id="about" className="py-24 px-5 relative">
//             <div className="max-w-6xl mx-auto">
//                 <h2 className="text-3xl md:text-4xl font-bold text-center mb-5">
//                     About <span className="text-purple-950"> Me</span>
//                 </h2>

//                 <div className="grid grid-cols-1 md:grid-cols-2 space-y-5">
//                     <div className="space-y-6">
//                         <h3 className="text-2xl font-semibold">Passionate Web Developer & A Tech Creator</h3>
//                         <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam facilis dolores consequuntur, inventore nulla sequi iste magnam alias quos earum cupiditate a neque possimus distinctio amet optio illo fuga autem.</p>
//                         <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Perferendis rerum est voluptas modi voluptatibus qui error quam ex unde provident veniam, minima at? Adipisci dicta laborum optio ut magni sit!
//                         </p>
//                         <div className="flex flex-col sm:flex-row gap-4 justify-center">
//                             <a href="#contact" className="bg-blue-700 text-2xl md:text-3xl rounded-2xl py-2 px-5 text-white text-center">
//                                 Get In Touch
//                             </a>
//                             <a href="#contact" className="bg-blue-700/30 text-2xl md:text-3xl rounded-2xl py-2 px-5 text-white hover:bg-blue-700/55 transition-colors duration-500 text-center ">
//                                 Download CV
//                             </a>
//                         </div>
//                     </div>

//                     <div className="grid grid-cols-1">
//                         <div className="hover:bg-slate-100 p-6">
//                             <div className="flex items-start gap-4">
//                                 <div className="p-3 rounded-full bg-blue-900">
//                                     <Code className="h-6 w-6 text-blue-500"/>
//                                 </div>
//                                 <div className="text-left">
//                                     <h4 className="text-lg font-semibold">Web Development</h4>
//                                     <p>Creating Responsive Websites and web applications with mordern framworks</p>
//                                 </div>
//                             </div>
//                         </div>

//                         <div className="hover:bg-slate-100 dark:hover:bg-slate-400  p-6">
//                              <div className="flex items-start gap-4">
//                                 <div className="p-3 rounded-full bg-blue-900">
//                                     <User className="h-6 w-6 text-blue-500"/>
//                                 </div>
//                                  <div className="text-left">
//                                     <h4 className="text-lg font-semibold">UI/UX Design</h4>
//                                     <p>Creating Responsive Websites and web applications with mordern framworks</p>
//                                 </div>
//                             </div>
//                         </div>

//                         <div className="hover:bg-slate-100 p-6">
//                              <div className="flex items-start gap-4">
//                                 <div className="p-3 rounded-full bg-blue-900">
//                                     <Briefcase className="h-6 w-6 text-blue-500"/>
//                                 </div>
//                                  <div className="text-left">
//                                     <h4 className="text-lg font-semibold">Project Management</h4>
//                                     <p>Creating Responsive Websites and web applications with mordern framworks</p>
//                                 </div>
//                             </div>
//                         </div>
//                     </div>
//                 </div>
//             </div>
//         </section>
//     );
// }

// export default AboutSection



import { Briefcase, Code, User } from "lucide-react";

function AboutSection() {
  return (
    <section id="about" className="py-24 px-5 relative">
      <div className="max-w-6xl mx-auto">
        {/* Heading */}
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
          About <span className="text-blue-600 dark:text-blue-400">Me</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {/* Left Content */}
          <div className="space-y-6 text-center md:text-left">
            <h3 className="text-2xl font-semibold">
              Passionate Web Developer & Tech Creator
            </h3>
            <p className="text-gray-950 dark:text-gray-300 leading-relaxed">
              I build responsive, scalable, and engaging web applications
              using modern frameworks. I enjoy transforming ideas into
              interactive experiences.
            </p>
            <p className="text-gray-950 dark:text-gray-300 leading-relaxed">
              With expertise in both frontend and backend, I bridge creativity
              and logic. My goal is to design user-friendly products while
              writing clean, maintainable code.
            </p>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <a
                href="#contact"
                className="bg-blue-600 hover:bg-blue-700 text-white text-lg font-medium rounded-xl py-3 px-6 text-center shadow-md transition-colors duration-300"
              >
                Get In Touch
              </a>
              <a
                href="#contact"
                className="bg-blue-600 dark:hover:bg-blue-600/100 hover:text-white text-blue-700 dark:text-blue-300 text-lg font-medium rounded-xl py-3 px-6 text-center shadow-md transition-colors duration-300"
              >
                Download CV
              </a>
            </div>
          </div>

          {/* Right Content (Cards) */}
          <div className="grid gap-6">
            {/* Card 1 */}
            <div className="p-6 rounded-2xl bg-white dark:bg-gray-800 shadow-md hover:shadow-xl transition-shadow duration-300">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-full bg-blue-100 dark:bg-blue-900">
                  <Code className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-gray-600 dark:text-gray-300">Web Development</h4>
                  <p className="text-gray-600 dark:text-gray-300 text-sm">
                    Building responsive websites and scalable web apps using
                    modern frameworks and best practices.
                  </p>
                </div>
              </div>
            </div>

            {/* Card 2 */}
            <div className="p-6 rounded-2xl bg-white dark:bg-gray-800 shadow-md hover:shadow-xl transition-shadow duration-300">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-full bg-blue-100 dark:bg-blue-900">
                  <User className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-gray-600 dark:text-gray-300">UI/UX Design</h4>
                  <p className="text-gray-600 dark:text-gray-300 text-sm">
                    Designing intuitive, accessible, and user-focused digital
                    experiences with modern design tools.
                  </p>
                </div>
              </div>
            </div>

            {/* Card 3 */}
            <div className="p-6 rounded-2xl bg-white dark:bg-gray-800 shadow-md hover:shadow-xl transition-shadow duration-300">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-full bg-blue-100 dark:bg-blue-900">
                  <Briefcase className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-gray-600 dark:text-gray-300">Project Management</h4>
                  <p className="text-gray-600 dark:text-gray-300 text-sm">
                    Coordinating projects efficiently with agile methodologies
                    to deliver quality software on time.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default AboutSection;
