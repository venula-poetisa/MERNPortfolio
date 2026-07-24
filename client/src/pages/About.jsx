import me from "../assets/me.jpg";

function About (){
    return(
        <>
        
{/*ABT*/}
    <div id="about">
        <h2>About me</h2>
        <div id="contentbox">
            <div id="aboutmecontent">
                <p>
                    I am an undergraduate currently pursuing a Bachelor of Information
                    Technology (BIT) and a Bachelor of Science in
                    Physical Science-ICT. My studies have provided me with a strong
                    foundation in programming, database management, information systems,
                    and software development.
                </p>
                Here are some technologies I have been working with:
                <ul>
                    <li>Java</li>
                    <li>Java Swing</li>
                    <li>JavaScript</li>
                    <li>MERN Stack</li>
                    <li>HTML+CSS</li>
                    <li>MySQL</li>

                </ul>

                <p>
                    In my free time, I enjoy reading fiction, exploring new technologies,
                    and spending time with my cat. I'm also a big fan of music,
                    language learning, and discovering new ways to challenge myself
                    both inside and outside the classroom.

                </p>
            </div>
            <div id="aboutmepic">
                <img src={me} height="300px" width="300px"/>
            </div>
        </div>

    </div>

    {/*EDUCATIONNN*/}
    <div id="edu">
        <h2>Education</h2>
        <ul>
            <li>
                Bachelor of Information Technology
                <a href="https://bit.lk" target="_blank">(BIT)</a> - University of Colombo
                School of Computing
                <a href="https://ucsc.cmb.ac.lk/" target="_blank">(UCSC)</a>
            </li>
            <li>
                Bsc. Physical Science - Information and Communication Technology
                <a href="https://science.sjp.ac.lk/information-and-communication-technology-ict/" target="_blank">
                    (ICT)</a> -
                University of Sri Jayewardenepura
                <a href="https://www.sjp.ac.lk" target="_blank">(USJ)</a>
            </li>
            <li>
                G.C.E Advance Level - ICT(B), Combined Mathematics(C), Physics(C)
            </li>
        </ul>

    </div>

    {/*EXPERIENCEEE*/}
    <div id="exp">
        <h2>Experience</h2>
        <ul>
            <li>
                <h3>
                    Data Annotator - Freelancing @<a href="https://www.innodata.com" target="_blank">Innodata Inc.
                    </a>
                </h3>
                <p>
                    Feb 2026 · 1 month · Remote<br/>
                    Labeling and evaluating visual and multimedia content for use in AI training datasets, ensuring data
                    accuracy, consistency, and overall quality.
                    Contributing to building and improving datasets used for training AI systems.
                    Providing feedback to help refine workflows and annotation processes.
                </p>
            </li>
            <li>
                <h3>Intern - Centralized Credit Documentation Unit
                    @<a href="https://www.sampath.lk" target="_blank">Sampath Bank PLC</a>
                </h3>
                <p>
                    Oct 2024 - Apr 2025 · 6 months<br/>
                    Interned in the Centralized Credit Documentation Unit (CCDU) at
                    Sampath Bank, where I was responsible for preparing and processing
                    Documents involving sensitive client and company data.
                    Ensured accurate submission of sensitive documents to relevant
                    branches under tight deadlines, while working closely with team
                    members to manage high-volume workloads and strict deadlines.
                    Gained hands-on experience working closely with multiple officers
                    across the department, learning to navigate high standards, feedback,
                    and professional expectations.
                </p>

            </li>
        </ul>


    </div>

    {/*SKIILLSSS*/}
    <div id="skills">
        <h2>Skills</h2>
        <div id="skillsbox">
            <div className="skillnum">
                <h3>Technical skills</h3>
                <ul>
                    <li>Java</li>
                    <li>Java OOP</li>
                    <li>JDBC</li>
                    <li>MySQL</li>
                    <li>Java Swing</li>
                </ul>
            </div>
            <div className="skillnum">
                <h3>Web Development</h3>
                <ul>
                    <li>HTML</li>
                    <li>CSS</li>
                    <li>JavaScript</li>
                    <li>PHP</li>
                </ul>
            </div>
            <div className="skillnum">
                <h3>Other Skills</h3>
                <ul>
                    <li>Data Annotation</li>
                    <li>Analytical Problem Solving</li>
                    <li>Attention to Detail</li>
                    <li>Teamwork</li>
                </ul>
            </div>
        </div>
    </div>

        </>
    );
}
export default About;
