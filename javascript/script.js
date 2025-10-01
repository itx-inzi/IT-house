// ==========================================
// DYNAMIC DATA (Database Simulation)
// ==========================================

const coursesData = [
    {
        id: 1,
        title: "Complete Web Development Bootcamp",
        category: "web-development",
        price: 199,
        rating: 4.8,
        students: 15420,
        duration: "40 hours",
        level: "Beginner",
        instructor: "John Smith",
        description: "Learn HTML, CSS, JavaScript, React, Node.js and become a full-stack developer",
        icon: "💻",
        popular: true
    },
    {
        id: 2,
        title: "UI/UX Design Masterclass",
        category: "design",
        price: 179,
        rating: 4.9,
        students: 12340,
        duration: "35 hours",
        level: "Intermediate",
        instructor: "Sarah Johnson",
        description: "Master Figma, Adobe XD, and design thinking principles",
        icon: "🎨",
        popular: true
    },
    {
        id: 3,
        title: "Data Science & Machine Learning",
        category: "data-science",
        price: 299,
        rating: 4.7,
        students: 9850,
        duration: "50 hours",
        level: "Advanced",
        instructor: "Dr. Michael Chen",
        description: "Python, TensorFlow, and real-world ML projects",
        icon: "📊",
        popular: true
    },
    {
        id: 4,
        title: "Digital Marketing Strategy",
        category: "marketing",
        price: 159,
        rating: 4.6,
        students: 11200,
        duration: "30 hours",
        level: "Beginner",
        instructor: "Emily Davis",
        description: "SEO, Social Media, Content Marketing, and Analytics",
        icon: "📈",
        popular: false
    },
    {
        id: 5,
        title: "Mobile App Development with React Native",
        category: "web-development",
        price: 249,
        rating: 4.8,
        students: 8650,
        duration: "45 hours",
        level: "Intermediate",
        instructor: "David Wilson",
        description: "Build iOS and Android apps with React Native",
        icon: "📱",
        popular: true
    },
    {
        id: 6,
        title: "Cybersecurity Fundamentals",
        category: "business",
        price: 279,
        rating: 4.7,
        students: 7320,
        duration: "38 hours",
        level: "Intermediate",
        instructor: "Alex Turner",
        description: "Ethical hacking, network security, and penetration testing",
        icon: "🔒",
        popular: false
    },
    {
        id: 7,
        title: "Graphic Design with Adobe Suite",
        category: "design",
        price: 189,
        rating: 4.5,
        students: 10450,
        duration: "32 hours",
        level: "Beginner",
        instructor: "Lisa Anderson",
        description: "Master Photoshop, Illustrator, and InDesign",
        icon: "🖼️",
        popular: false
    },
    {
        id: 8,
        title: "Python Programming Complete Course",
        category: "data-science",
        price: 169,
        rating: 4.9,
        students: 18500,
        duration: "42 hours",
        level: "Beginner",
        instructor: "Robert Martinez",
        description: "From basics to advanced Python programming",
        icon: "🐍",
        popular: true
    },
    {
        id: 9,
        title: "Business Management Essentials",
        category: "business",
        price: 199,
        rating: 4.6,
        students: 6780,
        duration: "28 hours",
        level: "Beginner",
        instructor: "Jennifer Brown",
        description: "Leadership, strategy, and project management",
        icon: "💼",
        popular: false
    },
    {
        id: 10,
        title: "Cloud Computing with AWS",
        category: "web-development",
        price: 289,
        rating: 4.8,
        students: 9120,
        duration: "48 hours",
        level: "Advanced",
        instructor: "Thomas Clark",
        description: "Master AWS services and cloud architecture",
        icon: "☁️",
        popular: false
    },
    {
        id: 11,
        title: "Video Editing & Motion Graphics",
        category: "design",
        price: 219,
        rating: 4.7,
        students: 8340,
        duration: "36 hours",
        level: "Intermediate",
        instructor: "Chris Moore",
        description: "Adobe Premiere Pro, After Effects, and DaVinci Resolve",
        icon: "🎬",
        popular: false
    },
    {
        id: 12,
        title: "E-commerce & Dropshipping",
        category: "marketing",
        price: 149,
        rating: 4.5,
        students: 7890,
        duration: "26 hours",
        level: "Beginner",
        instructor: "Amanda White",
        description: "Start and grow your online business",
        icon: "🛒",
        popular: false
    }
];

const featuresData = [
    {
        icon: "🎯",
        title: "Expert Instructors",
        description: "Learn from industry professionals with years of real-world experience"
    },
    {
        icon: "📚",
        title: "Quality Content",
        description: "Comprehensive curriculum designed for practical skill development"
    },
    {
        icon: "🎓",
        title: "Certification",
        description: "Earn recognized certificates upon course completion"
    },
    {
        icon: "💪",
        title: "Lifetime Access",
        description: "Access course materials anytime, anywhere, forever"
    },
    {
        icon: "👥",
        title: "Community Support",
        description: "Join a vibrant community of learners and mentors"
    },
    {
        icon: "📱",
        title: "Mobile Learning",
        description: "Learn on the go with our mobile-friendly platform"
    }
];

const testimonialsData = [
    {
        name: "Sarah Johnson",
        role: "Web Developer",
        image: "👩‍💻",
        rating: 5,
        text: "EduPro transformed my career! The courses are well-structured and the instructors are amazing. I landed my dream job within 3 months of completing the bootcamp."
    },
    {
        name: "Michael Chen",
        role: "Data Analyst",
        image: "👨‍💼",
        rating: 5,
        text: "The Data Science course exceeded my expectations. Practical projects and real-world applications made learning engaging and effective."
    },
    {
        name: "Emma Wilson",
        role: "UI/UX Designer",
        image: "👩‍🎨",
        rating: 5,
        text: "Best investment in my professional development. The design courses helped me build an impressive portfolio and transition into UX design."
    }
];

const teamData = [
    {
        name: "Dr. James Mitchell",
        role: "CEO & Founder",
        image: "👨‍💼",
        bio: "20+ years in education technology"
    },
    {
        name: "Sarah Thompson",
        role: "Chief Learning Officer",
        image: "👩‍🏫",
        bio: "EdTech innovator and curriculum expert"
    },
    {
        name: "David Rodriguez",
        role: "Head of Technology",
        image: "👨‍💻",
        bio: "Former Google engineer"
    },
    {
        name: "Lisa Anderson",
        role: "Marketing Director",
        image: "👩‍💼",
        bio: "Growth marketing specialist"
    }
];

const faqData = [
    {
        question: "How do I enroll in a course?",
        answer: "Simply browse our courses, select the one you want, and click 'Enroll Now'. You'll be guided through a simple registration and payment process."
    },
    {
        question: "Can I access courses on mobile devices?",
        answer: "Yes! Our platform is fully responsive and works seamlessly on all devices including smartphones, tablets, and computers."
    },
    {
        question: "Do you offer refunds?",
        answer: "Yes, we offer a 30-day money-back guarantee. If you're not satisfied with a course, contact us within 30 days for a full refund."
    },
    {
        question: "Are the certificates recognized?",
        answer: "Yes, our certificates are industry-recognized and can be shared on LinkedIn, added to your resume, or presented to employers."
    },
    {
        question: "How long do I have access to a course?",
        answer: "Once enrolled, you have lifetime access to the course materials, including all future updates and additions."
    },
    {
        question: "Do you offer corporate training?",
        answer: "Yes! We provide customized corporate training solutions. Contact us for bulk pricing and tailored programs."
    }
];

// ==========================================
// UTILITY FUNCTIONS
// ==========================================

function animateCounter(element, target, duration = 2000) {
    let start = 0;
    const increment = target / (duration / 16);
    const timer = setInterval(() => {
        start += increment;
        if (start >= target) {
            element.textContent = Math.round(target).toLocaleString();
            clearInterval(timer);
        } else {
            element.textContent = Math.round(start).toLocaleString();
        }
    }, 16);
}

function generateStars(rating) {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    let stars = '';
    
    for (let i = 0; i < fullStars; i++) {
        stars += '⭐';
    }
    if (hasHalfStar) {
        stars += '⭐';
    }
    
    return stars;
}

// ==========================================
// MOBILE MENU
// ==========================================

document.addEventListener('DOMContentLoaded', function() {
    const mobileMenuToggle = document.getElementById('mobileMenuToggle');
    const navMenu = document.getElementById('navMenu');
    
    if (mobileMenuToggle) {
        mobileMenuToggle.addEventListener('click', function() {
            this.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
    }
    
    // Close mobile menu when clicking outside
    document.addEventListener('click', function(e) {
        if (navMenu && navMenu.classList.contains('active')) {
            if (!e.target.closest('.navbar')) {
                navMenu.classList.remove('active');
                if (mobileMenuToggle) {
                    mobileMenuToggle.classList.remove('active');
                }
            }
        }
    });
    
    initializePage();
});

// ==========================================
// PAGE INITIALIZATION
// ==========================================

function initializePage() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    
    if (currentPage === 'index.html' || currentPage === '') {
        initHomePage();
    } else if (currentPage === 'about.html') {
        initAboutPage();
    } else if (currentPage === 'courses.html') {
        initCoursesPage();
    } else if (currentPage === 'contact.html') {
        initContactPage();
    }
    
    // Initialize counters on all pages
    initCounters();
}

// ==========================================
// HOME PAGE
// ==========================================

function initHomePage() {
    loadFeatures();
    loadPopularCourses();
    loadTestimonials();
    animateHeroCards();
}

function loadFeatures() {
    const featuresGrid = document.getElementById('featuresGrid');
    if (!featuresGrid) return;
    
    featuresGrid.innerHTML = featuresData.map(feature => `
        <div class="feature-card">
            <div class="feature-icon">${feature.icon}</div>
            <h3>${feature.title}</h3>
            <p>${feature.description}</p>
        </div>
    `).join('');
}

function loadPopularCourses() {
    const grid = document.getElementById('popularCoursesGrid');
    if (!grid) return;
    
    const popularCourses = coursesData.filter(course => course.popular).slice(0, 6);
    grid.innerHTML = popularCourses.map(course => createCourseCard(course)).join('');
}

function loadTestimonials() {
    const slider = document.getElementById('testimonialsSlider');
    if (!slider) return;
    
    slider.innerHTML = testimonialsData.map(testimonial => `
        <div class="testimonial-card">
            <div class="testimonial-header">
                <div class="testimonial-avatar">${testimonial.image}</div>
                <div class="testimonial-info">
                    <h4>${testimonial.name}</h4>
                    <p>${testimonial.role}</p>
                </div>
            </div>
            <div class="testimonial-rating">${generateStars(testimonial.rating)}</div>
            <p class="testimonial-text">"${testimonial.text}"</p>
        </div>
    `).join('');
}

function animateHeroCards() {
    const cards = document.querySelectorAll('.floating-card');
    cards.forEach((card, index) => {
        card.style.animationDelay = `${index * 0.2}s`;
    });
}

// ==========================================
// ABOUT PAGE
// ==========================================

function initAboutPage() {
    loadTeam();
}

function loadTeam() {
    const teamGrid = document.getElementById('teamGrid');
    if (!teamGrid) return;
    
    teamGrid.innerHTML = teamData.map(member => `
        <div class="team-card">
            <div class="team-avatar">${member.image}</div>
            <h3>${member.name}</h3>
            <p class="team-role">${member.role}</p>
            <p class="team-bio">${member.bio}</p>
        </div>
    `).join('');
}

// ==========================================
// COURSES PAGE
// ==========================================

let currentCategory = 'all';
let currentSort = 'popular';
let currentPage = 1;
const coursesPerPage = 9;

function initCoursesPage() {
    loadAllCourses();
    setupCourseFilters();
    setupCourseSearch();
    setupCourseSort();
}

function loadAllCourses() {
    const grid = document.getElementById('allCoursesGrid');
    if (!grid) return;
    
    let filteredCourses = coursesData;
    
    // Filter by category
    if (currentCategory !== 'all') {
        filteredCourses = filteredCourses.filter(c => c.category === currentCategory);
    }
    
    // Sort courses
    filteredCourses = sortCourses(filteredCourses, currentSort);
    
    // Update count
    const countElement = document.getElementById('coursesCount');
    if (countElement) {
        countElement.textContent = filteredCourses.length;
    }
    
    // Pagination
    const startIndex = (currentPage - 1) * coursesPerPage;
    const endIndex = startIndex + coursesPerPage;
    const paginatedCourses = filteredCourses.slice(startIndex, endIndex);
    
    grid.innerHTML = paginatedCourses.map(course => createCourseCard(course)).join('');
    
    // Create pagination
    createPagination(filteredCourses.length);
}

function createCourseCard(course) {
    return `
        <div class="course-card" data-category="${course.category}">
            <div class="course-icon-large">${course.icon}</div>
            <div class="course-badge">${course.level}</div>
            <h3 class="course-title">${course.title}</h3>
            <p class="course-instructor">By ${course.instructor}</p>
            <p class="course-description">${course.description}</p>
            <div class="course-meta">
                <span class="course-rating">${generateStars(course.rating)} ${course.rating}</span>
                <span class="course-students">👥 ${course.students.toLocaleString()}</span>
            </div>
            <div class="course-footer">
                <span class="course-price">$${course.price}</span>
                <button class="btn-enroll" onclick="enrollCourse(${course.id})">Enroll Now</button>
            </div>
        </div>
    `;
}

function setupCourseFilters() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    filterButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            filterButtons.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            currentCategory = this.dataset.category;
            currentPage = 1;
            loadAllCourses();
        });
    });
}

function setupCourseSearch() {
    const searchInput = document.getElementById('searchCourses');
    if (!searchInput) return;
    
    searchInput.addEventListener('input', function(e) {
        const searchTerm = e.target.value.toLowerCase();
        const courseCards = document.querySelectorAll('.course-card');
        
        courseCards.forEach(card => {
            const title = card.querySelector('.course-title').textContent.toLowerCase();
            const description = card.querySelector('.course-description').textContent.toLowerCase();
            
            if (title.includes(searchTerm) || description.includes(searchTerm)) {
                card.style.display = 'block';
            } else {
                card.style.display = 'none';
            }
        });
    });
}

function setupCourseSort() {
    const sortSelect = document.getElementById('sortCourses');
    if (!sortSelect) return;
    
    sortSelect.addEventListener('change', function() {
        currentSort = this.value;
        currentPage = 1;
        loadAllCourses();
    });
}

function sortCourses(courses, sortType) {
    const sorted = [...courses];
    
    switch(sortType) {
        case 'popular':
            return sorted.sort((a, b) => b.students - a.students);
        case 'newest':
            return sorted.sort((a, b) => b.id - a.id);
        case 'price-low':
            return sorted.sort((a, b) => a.price - b.price);
        case 'price-high':
            return sorted.sort((a, b) => b.price - a.price);
        case 'rating':
            return sorted.sort((a, b) => b.rating - a.rating);
        default:
            return sorted;
    }
}

function createPagination(totalCourses) {
    const pagination = document.getElementById('pagination');
    if (!pagination) return;
    
    const totalPages = Math.ceil(totalCourses / coursesPerPage);
    
    if (totalPages <= 1) {
        pagination.innerHTML = '';
        return;
    }
    
    let paginationHTML = '';
    
    // Previous button
    paginationHTML += `<button class="page-btn" ${currentPage === 1 ? 'disabled' : ''} onclick="changePage(${currentPage - 1})">Previous</button>`;
    
    // Page numbers
    for (let i = 1; i <= totalPages; i++) {
        paginationHTML += `<button class="page-btn ${i === currentPage ? 'active' : ''}" onclick="changePage(${i})">${i}</button>`;
    }
    
    // Next button
    paginationHTML += `<button class="page-btn" ${currentPage === totalPages ? 'disabled' : ''} onclick="changePage(${currentPage + 1})">Next</button>`;
    
    pagination.innerHTML = paginationHTML;
}

function changePage(page) {
    currentPage = page;
    loadAllCourses();
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function enrollCourse(courseId) {
    const course = coursesData.find(c => c.id === courseId);
    alert(`Enrolling in: ${course.title}\n\nYou will be redirected to the payment page.`);
}

// ==========================================
// CONTACT PAGE
// ==========================================

function initContactPage() {
    setupContactForm();
    loadFAQ();
}

function setupContactForm() {
    const form = document.getElementById('contactForm');
    if (!form) return;
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Validate form
        if (!validateContactForm()) {
            return;
        }
        
        // Show loading
        const submitBtn = form.querySelector('.btn-submit');
        const btnText = submitBtn.querySelector('.btn-text');
        const btnLoader = submitBtn.querySelector('.btn-loader');
        
        btnText.style.display = 'none';
        btnLoader.style.display = 'inline';
        submitBtn.disabled = true;
        
        // Simulate API call
        setTimeout(() => {
            form.style.display = 'none';
            document.getElementById('formSuccess').style.display = 'block';
        }, 1500);
    });
}

function validateContactForm() {
    const form = document.getElementById('contactForm');
    const firstName = form.querySelector('#firstName').value.trim();
    const lastName = form.querySelector('#lastName').value.trim();
    const email = form.querySelector('#email').value.trim();
    const subject = form.querySelector('#subject').value;
    const message = form.querySelector('#message').value.trim();
    
    let isValid = true;
    
    // Reset errors
    form.querySelectorAll('.error-message').forEach(el => el.textContent = '');
    form.querySelectorAll('.form-group').forEach(el => el.classList.remove('error'));
    
    // Validate first name
    if (firstName === '') {
        showError('firstName', 'First name is required');
        isValid = false;
    }
    
    // Validate last name
    if (lastName === '') {
        showError('lastName', 'Last name is required');
        isValid = false;
    }
    
    // Validate email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (email === '') {
        showError('email', 'Email is required');
        isValid = false;
    } else if (!emailRegex.test(email)) {
        showError('email', 'Please enter a valid email');
        isValid = false;
    }
    
    // Validate subject
    if (subject === '') {
        showError('subject', 'Please select a subject');
        isValid = false;
    }
    
    // Validate message
    if (message === '') {
        showError('message', 'Message is required');
        isValid = false;
    } else if (message.length < 10) {
        showError('message', 'Message must be at least 10 characters');
        isValid = false;
    }
    
    return isValid;
}

function showError(fieldId, message) {
    const field = document.getElementById(fieldId);
    const formGroup = field.closest('.form-group');
    const errorMessage = formGroup.querySelector('.error-message');
    
    formGroup.classList.add('error');
    errorMessage.textContent = message;
}

function loadFAQ() {
    const faqGrid = document.getElementById('faqGrid');
    if (!faqGrid) return;
    
    faqGrid.innerHTML = faqData.map((faq, index) => `
        <div class="faq-item">
            <div class="faq-question" onclick="toggleFAQ(${index})">
                <h3>${faq.question}</h3>
                <span class="faq-icon">+</span>
            </div>
            <div class="faq-answer">
                <p>${faq.answer}</p>
            </div>
        </div>
    `).join('');
}

function toggleFAQ(index) {
    const faqItems = document.querySelectorAll('.faq-item');
    const clickedItem = faqItems[index];
    const isActive = clickedItem.classList.contains('active');
    
    // Close all FAQs
    faqItems.forEach(item => {
        item.classList.remove('active');
        item.querySelector('.faq-icon').textContent = '+';
    });
    
    // Toggle clicked FAQ
    if (!isActive) {
        clickedItem.classList.add('active');
        clickedItem.querySelector('.faq-icon').textContent = '-';
    }
}

// ==========================================
// COUNTER ANIMATION
// ==========================================

function initCounters() {
    const counters = document.querySelectorAll('.stat-number, .stat-count');
    
    const observerOptions = {
        threshold: 0.5,
        rootMargin: '0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
                const target = parseInt(entry.target.dataset.target);
                animateCounter(entry.target, target);
                entry.target.classList.add('counted');
            }
        });
    }, observerOptions);
    
    counters.forEach(counter => observer.observe(counter));
}

// ==========================================
// SMOOTH SCROLL
// ==========================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block