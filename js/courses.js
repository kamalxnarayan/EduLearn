
// =====================================
// EduLearn - Dynamic Course Rendering
// =====================================

// Select HTML Elements

const coursesGrid = document.getElementById("coursesGrid");

const courseCount = document.getElementById("courseCount");

const emptyState = document.getElementById("emptyState");




// Render Courses

function renderCourses(courseList) {

    // Update Course Count

    courseCount.textContent =
        `Showing ${courseList.length} of ${courses.length} courses`;


    // Handle Empty Course List

    if (courseList.length === 0) {

        coursesGrid.innerHTML = "";

        emptyState.hidden = false;

        return;

    }


    // Hide Empty State

    emptyState.hidden = true;


    // Generate and Display Course Cards

    coursesGrid.innerHTML = courseList
        .map(createCourseCard)
        .join("");

}



// =====================================
// Search, Filtering and Sorting
// =====================================

// Select Filter Elements

const searchInput = document.getElementById("searchInput");

const categoryFilter = document.getElementById("categoryFilter");

const levelFilter = document.getElementById("levelFilter");

const sortFilter = document.getElementById("sortFilter");

const resetFilters = document.getElementById("resetFilters");


// Generate Category Options Dynamically

function populateCategories() {

    const categories = [
        ...new Set(courses.map(course => course.category))
    ].sort();

    categories.forEach(category => {

        const option = document.createElement("option");

        option.value = category;

        option.textContent = category;

        categoryFilter.appendChild(option);

    });

}


// Apply Search, Filters and Sorting

function applyFilters() {

    const searchTerm = searchInput.value
        .trim()
        .toLowerCase();

    const selectedCategory = categoryFilter.value;

    const selectedLevel = levelFilter.value;

    const selectedSort = sortFilter.value;


    // Filter Courses

    let filteredCourses = courses.filter(course => {

        // Search Condition

        const matchesSearch =
            course.title.toLowerCase().includes(searchTerm) ||
            course.description.toLowerCase().includes(searchTerm) ||
            course.category.toLowerCase().includes(searchTerm);


        // Category Condition

        const matchesCategory =
            selectedCategory === "all" ||
            course.category === selectedCategory;


        // Difficulty Condition

        const matchesLevel =
            selectedLevel === "all" ||
            course.level === selectedLevel;


        // Combine All Conditions

        return matchesSearch &&
               matchesCategory &&
               matchesLevel;

    });


    // Sort Filtered Courses

    switch (selectedSort) {

        case "name-asc":

            filteredCourses.sort((a, b) =>
                a.title.localeCompare(b.title)
            );

            break;


        case "name-desc":

            filteredCourses.sort((a, b) =>
                b.title.localeCompare(a.title)
            );

            break;


        case "duration-asc":

            filteredCourses.sort((a, b) =>
                a.duration - b.duration
            );

            break;


        case "duration-desc":

            filteredCourses.sort((a, b) =>
                b.duration - a.duration
            );

            break;

    }


    // Display Filtered Courses

    renderCourses(filteredCourses);

}


// Search Event

searchInput.addEventListener("input", applyFilters);


// Filter Events

categoryFilter.addEventListener("change", applyFilters);

levelFilter.addEventListener("change", applyFilters);

sortFilter.addEventListener("change", applyFilters);


// Reset All Filters

resetFilters.addEventListener("click", () => {

    searchInput.value = "";

    categoryFilter.value = "all";

    levelFilter.value = "all";

    sortFilter.value = "default";

    // Remove the category query parameter, if present

    const url = new URL(window.location.href);

    url.searchParams.delete("category");

    window.history.replaceState(null, "", url);

    applyFilters();

});


// Read Category From URL

function loadCategoryFromURL() {

    const params = new URLSearchParams(window.location.search);

    const category = params.get("category");

    const validCategory = courses.some(course =>
        course.category === category
    );

    if (category && validCategory) {

        categoryFilter.value = category;

    }

}


// Initialize Courses Page

populateCategories();

loadCategoryFromURL();

applyFilters();
