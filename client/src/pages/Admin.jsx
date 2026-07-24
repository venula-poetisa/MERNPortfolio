import { Link } from "react-router-dom";
import { useEffect, useState } from "react";

function Admin({ dark, setDark }) {

    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [technologies, setTechnologies] = useState("");
    const [features, setFeatures] = useState("");
    const [image, setImage] = useState(null);
    const [projectLink, setProjectLink] = useState("");
    const [editingId, setEditingId] = useState(null);


    const [projects, setProjects] = useState([]);

    async function loadProjects() {

        const response = await fetch("http://localhost:5000/projects");
        const data = await response.json();

        setProjects(data);

    }

    useEffect(() => {
        loadProjects();
    }, []);

    async function saveProject() {

        const formData = new FormData();

        formData.append("title", title);
        formData.append("description", description);
        formData.append("technologies", technologies);
        formData.append("features", features);
        formData.append("projectLink", projectLink);

        if (image) {
            formData.append("image", image);
        }

        if (editingId) {

            await fetch(`http://localhost:5000/projects/${editingId}`, {

                method: "PUT",

                body: formData

            });

            alert("Project Updated!");

            setEditingId(null);

        } else {

            await fetch("http://localhost:5000/projects", {

                method: "POST",

                body: formData

            });

            alert("Project Added!");

        }

        setTitle("");
        setDescription("");
        setTechnologies("");
        setFeatures("");
        setImage(null);
        setProjectLink("");

        loadProjects();

    }

    async function deleteProject(id) {

        await fetch(`http://localhost:5000/projects/${id}`, {

            method: "DELETE"

        });

        loadProjects();

    }

    return (

            <div className="admin-container">

                <Link
                    to="/"
                    className="backBtn"
                >
                    ← Back to Portfolio
                </Link>
                <h1>Admin Panel</h1>

                <input
                    placeholder="Project Title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                />

                <br /><br />

                <textarea
                    placeholder="Description"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                />

                <br /><br />

                <input
                    placeholder="Technologies"
                    value={technologies}
                    onChange={(e) => setTechnologies(e.target.value)}
                />

                <br /><br />

                <textarea
                    placeholder="Features (one per line)"
                    value={features}
                    onChange={(e) => setFeatures(e.target.value)}
                />

                <br /><br />

                <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => setImage(e.target.files[0])}
                />

                <br /><br />

                <input
                    placeholder="Project Link"
                    value={projectLink}
                    onChange={(e) => setProjectLink(e.target.value)}
                />

                <br /><br />

                <button onClick={saveProject}>
                    Save Project
                </button>

                <hr />

                <h2>Current Projects</h2>

                {projects.map((project) => (

                    <div className="project-item" key={project._id}>

                        <h3>{project.title}</h3>

                        <button
                            onClick={() => {

                                setEditingId(project._id);

                                setTitle(project.title);
                                setDescription(project.description);
                                setTechnologies(project.technologies);
                                setFeatures(project.features);
                                setImage(null);
                                setProjectLink(project.projectLink);

                            }}
                        >
                            Edit
                        </button>

                        <button
                            onClick={() => deleteProject(project._id)}
                        >
                            Delete
                        </button>

                        <hr />

                    </div>

                ))}

            </div>
        

    );

}

export default Admin;