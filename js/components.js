
// =====================================
// EduLearn - Reusable Components
// =====================================

// Render Footer

function renderFooter() {

    const footerContainer = document.getElementById("footerContainer");

    if (!footerContainer) return;

    footerContainer.innerHTML = `

        <footer class="footer">

            <div class="container footer-grid">

                <div class="footer-about">

                    <a href="index.html" class="logo footer-logo">
                        <i class="fa-solid fa-graduation-cap"></i>
                        Edu<span>Learn</span>
                    </a>

                    <p>
                        Empowering learners to build valuable skills,
                        explore new opportunities and achieve their goals.
                    </p>

                </div>

                <div class="footer-links">

                    <h3>Quick Links</h3>

                    <ul>
                        <li><a href="index.html">Home</a></li>
                        <li><a href="courses.html">Courses</a></li>
                        <li><a href="dashboard.html">Dashboard</a></li>
                        <li><a href="about.html">About Us</a></li>
                        <li><a href="contact.html">Contact</a></li>
                    </ul>

                </div>

                <div class="footer-links">

                    <h3>Categories</h3>

                    <ul>
                        <li>
                            <a href="courses.html?category=Development">
                                Development
                            </a>
                        </li>

                        <li>
                            <a href="courses.html?category=Data%20Science">
                                Data Science
                            </a>
                        </li>

                        <li>
                            <a href="courses.html?category=Programming">
                                Programming
                            </a>
                        </li>

                        <li>
                            <a href="courses.html?category=Cloud%20Computing">
                                Cloud Computing
                            </a>
                        </li>
                    </ul>

                </div>

                <div class="footer-contact">

                    <h3>Get in Touch</h3>

                    <p>
                        <i class="fa-solid fa-envelope"></i>
                        <a href="contact.html">Contact Us</a>
                    </p>

                    <p>
                        <i class="fa-solid fa-globe"></i>
                        Online Learning Platform
                    </p>

                    <p>
                        <i class="fa-solid fa-clock"></i>
                        Learn Anytime
                    </p>

                </div>

            </div>

            <div class="container footer-bottom">

                <p>
                    &copy; ${new Date().getFullYear()}
                    EduLearn. All rights reserved.
                </p>

                <p>
                    Built with
                    <i class="fa-solid fa-heart"></i>
                    using HTML, CSS & JavaScript
                </p>

            </div>

        </footer>

    `;

}


// Initialize Footer

renderFooter();


// Generate Individual Course Card

function createCourseCard(course) {

    return `

        <article class="course-card">

            <div class="course-thumbnail"
                 style="background: ${course.gradient}">

                <i class="${course.icon}"></i>

                <span>${course.title}</span>

            </div>

            <div class="course-content">

                <span class="course-category">
                    ${course.category}
                </span>

                <h3>${course.title}</h3>

                <p>${course.description}</p>

                <div class="course-meta">

                    <span>
                        <i class="fa-regular fa-clock"></i>
                        ${course.duration} Hours
                    </span>

                    <span>
                        <i class="fa-solid fa-signal"></i>
                        ${course.level}
                    </span>

                </div>

                <div class="course-footer">

                    <span class="course-price">
                        ${course.price === 0 ? "Free" : "₹" + course.price}
                    </span>

                    <a href="course-details.html?id=${course.id}"
                       class="btn btn-primary">

                        View Course

                    </a>

                </div>

            </div>

        </article>

    `;

}
