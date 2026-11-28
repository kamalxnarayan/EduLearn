// =========================
// About Us Page
// =========================


// Update Platform Statistics

function updateAboutStatistics() {

    // Calculate Total Available Courses

    const totalCourses = courses.length;


    // Calculate Unique Learning Categories

    const totalCategories = new Set(
        courses.map(course => course.category)
    ).size;


    // Display Total Courses

    document.getElementById("totalCourses")
        .textContent = totalCourses;


    // Display Total Categories

    document.getElementById("totalCategories")
        .textContent = totalCategories;

}


// Initialize About Page Statistics

updateAboutStatistics();