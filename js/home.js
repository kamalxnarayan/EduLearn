
// =====================================
// EduLearn - Homepage Functionality
// =====================================

// Display Featured Courses

function renderFeaturedCourses() {

    const featuredGrid =
        document.getElementById("featuredCoursesGrid");

    if (!featuredGrid) return;

    const featuredCourses = courses.filter(
        course => course.featured
    );

    featuredGrid.innerHTML = featuredCourses
        .map(createCourseCard)
        .join("");

}


// Update Platform Statistics

function updateStatistics() {

    const totalCourses =
        document.getElementById("totalCourses");

    const totalCategories =
        document.getElementById("totalCategories");

    const categories = new Set(
        courses.map(course => course.category)
    );

    if (totalCourses) {
        totalCourses.textContent = courses.length;
    }

    if (totalCategories) {
        totalCategories.textContent = categories.size;
    }

}


// Initialize Homepage

renderFeaturedCourses();

updateStatistics();
