import cv from "../assets/cv.pdf";

function Navbar(){
    return(
        <>
        
<div id="header">
        <div id="navigation">
            <a href="/">Venuri V.</a>
            <a href="#intro">Home</a>
            <a href="#about">About</a>
            <a href="#edu">Education</a>
            <a href="#exp">Experience</a>
            <a href="#skills">Skills</a>
            <a href="#projects">Projects</a>
            <a href="/admin">Admin</a>
        </div>

        <div id="contact">

            <a href="mailto:venurivethmini2005@gmail.com" target="_blank" rel="noopener noreferrer" title="Email">
                <i className="fa-solid fa-envelope"></i>
            </a>

            <a href="https://github.com/venula-poetisa" target="_blank" rel="noopener noreferrer" title="GitHub">
                <i className="fa-brands fa-github"></i>
            </a>

            <a href="https://www.linkedin.com/in/venuri-vethmini-04157228a" target="_blank" rel="noopener noreferrer" title="LinkedIn">
                <i className="fa-brands fa-linkedin"></i>
            </a>

            
            <a href={cv} target="_blank" rel="noopener noreferrer" title="Resume">
                <i className="fa-solid fa-file-lines"></i>
            </a>

        </div>

    </div>
        </>
    );
}

export default Navbar;
