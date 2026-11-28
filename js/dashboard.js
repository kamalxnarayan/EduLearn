
// =====================================
// Student Dashboard
// =====================================


// =====================================
// Retrieve Enrolled Courses
// =====================================

function getEnrolledCourses() {

    const enrolledCourses = localStorage.getItem("enrolledCourses");

    return enrolledCourses ? JSON.parse(enrolledCourses) : [];

}


// =====================================
// Match Enrollment with Course Data
// =====================================

function getDashboardCourses() {

    const enrolledCourses = getEnrolledCourses();

    const dashboardCourses = enrolledCourses.map(enrollment => {

        // Find Original Course Details

        const course = courses.find(
            course => course.id === enrollment.courseId
        );


        // Ignore Invalid Course IDs

        if (!course) {

            return null;

        }


        // Combine Course and Enrollment Data

        return {

            ...course,

            enrolledAt: enrollment.enrolledAt,

            progress: enrollment.progress,

            completedModules: enrollment.completedModules

        };

    });


    // Remove Invalid Courses

    return dashboardCourses.filter(course => course !== null);

}


// =====================================
// Initialize Dashboard Data
// =====================================

const dashboardCourses = getDashboardCourses();


// =====================================
// Dynamic Dashboard Statistics
// =====================================

function updateDashboardStatistics() {

    // Total Enrolled Courses

    const totalEnrolled = dashboardCourses.length;


    // Courses In Progress

    const inProgress = dashboardCourses.filter(
        course => course.progress > 0 &&
                  course.progress < 100
    ).length;


    // Completed Courses

    const completedCourses = dashboardCourses.filter(
        course => course.progress === 100
    ).length;


    // Calculate Total Progress

    const totalProgress = dashboardCourses.reduce(
        (total, course) => total + course.progress,
        0
    );


    // Calculate Average Progress

    const averageProgress = totalEnrolled > 0
        ? Math.round(totalProgress / totalEnrolled)
        : 0;


    // Update Dashboard Statistics

    document.getElementById("enrolledCoursesCount")
        .textContent = totalEnrolled;

    document.getElementById("inProgressCount")
        .textContent = inProgress;

    document.getElementById("completedCoursesCount")
        .textContent = completedCourses;

    document.getElementById("overallProgress")
        .textContent = `${averageProgress}%`;

}


// Initialize Dashboard Statistics

updateDashboardStatistics();


// =====================================
// Create Enrolled Course Card
// =====================================

function createEnrolledCourseCard(course) {

    // Calculate Course Progress

    const totalModules = course.curriculum.length;

    const completedModules = course.completedModules.length;

    const progress = course.progress;


    // Determine Course Status

    let status = "Not Started";

    let statusClass = "not-started";

    let buttonText = "Start Learning";


    if (course.progress === 100) {

        status = "Completed";

        statusClass = "completed";

        buttonText = "Review Course";

    } else if (course.progress > 0) {

        status = "In Progress";

        statusClass = "in-progress";

        buttonText = "Continue Learning";

    }


    // Generate Course Card

    return `

        <article class="course-card dashboard-course-card">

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


                <div class="dashboard-course-status">

                    <span class="course-status ${statusClass}">

                        <i class="fa-solid fa-circle"></i>

                        ${status}

                    </span>

                </div>


                <div class="dashboard-course-progress">

                    <div class="progress-heading">

                        <span>Course Progress</span>

                        <strong>${progress}%</strong>

                    </div>


                    <div class="progress-track"
                         role="progressbar"
                         aria-label="${course.title} progress"
                         aria-valuemin="0"
                         aria-valuemax="100"
                         aria-valuenow="${progress}">

                        <div class="progress-fill ${statusClass}"
                             style="width: ${progress}%">

                        </div>

                    </div>


                    <span class="progress-modules">

                        ${completedModules} of ${totalModules} modules completed

                    </span>

                </div>


                <div class="dashboard-course-action">

                    <a href="course-details.html?id=${course.id}"
                       class="btn btn-primary">

                        ${buttonText}

                        <i class="fa-solid fa-arrow-right"></i>

                    </a>

                </div>

            </div>

        </article>

    `;

}


// =====================================
// Render Enrolled Courses
// =====================================

function renderEnrolledCourses() {

    const enrolledCoursesGrid =
        document.getElementById("enrolledCoursesGrid");

    const dashboardEmptyState =
        document.getElementById("dashboardEmptyState");


    // Check Whether Student Has Enrolled Courses

    if (dashboardCourses.length === 0) {

        enrolledCoursesGrid.innerHTML = "";

        enrolledCoursesGrid.hidden = true;

        dashboardEmptyState.hidden = false;

        return;

    }


    // Hide Empty State

    dashboardEmptyState.hidden = true;

    enrolledCoursesGrid.hidden = false;


    // Display Enrolled Course Cards

    enrolledCoursesGrid.innerHTML = dashboardCourses
        .map(createEnrolledCourseCard)
        .join("");

}


// Initialize Enrolled Courses

renderEnrolledCourses();
