# EduLearn – Educational Web Platform 2026

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Git](https://img.shields.io/badge/Git-F05032?style=for-the-badge&logo=git&logoColor=white)

## Project Overview

EduLearn is a responsive educational web platform designed to provide an interactive, accessible, and user-friendly learning experience.

The platform allows users to explore courses, search and filter learning content, enroll in courses, track module completion, and monitor their learning progress through a personalized student dashboard.

The project is developed using HTML5, CSS3, and Vanilla JavaScript without relying on frontend frameworks.

## Key Features

- Six fully responsive web pages
- Interactive course catalog
- 12 courses across 6 learning categories
- 72 curriculum modules
- Real-time course search
- Category and difficulty-level filtering
- Course sorting by name and duration
- Dynamic course details
- Course enrollment functionality
- Student learning dashboard
- Module completion tracking
- Automatic progress calculation
- Persistent data using Local Storage
- Light and dark mode
- Responsive mobile navigation
- Contact form with client-side validation
- Interactive FAQ section
- Reusable UI components
- Dynamic footer and platform statistics
- Invalid course URL handling

## Technology Stack

| Technology | Purpose |
|------------|---------|
| HTML5 | Semantic structure and web pages |
| CSS3 | Styling, animations and responsive design |
| JavaScript | Dynamic functionality and user interactions |
| CSS Flexbox | Flexible component layouts |
| CSS Grid | Responsive grid layouts |
| Local Storage | Browser-based data persistence |
| Font Awesome | Icons and visual elements |
| Google Fonts | Typography |
| Git | Version control |
| GitHub | Source code hosting |

## Website Pages

| Page | Description |
|------|-------------|
| Home | Platform introduction, featured courses and statistics |
| Courses | Course catalog with search, filtering and sorting |
| Course Details | Course overview, curriculum, enrollment and progress |
| Dashboard | Enrolled courses and learning statistics |
| About Us | Platform information, mission, vision and values |
| Contact Us | Validated contact form and frequently asked questions |

## Course Categories

| Category | Number of Courses |
|----------|-------------------|
| Development | 2 |
| Data Science | 2 |
| Programming | 2 |
| Cloud Computing | 2 |
| Cyber Security | 2 |
| Design | 2 |
| **Total** | **12** |

## Project Structure

```text
EduLearn/
│
├── index.html
├── courses.html
├── course-details.html
├── dashboard.html
├── about.html
├── contact.html
│
├── css/
│   ├── style.css
│   └── responsive.css
│
├── js/
│   ├── main.js
│   ├── courses-data.js
│   ├── components.js
│   ├── home.js
│   ├── courses.js
│   ├── course-details.js
│   ├── dashboard.js
│   ├── about.js
│   └── contact.js
│
├── assets/
│   ├── images/
│   │   └── hero.jpg
│   └── icons/
│
├── .gitignore
└── README.md
```

## Application Workflow

1. Users visit the homepage and explore featured courses.
2. Users browse the course catalog.
3. Courses can be searched, filtered and sorted.
4. Users open individual course details.
5. Users enroll in their preferred courses.
6. Enrolled courses appear on the student dashboard.
7. Users mark curriculum modules as completed.
8. Learning progress is calculated automatically.
9. Enrollment and progress are saved in browser Local Storage.

## Learning Progress Management

The platform calculates course completion using the number of completed modules.

```text
Progress (%) = (Completed Modules / Total Modules) × 100
```

The dashboard displays:

- Total enrolled courses
- Courses in progress
- Completed courses
- Overall learning progress

## Responsive Design

EduLearn is designed to support multiple screen sizes:

- Desktop computers
- Laptops
- Tablets
- Mobile phones

CSS Flexbox, CSS Grid and media queries are used to create adaptive layouts and responsive navigation.

## Dark Mode

The platform provides light and dark themes.

The selected theme is stored in browser Local Storage and restored when the user revisits the website.

## Data Persistence

The application uses browser Local Storage to maintain:

- Course enrollment information
- Enrollment dates
- Completed curriculum modules
- Course completion percentages
- User theme preferences

Data remains available after page refreshes and browser restarts, provided the browser storage is retained and the same website origin is used.

## Getting Started

### Prerequisites

- A modern web browser
- Visual Studio Code
- Live Server extension (recommended)
- Git (for version control)

### Run Locally Using Live Server

1. Download or clone the project repository.
2. Open the EduLearn folder in Visual Studio Code.
3. Install the Live Server extension.
4. Right-click on `index.html`.
5. Select **Open with Live Server**.
6. Open the generated local URL in your browser.

### Alternative: Run Using Python

If Python is installed, open a terminal in the project directory and execute:

```bash
python -m http.server 5500
```

Open the following URL:

```text
http://localhost:5500
```

No backend installation or database configuration is required.

An internet connection is recommended for loading external fonts and icons.

## Screenshots

### Home Page

![Home Page](assets/screenshots/home.png)

### Course Catalog

![Course Catalog](assets/screenshots/courses.png)

### Course Search and Filtering

![Course Filtering](assets/screenshots/course-filter.png)

### Course Details

![Course Details](assets/screenshots/course-details.png)

### Student Dashboard

![Student Dashboard](assets/screenshots/dashboard.png)

### Learning Progress Tracking

![Learning Progress](assets/screenshots/learning-progress.png)

### About Us

![About Us](assets/screenshots/about.png)

### Contact Us

![Contact Us](assets/screenshots/contact.png)

### Dark Mode

![Dark Mode](assets/screenshots/dark-mode.png)

### Mobile Responsive View

<img src="assets/screenshots/mobile-view.png" alt="Mobile Responsive View" width="320">

## Testing and Validation

The following functionality was manually tested during development:

- Navigation and internal links
- Course search and filtering
- Course sorting
- Invalid course URL handling
- Course enrollment
- Module completion
- Learning progress calculation
- Dashboard statistics
- Local Storage persistence
- Light and dark mode
- Responsive layouts
- Contact form validation
- FAQ interactions
- Browser console checks
- Basic accessibility checks

## Technical Highlights

- Semantic HTML5 elements
- Modular JavaScript architecture
- Reusable UI components
- Dynamic DOM manipulation
- Event delegation
- JavaScript array methods
- URL query parameter handling
- Client-side form validation
- CSS custom properties
- Responsive media queries
- Browser-based state management
- Basic accessibility attributes

## Current Limitations

EduLearn is a frontend educational platform prototype.

- No backend server or database integration
- No user authentication system
- No actual video lesson streaming
- Learning data is stored locally in the browser
- Contact form submission is for demonstration purposes
- Learning progress is not synchronized across devices

## Future Enhancements

- User registration and authentication
- Backend API integration
- Database integration
- Video-based learning content
- Online quizzes and assessments
- Course completion certificates
- Personalized course recommendations
- Administrative dashboard
- Cross-device learning synchronization
- Live contact support integration

## Live Demo

[![Live Demo](https://img.shields.io/badge/Live_Demo-Visit_Website-4F46E5?style=for-the-badge&logo=github)](https://kamalxnarayan.github.io/EduLearn/)

**Live Website:** https://kamalxnarayan.github.io/EduLearn/

**Source Code:** https://github.com/kamalxnarayan/EduLearn

The application is deployed using GitHub Pages.

## Developer

**Kamal Narayan Das**

GitHub: [kamalxnarayan](https://github.com/kamalxnarayan)

## Acknowledgements

- Font Awesome
- Google Fonts
- MDN Web Docs

---

Developed with HTML5, CSS3 and JavaScript.

**Learn Today. Lead Tomorrow.**