import { ArrowBigLeft, ArrowBigRight, ExternalLink, Github } from "lucide-react";

function ProjectSection () {

        const projects = [
            {   id: 1,
                title: "orbite Analystics Dashboard",
                description: "interactive dashboard",
                image: "/projects/project1.png",
                tags: ["TypeScript", "Next.js", "D3.js" ],
                demoUrl: "#",
                githubUrl: "#"
            },

            {   id: 2,
                title: "saas landing page",
                description: "beautiful landing page",
                image: "/projects/project2.png",
                tags: ["React", "Tailwind CSS", "Supabase" ],
                demoUrl: "#",
                githubUrl: "#"
            },

            {   id: 3,
                title: "Analystics Dashboard",
                description: "interactive dashboard",
                image: "/projects/project3.png",
                tags: ["TypeScript", "Next.js", "D3.js" ],
                demoUrl: "#",
                githubUrl: "#"
            }
        ]

    return(
        <section id="projects" className="py-24 px-5 relative">
            <div className="mx-auto max-w-6xl">
                <h2 className="text-xl md:text-4xl font-bold mb-4 text-center">
                    Featured <span className="text-purple-950"> Projects</span>
                </h2>
                <p className="text-center mx-auto text-blue-400 text-2xl md:text-3xl max-w-2xl mb-12">
                    Here is my recent projects. Each porject was carefully crafted with attention to details, performance and experience
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                    {projects.map((project) => (
                        <div key={project.id}
                        className="rounded-lg overflow-hidden shadow hover:shadow-lg transition">

                            {/* Images */}
                            <div className="h-48 overflow-hidden ">
                                <img 
                                src={project.image} 
                                alt={project.title} 
                                className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"/>                                
                            </div>

                            <div className="p-5">
                                <h3 className="text-xl font-semibold">{project.title}</h3>
                                <p className="text-gray-600 mb-3">{project.description}</p>

                                   {/* Tags */}
                                <div className="flex flex-wrap gap-2 mb-4">
                                    {project.tags.map((tag) => (
                                        <span className="text-sm bg-gray-100 text-gray-700 px-2 py-1 rounded">
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            </div>

                                {/* Links */}
                            <div className="flex justify-between items-center">
                                <div className="flex space-x-3 pl-5 mb-5">
                                    <a href={project.demoUrl} 
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-blue-600 hover:underline">
                                        <ExternalLink size={18}/>
                                        <p className="text-xs">Demo</p>
                                    </a>
                                    <a href={project.githubUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-gray-800 hover:underline">
                                        <Github size={18}/>
                                        <p className="text-xs">Github</p>
                                    </a>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="mt-12">
                    <a href="https://github.com/agumichaeleze" 
                    className="flex space-x-5 gap-2 items-center mx-auto  w-fit bg-blue-700 text-2xl md:text-3xl rounded-2xl py-2 px-5 text-white"
                    target="_blank"
                    rel="noopener noreferrer">
                        Check my Github
                        <ArrowBigRight size={18} />
                    </a>
                </div>
            </div>
        </section>
    );
}

export default ProjectSection


