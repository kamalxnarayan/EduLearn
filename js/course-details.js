
// =====================================
// EduLearn - Course Details Functionality
// =====================================

// Get Course ID from URL

const urlParams = new URLSearchParams(
    window.location.search
);

const courseId = Number(urlParams.get("id"));


// Find Selected Course

const selectedCourse = courses.find(
    course => course.id === courseId
);


// Get Course Details Elements

const courseDetailsContainer =
    document.getElementById("courseDetailsContainer");

const courseNotFound =
    document.getElementById("courseNotFound");


// Display Course Details

function renderCourseDetails() {

    // Handle Invalid Course

    if (!selectedCourse) {

        courseDetailsContainer.hidden = true;

        courseNotFound.hidden = false;

        document.title = "Course Not Found | EduLearn";

        return;

    }

    courseDetailsContainer.hidden = false;

    courseNotFound.hidden = true;


    // Update Page Title

    document.title =
        `${selectedCourse.title} | EduLearn`;


    // Update Breadcrumb

    document.getElementById("breadcrumbCourse")
        .textContent = selectedCourse.title;


    // Update Course Banner

    document.getElementById("courseCategory")
        .textContent = selectedCourse.category;

    document.getElementById("courseTitle")
        .textContent = selectedCourse.title;

    document.getElementById("courseDescription")
        .textContent = selectedCourse.description;


    // Update Course Metadata

    document.getElementById("courseDuration")
        .textContent = `${selectedCourse.duration} Hours`;

    document.getElementById("courseLevel")
        .textContent = selectedCourse.level;

    document.getElementById("courseModules")
        .textContent =
        `${selectedCourse.curriculum.length} Modules`;


    // Update Course Overview

    document.getElementById("courseOverview")
        .textContent = selectedCourse.description;


    // Update Course Preview

    document.getElementById("coursePreview")
        .style.background = selectedCourse.gradient;

    document.getElementById("courseIcon")
        .className = selectedCourse.icon;

    document.getElementById("previewTitle")
        .textContent = selectedCourse.title;


    // Update Course Price

    document.getElementById("coursePrice")
        .textContent =
        selectedCourse.price === 0
            ? "Free"
            : "₹" + selectedCourse.price;

}


// Initialize Course Details

renderCourseDetails();


// =====================================
// Render Course Curriculum
// =====================================

function renderCurriculum() {

    if (!selectedCourse) {
        return;
    }

    const curriculumList = document.getElementById("curriculumList");

    const enrollment = getCurrentCourseEnrollment();

    const completedModules = enrollment
        ? enrollment.completedModules
        : [];

    curriculumList.innerHTML = selectedCourse.curriculum
        .map((topic, index) => {

            const isCompleted = completedModules.includes(index);

            return `
                <div class="curriculum-item ${isCompleted ? "module-completed" : ""}">

                    <div class="curriculum-icon">
                        <i class="fa-solid ${isCompleted ? "fa-circle-check" : "fa-circle-play"}"></i>
                    </div>

                    <div class="curriculum-item-content">
                        <span>Module ${index + 1}</span>
                        <h3>${topic}</h3>
                    </div>

                    ${enrollment ? `
                        <button
                            type="button"
                            class="module-complete-btn ${isCompleted ? "completed" : ""}"
                            data-module-index="${index}"
                            ${isCompleted ? "disabled" : ""}>

                            <i class="fa-solid fa-check"></i>

                            ${isCompleted ? "Completed" : "Mark Complete"}

                        </button>
                    ` : ""}

                </div>
            `;

        }).join("");
}

// Initialize Course Curriculum

renderCurriculum();


// =====================================
// Course Enrollment System
// =====================================

const enrollBtn =
    document.getElementById("enrollBtn");

const enrollmentMessage =
    document.getElementById("enrollmentMessage");


// Get Enrolled Courses from LocalStorage

function getEnrolledCourses() {

    const enrolledCourses =
        localStorage.getItem("enrolledCourses");

    return enrolledCourses
        ? JSON.parse(enrolledCourses)
        : [];

}


// Save Enrolled Courses

function saveEnrolledCourses(enrolledCourses) {

    localStorage.setItem(
        "enrolledCourses",
        JSON.stringify(enrolledCourses)
    );

}


// Enroll Student in Selected Course
function enrollCourse() {

    if (!selectedCourse) {
        return;
    }

    const enrolledCourses = getEnrolledCourses();

    // Check Existing Enrollment
    const alreadyEnrolled = enrolledCourses.some(
        course => course.courseId === selectedCourse.id
    );

    if (alreadyEnrolled) {
        return;
    }

    // Create New Enrollment
    const enrollment = {
        courseId: selectedCourse.id,
        enrolledAt: new Date().toISOString(),
        progress: 0,
        completedModules: []
    };

    // Save Enrollment
    enrolledCourses.push(enrollment);

    saveEnrolledCourses(enrolledCourses);

    // Update Enrollment Button
    enrollBtn.innerHTML = `
        <i class="fa-solid fa-circle-check"></i>
        Enrolled Successfully
    `;

    enrollBtn.classList.add("enrolled");

    enrollBtn.disabled = true;

    // Display Success Message
    enrollmentMessage.textContent =
        "You have successfully enrolled in this course!";

    enrollmentMessage.hidden = false;

    // Refresh Course Curriculum
    renderCurriculum();

    // Display Learning Progress
    updateLearningProgress();
}

// Initialize Enrollment

if (selectedCourse) {

    enrollBtn.disabled = false;

    enrollBtn.addEventListener(
        "click",
        enrollCourse
    );

}


// =====================================
// Persistent Enrollment State
// =====================================

function checkEnrollmentStatus() {

    if (!selectedCourse) return;

    const enrolledCourses = getEnrolledCourses();


    // Check Whether Course Is Already Enrolled

    const alreadyEnrolled = enrolledCourses.some(
        course => course.courseId === selectedCourse.id
    );


    // Update Button for Enrolled Course

    if (alreadyEnrolled) {

        enrollBtn.innerHTML = `

            <i class="fa-solid fa-circle-check"></i>

            Already Enrolled

        `;

        enrollBtn.classList.add("enrolled");

        enrollBtn.disabled = true;


        // Display Enrollment Message

        enrollmentMessage.textContent =
            "You are already enrolled in this course.";

        enrollmentMessage.hidden = false;

    }

}


// Initialize Enrollment Status

checkEnrollmentStatus();

// =========================
// Course Learning Progress
// =========================

// Retrieve Individual Course Enrollment
function getCurrentCourseEnrollment() {

    if (!selectedCourse) {
        return null;
    }

    const enrolledCourses = getEnrolledCourses();

    return enrolledCourses.find(
        course => course.courseId === selectedCourse.id
    ) || null;
}

// Display Course Learning Progress
function updateLearningProgress() {

    const learningProgress = document.getElementById("learningProgress");

    const enrollment = getCurrentCourseEnrollment();

    // Hide Progress for Non-Enrolled Students
    if (!enrollment) {
        learningProgress.hidden = true;
        return;
    }

    // Show Learning Progress
    learningProgress.hidden = false;

    // Retrieve Progress Information
    const totalModules = selectedCourse.curriculum.length;
    const completedModules = enrollment.completedModules.length;
    const progress = enrollment.progress;

    // Update Progress Percentage
    document.getElementById("learningProgressPercentage")
        .textContent = `${progress}%`;

    // Update Progress Bar
    const progressFill = document.getElementById("learningProgressFill");

    progressFill.style.width = `${progress}%`;

    // Update Progress Bar Accessibility
    document.getElementById("learningProgressTrack")
        .setAttribute("aria-valuenow", progress);

    // Update Completed Modules Information
    document.getElementById("learningProgressModules")
        .textContent = `${completedModules} of ${totalModules} modules completed`;

    // Update Completed Course Styling
    progressFill.classList.toggle("completed", progress === 100);
}

// Initialize Learning Progress
updateLearningProgress();

// =========================
// Module Completion Logic
// =========================

// Mark Individual Module as Completed
function completeModule(moduleIndex) {

    if (!selectedCourse) {
        return;
    }

    const totalModules = selectedCourse.curriculum.length;

    // Validate Module Index
    if (
        !Number.isInteger(moduleIndex) ||
        moduleIndex < 0 ||
        moduleIndex >= totalModules
    ) {
        return;
    }

    const enrolledCourses = getEnrolledCourses();

    // Find Current Course Enrollment
    const enrollment = enrolledCourses.find(
        course => course.courseId === selectedCourse.id
    );

    // Prevent Completion Without Enrollment
    if (!enrollment) {
        return;
    }

    // Prevent Duplicate Module Completion
    if (enrollment.completedModules.includes(moduleIndex)) {
        return;
    }

    // Save Completed Module
    enrollment.completedModules.push(moduleIndex);

    // Calculate Course Progress
    enrollment.progress = Math.round(
        (enrollment.completedModules.length / totalModules) * 100
    );

    // Save Updated Enrollment
    saveEnrolledCourses(enrolledCourses);

    // Refresh Curriculum
    renderCurriculum();

    // Refresh Learning Progress
    updateLearningProgress();
}

// Handle Module Completion Button Click
document.getElementById("curriculumList")
    .addEventListener("click", function (event) {

        const button = event.target.closest(".module-complete-btn");

        if (!button || button.disabled) {
            return;
        }

        const moduleIndex = Number(button.dataset.moduleIndex);

        completeModule(moduleIndex);

    });