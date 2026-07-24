import cv from "../assets/cv.pdf";


function Home (){
    return(
        <>
        <div id="intro">
        <h1>Hi, Venuri here</h1>
        <p>A BIT and BSc undergraduate passionate
            about technology, software development, and building practical digital
            solutions.
            Currently learning Java, JavaScript, MERN Stack, MySQL, and modern
            web technologies.
        </p>

        <a href="mailto:venurivethmini2005@gmail.com">Say Hi!</a>
        <a href={cv} target="_blank" rel="noopener noreferrer" className="cv-button">
            View Resume
        </a>


    </div>
        
        </>
    );
}
export default Home;
