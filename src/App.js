import './index.css';
import fortfolio from './photo/photo2.jpeg';

function App() {
    return (
        <div className="App">
            <header>
                <nav className="navbar">
                    <div className="logo">Bittu Pal</div>
                    <ul className="nav-links">
                        <li><a href="#home">Home</a></li>
                        <li><a href="#about">About</a></li>
                        <li><a href="#projects">Projects</a></li>
                        <li><a href="#contact">Contact</a></li>
                    </ul>
                </nav>
            </header>

            <section className="profile-section">
                <img
                    src={fortfolio}
                    alt=" Photo"
                    className="profile-pic"
                />
            </section>

            <main>
                <section id="home" className="section">
                    <div className="container">
                        <h1>Hello, I'm Bittu Pal</h1>
                        <p className='center'>  A passionate frontend developer specializing in building modern, responsive, and user-friendly web applications using React.js, Tailwind CSS, and Bootstrap.

                        </p>
                        <a href="#projects" className="cta-button">View My Work</a>
                    </div>
                </section>

                <section id="about" className="section">
                    <div className="container">
                        <h2>About Me</h2>
                        <p className=''>
                            Hello, I am a passionate and dedicated frontend developer with a strong foundation 
                            in HTML, CSS, and JavaScript. My primary expertise lies in building modern, responsive, and user-friendly web applications using React.js.
                            I am proficient in using Tailwind CSS and Bootstrap to create clean and efficient designs. I also have hands-on experience with REST APIs and version control using Git and GitHub. My projects, including a Meesho frontend clone and a Weather API app, demonstrate my ability to turn ideas into functional web applications. I am eager to contribute my skills to new and challenging projects.
                       </p>
                    </div>
                </section>

                <section id="projects" className="section">
                    <div className="container">
                        <h2>My Projects</h2>
                        <div className="projects-grid">
                            <div className="project-card">
                                <h3>E-commerce Platform Frontend (Meesho Clone) </h3>
                                <p>Advanced Filtering & Search: Implemented a robust system to filter products by size, price, and category, along with a dynamic search bar.</p>
                                <p>Dynamic Product Rendering: Products are dynamically rendered from a JSON data source, showcasing efficient data handling.</p>
                                <p>Responsive Design: The UI is fully responsive, providing a consistent user experience across all devices.</p>
                                <p>React Hooks for State Management: Utilized useState and useEffect for clean and efficient state management.</p>
                                <p>Scalable Architecture: Built with a modular component-based structure, making the project easy to maintain and extend.</p>  
                                Demo Meesho Project:<a href='https://illustrious-clafoutis-bb1570.netlify.app/' target='blank'>    meesho-app.netlify</a>                    
                             </div>

                            <div className="project-card">
                                <h3>React-based Weather Application with OpenWeatherMap API</h3>
                               <p>Developed a dynamic weather application using React.js and OpenWeatherMap API to fetch and display real-time weather data.</p>
                               <p>Utilized React Hooks (useState, useEffect) for efficient state management and to handle API calls.</p>
                               <p>Implemented error handling for invalid city names, ensuring a robust and user-friendly experience.</p>
                               <p>The application features a clean, responsive UI with a loading animation to provide visual feedback during data fetching.</p>
                               <p>Demonstrates strong understanding of asynchronous programming and third-party API integration in a React environment.</p>
                                Demo Weather app Project:<a href='https://polite-shortbread-c8121f.netlify.app./' target='blank'>    Weather-app.netlify</a>                    

                            </div>
                            {/* Aap aur projects yahaan add kar sakte hain */}
                        </div>
                    </div>
                </section>

                <section id="contact" className="section">
                    <div className="container">
                        <h2>Contact Me</h2>
                        <p>am actively looking for a frontend developer role and am passionate about building modern web experiences. If you're looking for a dedicated developer to join your team, I'd love to hear from you."</p>
                        <br></br>
                         Email: <a href='mailto:bp790202@gmail.com'>bp790202@gmail.com</a>
                           <br></br>
                           
                          linkedin: <a href='https://www.linkedin.com/in/bittu-pal-017376285/'target="_blank">   https://www.linkedin.com/in/bittu-pal-017376285/</a>
                       
                           <br></br>
                          github: <a href='https://github.com/Bittu-pal'target="_blank">https://github.com/Bittu-pal  </a>
                          
                          <br></br>
                        {/* <a href="mailto:bittupal@example.com" className="cta-button" >Email Me</a> */}
                    </div>
                </section>
            </main>

            <footer>
                <p>&copy; 2025 Bittu Pal. All Rights Reserved.</p>
            </footer>
        </div>
    );
}

export default App;
