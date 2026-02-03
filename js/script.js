document.addEventListener('DOMContentLoaded', () => {
    // Preloader Logic
    const preloaderHTML = `<div id="preloader"><div class="loader"></div></div>`;
    document.body.insertAdjacentHTML('afterbegin', preloaderHTML);

    const preloader = document.getElementById('preloader');
    if (preloader) {
        window.addEventListener('load', () => {
            setTimeout(() => {
                preloader.style.opacity = '0';
                setTimeout(() => {
                    preloader.style.display = 'none';
                }, 500);
            }, 1000); // 1 second delay
        });
    }

    // ... existing navigation logic ...

    // Mobile Menu Toggle
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    const links = document.querySelectorAll('.nav-links li');

    if (hamburger) {
        hamburger.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            hamburger.classList.toggle('toggle');
        });
    }

    // Sticky Navbar Background & Scroll
    const navbar = document.querySelector('.navbar');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.background = 'rgba(255, 255, 255, 0.98)';
            navbar.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
        } else {
            navbar.style.background = 'rgba(255, 255, 255, 0.95)';
            navbar.style.boxShadow = '0 1px 2px 0 rgb(0 0 0 / 0.05)';
        }
    });

    // Active Link Highlighting
    const currentLocation = location.href;
    const menuItem = document.querySelectorAll('.nav-links a:not(.btn)');
    const menuLength = menuItem.length;
    for (let i = 0; i < menuLength; i++) {
        if (menuItem[i].href === currentLocation) {
            menuItem[i].className = "active";
        }
    }

    // Scroll Animations (Fade Up)
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const animatedElements = document.querySelectorAll('.feature-card, .product-card, .industry-card, .section-title');

    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });

    // --- QUOTE MODAL LOGIC START ---

    // 1. Create Modal Markup
    const quoteModalHTML = `
    <div id="quoteModal" class="modal">
        <div class="quote-modal-content">
            <span class="quote-close">&times;</span>
            <div class="quote-header">
                <h2>Get a Quick Quote</h2>
                <p>Fill out the form below and we will get back to you shortly.</p>
            </div>
            <form id="popupQuoteForm">
                <div class="form-group">
                    <label for="q-name">Full Name</label>
                    <input type="text" id="q-name" name="name" required placeholder="John Doe">
                </div>
                <div class="form-group">
                    <label for="q-email">Email Address</label>
                    <input type="email" id="q-email" name="email" required placeholder="john@example.com">
                </div>
                <div class="form-group">
                    <label for="q-phone">Phone Number</label>
                    <input type="tel" id="q-phone" name="phone" required placeholder="+91 9876543210">
                </div>
                <div class="form-group">
                    <label for="q-interest">Interested Machine</label>
                    <select id="q-interest" name="interest">
                        <option value="General Inquiry">General Inquiry</option>
                        <option value="Fiber Laser Marker">Fiber Laser Marking Machine</option>
                        <option value="CO2 Laser Marker">CO2 Laser Marking Machine</option>
                        <option value="CO2 Laser Cutter">CO2 Laser Cutting Machine</option>
                        <option value="Jewelry Engraver">Jewelry Laser Engraving Machine</option>
                        <option value="UV Laser">Precision UV Laser System</option>
                        <option value="Fly Laser">Fly Laser Marking Machine</option>
                    </select>
                </div>
                <div class="form-group">
                    <label for="q-message">Message (Optional)</label>
                    <textarea id="q-message" name="message" rows="3" placeholder="Any specific requirements?"></textarea>
                </div>
                <button type="submit" class="btn btn-primary">Request Quote</button>
            </form>
        </div>
    </div>
    `;

    // Inject into body
    document.body.insertAdjacentHTML('beforeend', quoteModalHTML);

    // 2. Event Listeners
    const quoteModal = document.getElementById('quoteModal');
    const quoteCloseBtn = quoteModal.querySelector('.quote-close');
    const quoteForm = document.getElementById('popupQuoteForm');

    // Function to open modal
    function openQuoteModal(e) {
        e.preventDefault();
        quoteModal.style.display = "block";
    }

    // Function to close modal
    function closeQuoteModal() {
        quoteModal.style.display = "none";
    }

    // Target "Get Quote" buttons
    // We target the Navbar button specifically
    const navbarQuoteBtn = document.querySelector('.navbar .btn-primary');
    if (navbarQuoteBtn) {
        navbarQuoteBtn.addEventListener('click', openQuoteModal);
    }

    // Also target any other "Get Quote" or "Enquire Now" type buttons that link to contact.html
    // Use a broad selector: any 'a' tag with 'btn' class that links to 'contact.html'
    // BUT exclude nav links if they are not buttons (already handled by selector)
    const otherQuoteBtns = document.querySelectorAll('a[href="contact.html"].btn');
    otherQuoteBtns.forEach(btn => {
        // Avoid double binding if we already bound the navbar one, but it's safe to overwrite or check
        btn.addEventListener('click', openQuoteModal);
    });

    // Close on X click
    if (quoteCloseBtn) {
        quoteCloseBtn.addEventListener('click', closeQuoteModal);
    }

    // Close on Outside click
    window.addEventListener('click', (e) => {
        if (e.target == quoteModal) {
            closeQuoteModal();
        }
        // Existing modal outside click logic handled separately or below?
        // Note: multiple modals might exist. We should check specifically.
    });

    // Form Submission (Simulated)
    if (quoteForm) {
        quoteForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = quoteForm.querySelector('button[type="submit"]');
            const originalText = btn.innerText;

            btn.innerText = "Sending...";
            btn.disabled = true;

            // Simulate network request
            setTimeout(() => {
                alert("Thank you! Your quote request has been sent. Our team will contact you soon.");
                quoteForm.reset();
                closeQuoteModal();
                btn.innerText = originalText;
                btn.disabled = false;
            }, 1500);
        });
    }

    // --- QUOTE MODAL LOGIC END ---

    // ... existing gallery/product modal logic ...

    // Gallery Modal (Only runs on gallery page)
    const galleryItems = document.querySelectorAll('.gallery-item img');

    if (galleryItems.length > 0) {
        // Create Modal Elements dynamically if they don't exist
        let modal = document.getElementById('imageModal');
        if (!modal) {
            modal = document.createElement('div');
            modal.id = 'imageModal';
            modal.className = 'modal';
            modal.innerHTML = `
                <span class="close">&times;</span>
                <img class="modal-content" id="modalImg">
            `;
            document.body.appendChild(modal);
        }

        const modalImg = document.getElementById("modalImg");
        const span = document.getElementsByClassName("close")[0];

        galleryItems.forEach(img => {
            img.addEventListener('click', function () {
                modal.style.display = "block";
                modalImg.src = this.src;
            });
        });

        // Use distinct close handler for image modal if possible, or share logic carefully
        span.onclick = function () {
            modal.style.display = "none";
        }

        // Close when clicking outside (Specific to this modal)
        modal.onclick = function (event) {
            if (event.target == modal) {
                modal.style.display = "none";
            }
        }
    }
    // Product Details Modal
    const productBtns = document.querySelectorAll('.view-details-btn');

    if (productBtns.length > 0) {
        let modal = document.getElementById('imageModal');
        // Ensure modal exists (reuse if created by gallery, or create new)
        if (!modal) {
            modal = document.createElement('div');
            modal.id = 'imageModal';
            modal.className = 'modal';
            modal.innerHTML = `
                <div class="modal-body">
                    <span class="close">&times;</span>
                    <div class="modal-left">
                        <img class="modal-content" id="modalImg">
                    </div>
                <div id="modalText" class="modal-right"></div>
                </div>
            `;
            document.body.appendChild(modal);
        } else {
            // If modal exists (from gallery), ensure it has the text container
            if (!document.getElementById('modalText')) {
                const textDiv = document.createElement('div');
                textDiv.id = 'modalText';
                textDiv.style.cssText = "color: white; text-align: center; max-width: 700px; margin: 20px auto; padding: 0 20px;";
                modal.appendChild(textDiv);
            }
        }

        const modalImg = document.getElementById("modalImg");
        const modalText = document.getElementById("modalText");

        // Find close within modal (careful if it was just created)
        const span = modal.querySelector(".close");

        productBtns.forEach(btn => {
            btn.addEventListener('click', function (e) {
                e.preventDefault();
                modal.style.display = "block";
                modalImg.src = this.getAttribute('data-img');

                // Populate details
                const title = this.getAttribute('data-title');
                const desc = this.getAttribute('data-desc');
                const price = this.getAttribute('data-price');

                // Check if Get Exact Quote button inside this modal needs to open the quote modal
                // We add a special ID or class to it
                modalText.innerHTML = `
                    <h2 style="color: var(--accent-color); margin-bottom: 1rem; text-align: left;">${title}</h2>
                    <p style="margin-bottom: 1rem; font-size: 1.1rem; text-align: left; color: #fff;">${desc}</p>
                    <p style="font-size: 1.25rem; font-weight: bold; color: #fff; text-align: left;">Price Range: ${price}</p>
                    <a href="#" class="btn btn-primary trigger-quote-modal" style="margin-top: 1.5rem; display: inline-block;">Get Exact Quote</a>
                `;

                // Bind the new button inside the modal to open the quote modal
                const innerQuoteBtn = modalText.querySelector('.trigger-quote-modal');
                if (innerQuoteBtn) {
                    innerQuoteBtn.addEventListener('click', (ev) => {
                        ev.preventDefault();
                        modal.style.display = "none"; // Close product modal
                        openQuoteModal(ev); // Open quote modal
                    });
                }
            });
        });

        if (span) {
            span.onclick = function () {
                modal.style.display = "none";
            }
        }

        modal.onclick = function (event) {
            if (event.target == modal) {
                modal.style.display = "none";
            }
        }
    }
});
