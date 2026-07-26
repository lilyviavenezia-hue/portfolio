/* ════════════════════════════════════════════════════════════
   GDSC-UTP Workshop — Portfolio JavaScript
   script.js
   ════════════════════════════════════════════════════════════

   Concepts used in this file (all covered in the slides!):
     ✅ const / let variables
     ✅ document.querySelector() — selecting DOM elements
     ✅ addEventListener() — listening for user events
     ✅ classList.toggle() — toggling CSS classes
     ✅ Arrow functions  () => { }
     ✅ Template literals  `Hello ${name}!`
     ✅ event.preventDefault() — stopping default behaviour

   ════════════════════════════════════════════════════════════ */


/* ─── STEP 1: SELECT THE ELEMENTS WE NEED ───────────────────
   querySelector() finds the FIRST element matching a CSS selector.
   We store them in const variables so we can reuse them below.
───────────────────────────────────────────────────────────── */

const darkToggleBtn  = document.querySelector('#dark-toggle');
const contactForm    = document.querySelector('#contact-form');
const nameInput      = document.querySelector('#name');
const emailInput     = document.querySelector('#email');
const messageInput   = document.querySelector('#message');


/* ─── STEP 2: DARK MODE TOGGLE ───────────────────────────────
   When the user clicks the 🌙 button, we:
     1. Toggle the "dark-mode" class on <body>  →  swaps all CSS variables
     2. Update the button icon between 🌙 and ☀️
───────────────────────────────────────────────────────────── */
// Apply theme and persist preference
function applyTheme(isDark) {
  document.body.classList.toggle('dark-mode', isDark);
  if (darkToggleBtn) darkToggleBtn.textContent = isDark ? '☀️' : '🌙';
  try { localStorage.setItem('theme', isDark ? 'dark' : 'light'); } catch (e) {}
}

// Initialize theme on load
(function initTheme() {
  let saved = null;
  try { saved = localStorage.getItem('theme'); } catch (e) { saved = null; }

  if (saved === 'dark') applyTheme(true);
  else if (saved === 'light') applyTheme(false);
  else {
    const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    applyTheme(prefersDark);
  }
})();

// Toggle button handler (if present)
if (darkToggleBtn) {
  darkToggleBtn.addEventListener('click', () => {
    const isDark = document.body.classList.toggle('dark-mode');
    darkToggleBtn.textContent = isDark ? '☀️' : '🌙';
    try { localStorage.setItem('theme', isDark ? 'dark' : 'light'); } catch (e) {}
  });
}


/* ─── STEP 3: CONTACT FORM SUBMISSION ───────────────────────
   When the user clicks "Send Message", we:
     1. Prevent the page from refreshing (default form behaviour)
     2. Read the values the user typed
     3. Show a friendly thank-you alert
     4. Clear the form fields
───────────────────────────────────────────────────────────── */

contactForm.addEventListener('submit', (event) => {

  // This stops the browser from reloading the page when the form is submitted.
  // Without this line, everything you typed would disappear!
  event.preventDefault();

  // Read the values the user typed into the form fields.
  // .value gives us the text content of an input element.
  const name    = nameInput.value;
  const email   = emailInput.value;
  const message = messageInput.value;

  // Quick check: make sure the user actually filled in the fields.
  if (name === '' || email === '' || message === '') {
    alert('Please fill in all fields before sending!');
    return;   // Stop here — don't continue if fields are empty
  }

  // TODO (3): Show a thank-you alert using a TEMPLATE LITERAL.
  //
  //   Template literals use backticks ` ` instead of quotes,
  //   and let you embed variables directly with ${variableName}.
  //
  //   Write an alert that includes the sender's name AND email.
  //   Example output: "Thanks Ahmad! We'll reply to you@utp.edu.my soon."
  //
  //   Starter:  alert(`Thanks ${  }! We'll reply to ${  } soon.`);
  //
  //   Fill in the blanks below:
  /* ↓ YOUR CODE HERE ↓ */


  /* ↑ YOUR CODE HERE ↑ */


  // Clear the form inputs after sending.
  contactForm.reset();

});


/* ─── BONUS: SMOOTH SCROLL HIGHLIGHTING ─────────────────────
   This is a BONUS feature — only attempt it after finishing the TODOs!

   It highlights the nav link that corresponds to the section
   currently visible on screen as the user scrolls.

   We use the IntersectionObserver API for this.
   Don't worry if this is new — it's beyond today's scope.
───────────────────────────────────────────────────────────── */

// Select all sections that have an id attribute
const sections  = document.querySelectorAll('section[id]');
const navLinks  = document.querySelectorAll('.nav-links a');

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        // Remove 'active' class from all nav links
        navLinks.forEach((link) => link.classList.remove('active'));

        // Add 'active' class to the link that matches this section
        const activeLink = document.querySelector(
          `.nav-links a[href="#${entry.target.id}"]`
        );
        if (activeLink) activeLink.classList.add('active');
      }
    });
  },
  { threshold: 0.4 }   // 40% of the section must be visible
);

// Start observing each section
sections.forEach((section) => observer.observe(section));
