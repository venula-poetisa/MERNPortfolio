import { useEffect, useState } from "react";

function Projects() {

    const [projects, setProjects] = useState([]);

    useEffect(() => {
        loadProjects();
    }, []);

    async function loadProjects() {

        const response = await fetch("http://localhost:5000/projects");

        const data = await response.json();

        setProjects(data);

    }

    return (

        <div id="projects">

            <h2>Projects</h2>

            <div id="cardcontent">

                {projects.map((project) => (

                    <div className="cards" key={project._id}>

                        

                        <h3>{project.title}</h3>

                        {project.image &&

                            <img
                                src={`http://localhost:5000/uploads/${project.image}`}
                                alt={project.title}
                            />

                        }

                        <p><b>{project.technologies}</b></p>

                        <p>{project.description}</p>

                        

                        {project.features &&

                            <ul>

                                {project.features
                                    .split("\n")
                                    .map((feature, index) => (

                                        <li key={index}>
                                            {feature}
                                        </li>

                                    ))}

                            </ul>

                        }

                        {project.projectLink &&

                            <a
                                href={project.projectLink}
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                View Project
                            </a>

                        }

                    </div>

                ))}

            </div>

        </div>

    );

}

export default Projects;