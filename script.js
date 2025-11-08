document.addEventListener('DOMContentLoaded', () => {
    // --- Page Elements ---
    const pageLogin = document.getElementById('page-login');
    const pageDashboard = document.getElementById('page-dashboard');
    const pageTripDetails = document.getElementById('page-trip-details');
    const pageDestinationDetails = document.getElementById('page-destination-details');
    const pageAddExpense = document.getElementById('page-add-expense');

    // --- Button Elements ---
    const skipBtn = document.getElementById('skip-btn');
    const googleBtn = document.getElementById('google-btn');
    const logoutBtn = document.getElementById('logout-btn');
    const planBtn = document.getElementById('plan-trip-btn');
    
    // Back buttons
    const backToDashboardBtns = document.querySelectorAll('.back-to-dashboard-btn');
    
    // Destination Details Page
    const destGrid = document.getElementById('dest-grid');
    const detailCoverImage = document.getElementById('detail-cover-image');
    const detailTitle = document.getElementById('detail-title');
    const detailTips = document.getElementById('detail-tips');
    const detailPlacesGrid = document.getElementById('detail-places-grid');

    // Expense Modal
    const addExpenseBtn = document.getElementById('add-expense-btn');
    const closeExpenseModalBtn = document.getElementById('close-expense-modal-btn');
    const cancelExpenseBtn = document.getElementById('cancel-expense-btn');
    const expenseForm = document.getElementById('expense-form');

    // --- Search ---
    const searchInput = document.getElementById('search-input');

    // --- NEW: Data for all destinations ---
    const destinationData = {
        "taj mahal agra": {
            title: "Taj Mahal — Agra",
            coverImage: "https://images.unsplash.com/photo-1564507592333-c6065716c092?auto=format&fit=crop&w=1770&q=80",
            tips: "Visit early in the morning (around 6 AM) to avoid massive crowds and to see the marble change color with the sunrise. Remember, it's closed on Fridays. Don't forget to explore the nearby Agra Fort for a complete historical perspective.",
            places: [
                { name: "Agra Fort", desc: "A UNESCO World Heritage site, this massive red sandstone fortress was the main residence of Mughal emperors.", img: "https://source.unsplash.com/100x100/?agra,fort" },
                { name: "Mehtab Bagh", desc: "The 'Moonlight Garden' across the river, offering a stunning, symmetrical view of the Taj Mahal at sunset.", img: "https://source.unsplash.com/100x100/?mehtab,bagh" }
            ]
        },
        "jaipur pink city rajasthan": {
            title: "Jaipur — Pink City",
            coverImage: "https://images.unsplash.com/photo-1564501049412-61c2a3083e91?auto=format&fit=crop&w=1770&q=80",
            tips: "Welcome to India's Pink City! Jaipur is a vibrant blend of old and new. For the best experience, visit the forts like Amer and Nahargarh early in the morning. Always be ready to bargain (respectfully!) with shopkeepers and auto-rickshaw drivers.",
            places: [
                { name: "Hawa Mahal", desc: "Iconic palace with a unique five-story facade, built for royal ladies to observe street festivals.", img: "https://source.unsplash.com/100x100/?jaipur,palace" },
                { name: "Amer Fort", desc: "A massive, opulent hilltop fort and palace complex overlooking Maota Lake. Famous for its artistic style.", img: "https://source.unsplash.com/100x100/?jaipur,fort" }
            ]
        },
        "varanasi ganga uttar pradesh": {
            title: "Varanasi — Ghats",
            coverImage: "https://images.unsplash.com/photo-1520423608244-b2b51b369c64?auto=format&fit=crop&w=1770&q=80",
            tips: "Experience the city's spiritual heart by taking a boat ride on the Ganges at both sunrise and sunset. Witness the evening Ganga Aarti ceremony at Dashashwamedh Ghat, but be prepared for large crowds. Explore the narrow alleys (galis) of the old city.",
            places: [
                { name: "Dashashwamedh Ghat", desc: "The main ghat in Varanasi, famous for its spectacular evening Ganga Aarti ceremony.", img: "https://source.unsplash.com/100x100/?varanasi,ghat" },
                { name: "Kashi Vishwanath Temple", desc: "One of the most famous Hindu temples, dedicated to Lord Shiva, located in the heart of the city.", img: "https://source.unsplash.com/100x100/?varanasi,temple" }
            ]
        },
        "delhi india gate new delhi": {
            title: "New Delhi — Monuments",
            coverImage: "https://images.unsplash.com/photo-1585506895315-38101a0b368a?auto=format&fit=crop&w=1770&q=80",
            tips: "Delhi is a city of two halves: Old and New. Use the Delhi Metro for efficient travel. Explore Old Delhi's chaotic charm and street food (like Chandni Chowk), and contrast it with the wide, green avenues of Lutyens' Delhi.",
            places: [
                { name: "Humayun's Tomb", desc: "A stunning example of Mughal architecture that inspired the Taj Mahal. A peaceful and beautiful complex.", img: "https://source.unsplash.com/100x100/?humayun,tomb" },
                { name: "Qutub Minar", desc: "The world's tallest brick minaret, this UNESCO site is an incredible example of Indo-Islamic architecture.", img: "https://source.unsplash.com/100x100/?qutub,minar" }
            ]
        },
        "goa beaches": {
            title: "Goa — Beaches",
            coverImage: "https://images.unsplash.com/photo-1560179407-9f0e8add8f49?auto=format&fit=crop&w=1770&q=80",
            tips: "Goa is split into North and South. North Goa is known for its vibrant nightlife, markets (like Anjuna), and busy beaches. South Goa offers quieter, more pristine beaches and luxury resorts. Rent a scooter to explore, but always wear a helmet!",
            places: [
                { name: "Palolem Beach", desc: "A beautiful, crescent-shaped beach in South Goa known for its calm waters and 'Silent Noise' headphone parties.", img: "https://source.unsplash.com/100x100/?palolem,beach" },
                { name: "Old Goa", desc: "Visit the UNESCO-listed churches like the Basilica of Bom Jesus, which holds the remains of St. Francis Xavier.", img: "https://source.unsplash.com/100x100/?old,goa,church" }
            ]
        },
        "kerala backwaters": {
            title: "Kerala — Backwaters",
            coverImage: "https://images.unsplash.com/photo-1559592413-b6d51421a721?auto=format&fit=crop&w=1770&q=80",
            tips: "The best way to experience the backwaters is by hiring a traditional houseboat (Kettuvallam) for an overnight stay from Alleppey (Alappuzha). Enjoy the serene landscape, coconut groves, and fresh local cuisine prepared on the boat.",
            places: [
                { name: "Alleppey (Alappuzha)", desc: "The main hub for backwater houseboat cruises. A network of canals, lagoons, and lakes.", img: "https://source.unsplash.com/100x100/?alleppey,houseboat" },
                { name: "Munnar", desc: "Though not in the backwaters, it's Kerala's famous hill station, known for its vast tea plantations.", img: "https://source.unsplash.com/100x100/?munnar,tea" }
            ]
        },
        "leh ladakh jammu kashmir": {
            title: "Leh — Ladakh",
            coverImage: "https://images.unsplash.com/photo-1542158097-9478f1d2d87e?auto=format&fit=crop&w=1770&q=80",
            tips: "Acclimatize! Spend at least two full days in Leh doing minimal activity before venturing to higher altitudes. The altitude sickness is real. Stay hydrated. The best time to visit is from May to September. Rent a motorbike for stunning scenic drives.",
            places: [
                { name: "Pangong Tso Lake", desc: "A breathtakingly beautiful high-altitude lake that changes color, famously featured in the movie '3 Idiots'.", img: "https://source.unsplash.com/100x100/?pangong,lake" },
                { name: "Nubra Valley", desc: "A high-altitude desert known for its sand dunes and double-humped Bactrian camels.", img: "https://source.unsplash.com/100x100/?nubra,valley" }
            ]
        },
        "rishikesh yoga adventure uttarakhand": {
            title: "Rishikesh — Adventure & Yoga",
            coverImage: "https://images.unsplash.com/photo-1561626315-9f0d52f750b3?auto=format&fit=crop&w=1770&q=80",
            tips: "Known as the 'Yoga Capital of the World'. It's also a hub for adventure sports like white-water rafting (best from September to November) and bungee jumping. Visit the 'Beatles Ashram' for a dose of history and art.",
            places: [
                { name: "Laxman Jhula & Ram Jhula", desc: "Iconic suspension bridges across the Ganges, offering scenic views of the river and temples.", img: "https://source.unsplash.com/100x100/?laxman,jhula" },
                { name: "The Beatles Ashram", desc: "The abandoned ashram where The Beatles stayed and wrote many songs. Now a popular spot for its graffiti art.", img: "https://source.unsplash.com/100x100/?beatles,ashram" }
            ]
        },
        "ooty nilgiris tamil nadu": {
            title: "Ooty — Nilgiris",
            coverImage: "https://images.unsplash.com/photo-1616182219918-0212d11f6c2f?auto=format&fit=crop&w=1770&q=80",
            tips: "Known as the 'Queen of Hill Stations'. Ride the Nilgiri Mountain Railway (Toy Train) for a scenic journey. Visit the Government Botanical Gardens. The weather can be unpredictable, so always carry a light jacket or sweater.",
            places: [
                { name: "Ooty Lake", desc: "A popular artificial lake with boating facilities, surrounded by eucalyptus trees.", img: "https://source.unsplash.com/100x100/?ooty,lake" },
                { name: "Doddabetta Peak", desc: "The highest peak in the Nilgiris, offering panoramic views of the surrounding hills.", img: "https://source.unsplash.com/100x100/?doddabetta,peak" }
            ]
        },
        "darjeeling tea west bengal": {
            title: "Darjeeling — Tea Gardens",
            coverImage: "https://images.unsplash.com/photo-1576364134551-077114115160?auto=format&fit=crop&w=1770&q=80",
            tips: "Wake up before dawn to see the sunrise over Kanchenjunga from Tiger Hill. Take a joyride on the Darjeeling Himalayan Railway ('Toy Train'). Visit a tea estate like Happy Valley to see how tea is processed.",
            places: [
                { name: "Tiger Hill", desc: "Famous for its stunning sunrise views over Mt. Kanchenjunga and the Eastern Himalayan peaks.", img: "https://source.unsplash.com/100x100/?tiger,hill,darjeeling" },
                { name: "Ghoom Monastery", desc: "One of the oldest monasteries in Darjeeling, it houses a 15-foot high statue of the Maitreya Buddha.", img: "https://source.unsplash.com/100x100/?ghoom,monastery" }
            ]
        },
        "hampi ruins karnataka": {
            title: "Hampi — Ancient Ruins",
            coverImage: "https://images.unsplash.com/photo-1560370032-9626e2868c68?auto=format&fit=crop&w=1770&q=80",
            tips: "A UNESCO World Heritage site with a vast landscape of ancient ruins. Rent a bicycle or scooter to cover the large area. The 'Virupapur Gaddi' (hippie island) across the river offers a more relaxed vibe and guesthouses.",
            places: [
                { name: "Virupaksha Temple", desc: "The main temple in Hampi, dedicated to Lord Shiva, and one of the oldest functioning temples in India.", img: "https://source.unsplash.com/100x100/?virupaksha,temple" },
                { name: "Vitthala Temple", desc: "Famous for its iconic stone chariot and musical pillars, representing the pinnacle of Hampi's art.", img: "https://source.unsplash.com/100x100/?vitthala,temple" }
            ]
        },
        "udaipur lakes palaces rajasthan": {
            title: "Udaipur — Lakes & Palaces",
            coverImage: "https://images.unsplash.com/photo-1544971597-a3ab0d1c81e3?auto=format&fit=crop&w=1770&q=80",
            tips: "Often called the 'City of Lakes' or 'Venice of the East'. Take a boat ride on Lake Pichola, especially at sunset. The City Palace complex is a must-visit, but it's huge, so allocate at least 2-3 hours.",
            places: [
                { name: "City Palace", desc: "A magnificent palace complex on the banks of Lake Pichola, showcasing a blend of Rajasthani and Mughal architecture.", img: "https://source.unsplash.com/100x100/?udaipur,city,palace" },
                { name: "Lake Pichola", desc: "The beautiful artificial lake that is the heart of Udaipur. Don't miss the Jag Mandir and Lake Palace.", img: "https://source.unsplash.com/100x100/?lake,pichola" }
            ]
        }
    };

    // --- Page Switching Function ---
    function showPage(pageId) {
        // Hide all pages
        [pageLogin, pageDashboard, pageTripDetails, pageDestinationDetails].forEach(page => {
            if (page) page.classList.add('hidden');
        });

        // Hide modals
        if (pageAddExpense) pageAddExpense.classList.add('hidden');

        // Show the target page
        const targetPage = document.getElementById(pageId);
        if (targetPage) {
            targetPage.classList.remove('hidden');
            
            // --- FIX ---
            // Check if feather icons library is loaded before calling it
            if (typeof feather !== 'undefined') {
                feather.replace();
            } else {
                console.warn("Feather icons library not loaded yet.");
            }
        } else {
            console.error("Page not found:", pageId);
        }
    }

    // --- Navigation Functions ---
    const goToDashboard = (e) => {
        if (e) e.preventDefault();
        showPage('page-dashboard');
    };

    const goToLogin = () => {
        showPage('page-login');
    };

    // --- Event Listeners ---

    // Page 1: Login
    if (skipBtn) skipBtn.addEventListener('click', goToDashboard);
    if (googleBtn) googleBtn.addEventListener('click', goToDashboard);

    // Page 2: Dashboard
    if (logoutBtn) logoutBtn.addEventListener('click', goToLogin);
    
    // "Plan New Trip" button now goes to the detailed page
    if (planBtn) {
        planBtn.addEventListener('click', () => {
            showPage('page-trip-details');
            // No longer need feather.replace() here
        });
    }

    // "Back to Dashboard" buttons
    backToDashboardBtns.forEach(btn => {
        btn.addEventListener('click', goToDashboard);
    });

    // Dashboard Grid: Click on a destination card
    if (destGrid) {
        destGrid.addEventListener('click', (e) => {
            const card = e.target.closest('.destination-card');
            if (!card) return;

            const dataName = card.getAttribute('data-name');
            const data = destinationData[dataName];

            if (data) {
                // Populate the details page
                if (detailCoverImage) detailCoverImage.src = data.coverImage;
                if (detailTitle) detailTitle.textContent = data.title;
                if (detailTips) detailTips.textContent = data.tips;

                // Dynamically build the "Places to See" grid
                if (detailPlacesGrid) {
                    detailPlacesGrid.innerHTML = ''; // Clear old content
                    
                    // --- FIX: Replaced .innerHTML with safe DOM creation ---
                    data.places.forEach(place => {
                        // Create elements
                        const placeEl = document.createElement('div');
                        placeEl.className = 'flex gap-4';

                        const img = document.createElement('img');
                        img.src = place.img;
                        img.className = 'w-24 h-24 rounded-lg object-cover';
                        img.alt = place.name;
                        // Assign onerror fallback safely
                        img.onerror = function() {
                            this.onerror = null;
                            this.src = 'https://placehold.co/100x100/cccccc/666666?text=Image';
                        };

                        const div = document.createElement('div');

                        const h3 = document.createElement('h3');
                        h3.className = 'font-semibold text-gray-800';
                        h3.textContent = place.name; // Use .textContent for safety

                        const p = document.createElement('p');
                        p.className = 'text-sm text-gray-600 mt-1';
                        p.textContent = place.desc; // Use .textContent for safety

                        const a = document.createElement('a');
                        a.href = '#';
                        a.className = 'text-sm font-medium text-blue-600 hover:underline mt-2 inline-block';
                        a.textContent = 'Learn more'; // Use .textContent for safety

                        // Append elements
                        div.appendChild(h3);
                        div.appendChild(p);
                        div.appendChild(a);

                        placeEl.appendChild(img);
                        placeEl.appendChild(div);

                        detailPlacesGrid.appendChild(placeEl);
                    });
                }
                
                // Show the details page
                showPage('page-destination-details');
            } else {
                console.warn("No data found for:", dataName);
                // Optionally, show a "not found" message
                if (detailTitle) detailTitle.textContent = 'Details not found';
                if (detailTips) detailTips.textContent = 'Sorry, we dont have detailed information for this destination yet.';
                if (detailPlacesGrid) detailPlacesGrid.innerHTML = '';
                showPage('page-destination-details');
            }
        });
    }

    // --- Trip Planner Page: Expense Modal ---
    if (addExpenseBtn) {
        addExpenseBtn.addEventListener('click', () => {
            if (pageAddExpense) pageAddExpense.classList.remove('hidden');
        });
    }
    if (closeExpenseModalBtn) {
        closeExpenseModalBtn.addEventListener('click', () => {
            if (pageAddExpense) pageAddExpense.classList.add('hidden');
        });
    }
    if (cancelExpenseBtn) {
        // --- THIS WAS THE ERROR ---
        // Corrected from (e)_ => to (e) =>
        cancelExpenseBtn.addEventListener('click', (e) => {
            e.preventDefault();
            if (pageAddExpense) pageAddExpense.classList.add('hidden');
        });
    }
    if (expenseForm) {
        expenseForm.addEventListener('submit', (e) => {
            e.preventDefault();
            // In a real app, you'd save the expense data here.
            console.log('Expense saved!');
            if (pageAddExpense) pageAddExpense.classList.add('hidden');
            expenseForm.reset();
        });
    }


    // --- Simple Search (Dashboard) ---
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            const q = e.target.value.trim().toLowerCase();
            const cards = destGrid.querySelectorAll('.destination-card');
            cards.forEach(card => {
                const name = card.getAttribute('data-name') || '';
                const visible = !q || name.includes(q);
                card.style.display = visible ? '' : 'none';
            });
        });

        // Allow Enter on search to focus first visible card
        searchInput.addEventListener('keydown', (ev) => {
            if (ev.key === 'Enter') {
                ev.preventDefault();
                const first = destGrid.querySelector('.destination-card:not([style*="display: none"])');
                first?.querySelector('h4')?.focus();
            }
        });
    }

    // Initial setup
    showPage('page-login'); // Start on the login page
    // feather.replace() will be called by showPage()
});