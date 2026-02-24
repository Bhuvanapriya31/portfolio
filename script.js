document.addEventListener('DOMContentLoaded', () => {
    // Mobile Menu Toggle
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    const links = document.querySelectorAll('.nav-links a');

    menuToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        // Change icon from hamburger to close
        const icon = menuToggle.querySelector('i');
        if (navLinks.classList.contains('active')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-times');
        } else {
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        }
    });

    // Close menu when a link is clicked
    links.forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            const icon = menuToggle.querySelector('i');
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        });
    });

    // Smooth Scrolling (handled by CSS but JS can enhance or handle edge cases)

    // Simple Scroll Animation (Fade In)
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    const sections = document.querySelectorAll('section');
    sections.forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(20px)';
        section.style.transition = 'all 0.6s ease-out';
        observer.observe(section);
    });
    // Modal Logic
    window.openModal = function (projectId) {
        const modal = document.getElementById('projectModal');
        const modalBody = document.getElementById('modal-body');

        // Project Data (In a real app, this might come from a DB or JSON file)
        const projects = {
            'project1': {
                title: 'Assignment 1',
                subtitle: 'Scratch Game Development',
                image: 'project1-screenshot.png', // Ensure this file exists
                description: `
                    <p>This Scratch project represents my journey of exploring interactive design through experimentation and creativity. While working on it, I focused on understanding how simple blocks of code can be combined to create engaging motion, interaction, and visual flow.</p>
                    <p>The project emphasizes dynamic movement and animation, where sprites respond in real time to user input and programmed events. I explored non-linear motion and gravity-defying effects to make the interactions feel smooth, playful, and visually interesting. These choices helped me create an experience that feels more expressive than mechanical.</p>
                    <p>Visual design played an important role in my work. I experimented with unconventional color palettes, animated transitions, and expressive text placement to move away from standard Scratch visuals. The design choices were intentional, aiming to create a distinct mood and personality throughout the project.</p>
                    <p>Interactivity is driven by keyboard and mouse inputs, along with event-based logic that changes sprite behavior during gameplay. Each interaction produces visible feedback, helping the user feel connected to the environment and actions on screen.</p>
                    <p>Through this project, I gained hands-on experience with loops, conditionals, event handling, and sprite coordination. More importantly, it helped me understand how creativity and logic work together in interactive projects. This Scratch work reflects my interest in experimenting, learning through building, and creating engaging digital experiences.</p>
                    <h3>Key Features</h3>
                    <ul class="feature-list">
                        <li><i class="fas fa-check"></i> Sprite Coordination & Animation</li>
                        <li><i class="fas fa-check"></i> Event-Driven Interactivity</li>
                        <li><i class="fas fa-check"></i> Creative Visual Design</li>
                    </ul>
                `
            },
            'project2': {
                title: 'Assignment 2',
                subtitle: 'Tinkercad Circuit Simulation',
                image: 'project2-screenshot.png', // Replace with your image
                description: `
                    <p>This Tinkercad project reflects my experience in exploring 3D design and spatial thinking through hands-on digital modeling. While working on the project, I focused on understanding how basic geometric shapes can be combined, modified, and refined to create structured and functional designs.</p>
                    <p>The process involved experimenting with dimensions, alignment, and proportions to achieve balance and accuracy in the model. I learned how small adjustments in scale and positioning significantly affect the overall form, which helped me develop a better sense of precision and design planning.</p>
                    <p>I used grouping, cutting, and alignment tools to transform simple shapes into more complex structures. This allowed me to visualize the design step by step and improve it iteratively rather than aiming for perfection in the first attempt. Each modification helped me understand the logic behind 3D construction.</p>
                    <p>Attention was also given to design clarity and usability, ensuring the model remained clean, understandable, and well-structured. The project encouraged me to think in three dimensions, anticipate how parts relate to one another, and maintain consistency throughout the design.</p>
                    <p>Overall, this Tinkercad project helped me strengthen my skills in 3D visualization, digital prototyping, and design logic. It represents my approach to learning through experimentation and my growing interest in translating ideas into tangible digital models.</p>
                    <h3>Key Features</h3>
                    <ul class="feature-list">
                        <li><i class="fas fa-check"></i> 3D Visualization & Prototyping</li>
                        <li><i class="fas fa-check"></i> Geometric Logic & Modeling</li>
                        <li><i class="fas fa-check"></i> Spatial Planning</li>
                    </ul>
                `
            },
            'project3': {
                title: 'Assignment 3',
                subtitle: 'MIT App Inventor Game',
                image: 'project3-screenshot.png',
                description: `
                    <p>This project using MIT App Inventor represents my experience in exploring mobile app development through visual programming. While working on the app, I focused on understanding how user interface design and block-based logic come together to create functional and interactive applications.</p>
                    <p>The development process involved designing simple, user-friendly screens and connecting them with logical workflows. I experimented with buttons, labels, inputs, and navigation elements to ensure smooth interaction and clear usability. Each component was placed intentionally to maintain clarity and ease of use.</p>
                    <p>On the logic side, I worked with event-driven programming, where app behavior changes based on user actions such as clicks, inputs, or screen transitions. Connecting these events using blocks helped me understand the flow of control, data handling, and conditional decision-making within an app.</p>
                    <p>I also explored testing and iteration by running the app on different devices and emulators, observing how small changes in logic or layout affected performance and user experience. This helped me improve debugging skills and refine functionality step by step.</p>
                    <p>Overall, this MIT App Inventor project helped me build a strong foundation in app logic, UI structuring, and problem-solving. It reflects my growing interest in application development and my ability to translate ideas into practical, interactive mobile solutions.</p>
                    <h3>Key Features</h3>
                    <ul class="feature-list">
                        <li><i class="fas fa-check"></i> Mobile UI Design</li>
                        <li><i class="fas fa-check"></i> Event-Driven logic</li>
                        <li><i class="fas fa-check"></i> Interactive Workflows</li>
                    </ul>
                `
            },
            'project4': {
                title: 'Assignment 4',
                subtitle: 'Autodesk Design & Modeling',
                image: 'project4-screenshot.png',
                description: `
                    <p>This Autodesk project represents my experience in working with professional digital design tools to create structured and detailed models. The focus of my work was on understanding how precision, planning, and tool control contribute to effective design outcomes.</p>
                    <p>During the process, I explored sketching, modeling, and refining components to build accurate and well-defined structures. I paid close attention to measurements, proportions, and constraints, which helped me understand the importance of accuracy and consistency in design.</p>
                    <p>I used various modeling and modification tools to shape, adjust, and improve the design iteratively. Each step required careful decision-making, as even small changes influenced the overall form and functionality of the model. This process strengthened my ability to think systematically and work with design logic.</p>
                    <p>The project also helped me develop a better sense of workflow and discipline, from setting up the initial sketches to finalizing the model. Working in Autodesk encouraged me to approach design in a more organized and professional manner compared to simpler design platforms.</p>
                    <p>Overall, this Autodesk project enhanced my skills in technical design, precision modeling, and digital craftsmanship. It reflects my growth in using industry-level software and my ability to translate ideas into clean, structured, and reliable digital designs.</p>
                    <h3>Key Features</h3>
                    <ul class="feature-list">
                        <li><i class="fas fa-check"></i> 3D Modeling</li>
                        <li><i class="fas fa-check"></i> Precision Engineering</li>
                        <li><i class="fas fa-check"></i> Design Principles</li>
                    </ul>
                `
            },
            // Add more projects here
        };

        const project = projects[projectId];

        if (project) {
            modalBody.innerHTML = `
                <div class="modal-details">
                    <h2>${project.title}</h2>
                    <p class="subtitle">${project.subtitle}</p>
                    <img src="${project.image}" alt="${project.title}" class="modal-project-image">
                    ${project.video ? `<video controls class="modal-project-video"><source src="${project.video}" type="video/mp4">Your browser does not support the video tag.</video>` : ''}
                    ${project.description}
                </div>
            `;
            modal.style.display = "block";
            // Trigger reflow to enable transition
            void modal.offsetWidth;
            modal.classList.add('show');
            document.body.style.overflow = 'hidden'; // Prevent background scrolling
        }
    }

    window.closeModal = function () {
        const modal = document.getElementById('projectModal');
        modal.classList.remove('show');
        setTimeout(() => {
            modal.style.display = "none";
            document.body.style.overflow = '';
        }, 300); // Wait for transition
    }

    // Close modal if clicking outside content
    window.onclick = function (event) {
        const modal = document.getElementById('projectModal');
        if (event.target == modal) {
            closeModal();
        }
    }
});
