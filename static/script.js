/* ==========================================================================
   Proof Over Pedigree — Main JavaScript
   Navbar, Animations, Candidate/Recruiter Registration and Assessment
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {

  /* ---------- 1. Element References ---------- */

  const header = document.getElementById("site-header");
  const navToggle = document.getElementById("nav-toggle");
  const primaryNav = document.getElementById("primary-nav");
  const navLinks = document.querySelectorAll(".nav-link");
  const sections = document.querySelectorAll("main section[id]");
  const revealElements = document.querySelectorAll(".reveal");

  // Login Modal
  const loginModal = document.getElementById("login-modal");
  const modalCloseBtn = document.getElementById("modal-close");
  const modalSubtitle = document.getElementById("modal-subtitle");
  const roleTabs = document.querySelectorAll(".role-tab");
  const loginForm = document.getElementById("login-form");

  const emailInput = document.getElementById("login-email");
  const passwordInput = document.getElementById("login-password");
  const formFeedback = document.getElementById("form-feedback");
  const loginSubmitBtn = document.getElementById("login-submit-btn");
  const openLoginButtons = document.querySelectorAll("[data-open-login]");

  // Registration Elements
  const fullNameGroup = document.getElementById("fullname-group");
  const skillsGroup = document.getElementById("skills-group");
  const fullNameInput = document.getElementById("login-fullname");
  const skillsInput = document.getElementById("login-skills");
  const toggleRegisterBtn = document.getElementById("toggle-register");
  const accountSwitchText = document.getElementById("account-switch-text");

  let currentRole = "candidate";
  let currentMode = "register";
  let lastFocusedElement = null;

  /* ---------- 2. Navbar Scroll Effect ---------- */

  function updateHeaderStyle() {
    if (header) {
      header.classList.toggle("scrolled", window.scrollY > 12);
    }
  }

  updateHeaderStyle();

  window.addEventListener("scroll", updateHeaderStyle, {
    passive: true
  });

  /* ---------- 3. Mobile Navigation ---------- */

  function setMenuOpen(isOpen) {
    if (!primaryNav || !navToggle) return;

    primaryNav.classList.toggle("open", isOpen);
    navToggle.setAttribute("aria-expanded", String(isOpen));
  }

  if (navToggle && primaryNav) {
    navToggle.addEventListener("click", () => {
      setMenuOpen(!primaryNav.classList.contains("open"));
    });

    navLinks.forEach((link) => {
      link.addEventListener("click", () => setMenuOpen(false));
    });

    document.addEventListener("click", (event) => {
      if (
        header &&
        !header.contains(event.target) &&
        primaryNav.classList.contains("open")
      ) {
        setMenuOpen(false);
      }
    });
  }

  /* ---------- 4. Active Navigation Highlight ---------- */

  if (sections.length > 1 && "IntersectionObserver" in window) {

    const sectionObserver = new IntersectionObserver(
      (entries) => {

        entries.forEach((entry) => {

          if (entry.isIntersecting) {

            const activeId = entry.target.getAttribute("id");

            navLinks.forEach((link) => {

              link.classList.toggle(
                "active",
                link.getAttribute("href") === `#${activeId}`
              );

            });
          }
        });

      },
      {
        rootMargin: "-40% 0px -50% 0px",
        threshold: 0
      }
    );

    sections.forEach((section) => {
      sectionObserver.observe(section);
    });
  }

  /* ---------- 5. Scroll Reveal Animations ---------- */

  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  if (
    prefersReducedMotion ||
    !("IntersectionObserver" in window)
  ) {

    revealElements.forEach((element) => {
      element.classList.add("is-visible");
    });

  } else {

    const revealObserver = new IntersectionObserver(
      (entries, observer) => {

        entries.forEach((entry) => {

          if (entry.isIntersecting) {

            entry.target.classList.add("is-visible");

            observer.unobserve(entry.target);
          }

        });

      },
      {
        threshold: 0.12
      }
    );

    revealElements.forEach((element) => {
      revealObserver.observe(element);
    });
  }

  /* ---------- 6. Candidate & Recruiter Registration ---------- */

  if (
    loginModal &&
    modalCloseBtn &&
    loginForm &&
    emailInput &&
    passwordInput &&
    formFeedback &&
    loginSubmitBtn &&
    fullNameGroup &&
    skillsGroup &&
    fullNameInput &&
    skillsInput &&
    toggleRegisterBtn &&
    accountSwitchText
  ) {

    const roleCopy = {

      candidate: {
        subtitle: "Showcase your verified skills and explore opportunities.",
        buttonText: "Register as Candidate",
        placeholder: "candidate@example.com"
      },

      recruiter: {
        subtitle: "Review blind skill profiles and hire with confidence.",
        buttonText: "Register as Recruiter",
        placeholder: "recruiter@company.com"
      }

    };

    function clearFeedback() {

      formFeedback.textContent = "";
      formFeedback.className = "form-feedback";

    }

    function showFeedback(message, type) {

      formFeedback.textContent = message;
      formFeedback.className = `form-feedback ${type}`;

    }

	function updateFormMode() {

	    const isRegister = currentMode === "register";
	    const isCandidate = currentRole === "candidate";

	    fullNameGroup.hidden = !isRegister;

	    skillsGroup.hidden = !(isRegister && isCandidate);

	    loginSubmitBtn.textContent = isRegister
	        ? roleCopy[currentRole].buttonText
	        : `Login as ${isCandidate ? "Candidate" : "Recruiter"}`;

	    modalSubtitle.textContent = isRegister
	        ? roleCopy[currentRole].subtitle
	        : `Sign in to your ${currentRole} account.`;

	    toggleRegisterBtn.textContent = isRegister
	        ? "Login"
	        : "Register";

	    accountSwitchText.firstChild.textContent = isRegister
	        ? "Already have an account? "
	        : "Don't have an account? ";

	    emailInput.placeholder = roleCopy[currentRole].placeholder;

	    clearFeedback();
	}

    function setRole(role) {

      currentRole = role === "recruiter"
        ? "recruiter"
        : "candidate";

      roleTabs.forEach((tab) => {

        const isSelected = tab.dataset.role === currentRole;

        tab.classList.toggle("active", isSelected);

        tab.setAttribute(
          "aria-selected",
          String(isSelected)
        );

      });

      updateFormMode();
    }

    function openLoginModal(role = "candidate") {

      lastFocusedElement = document.activeElement;

      setMenuOpen(false);

      currentMode = "login";

      setRole(role);

      loginModal.hidden = false;

      document.body.style.overflow = "hidden";

      if (currentRole === "candidate") {
        fullNameInput.focus();
      } else {
        emailInput.focus();
      }
    }

    function closeLoginModal() {

      loginModal.hidden = true;

      document.body.style.overflow = "";

      loginForm.reset();

      clearFeedback();

      if (
        lastFocusedElement &&
        typeof lastFocusedElement.focus === "function"
      ) {
        lastFocusedElement.focus();
      }
    }

    // Open Login / Registration Modal

    openLoginButtons.forEach((button) => {

      button.addEventListener("click", () => {

        openLoginModal(
          button.dataset.openLogin || "candidate"
        );

      });

    });

    // Candidate / Recruiter Role Selection

    roleTabs.forEach((tab) => {

      tab.addEventListener("click", () => {

        setRole(tab.dataset.role);

      });

    });

    // Login / Register Toggle

    toggleRegisterBtn.addEventListener("click", () => {

      currentMode = currentMode === "register"
        ? "login"
        : "register";

      updateFormMode();

    });

    // Close Modal

    modalCloseBtn.addEventListener("click", closeLoginModal);

    loginModal.addEventListener("click", (event) => {

      if (event.target === loginModal) {
        closeLoginModal();
      }

    });

    document.addEventListener("keydown", (event) => {

      if (event.key === "Escape") {

        if (!loginModal.hidden) {
          closeLoginModal();
        } else if (
          primaryNav &&
          primaryNav.classList.contains("open")
        ) {
          setMenuOpen(false);
        }

      }

    });

	
	/* ---------- Registration and Login API Connection ---------- */

	loginForm.addEventListener("submit", async (event) => {
	    event.preventDefault();
	    clearFeedback();

	    const email = emailInput.value.trim();
	    const password = passwordInput.value;

	    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
	        showFeedback("Please enter a valid email address.", "error");
	        emailInput.focus();
	        return;
	    }

	    if (password.length < 6) {
	        showFeedback("Password must be at least 6 characters long.", "error");
	        passwordInput.focus();
	        return;
	    }

	    let apiUrl;
	    let requestData;

	    if (currentMode === "login") {

	        apiUrl = currentRole === "candidate"
	            ? "https://proof-over-pedigree.onrender.com/api/auth/candidate/login"
	            : "https://proof-over-pedigree.onrender.com/api/auth/recruiter/login";

	        requestData = {
	            email: email,
	            password: password
	        };

	    } else {

	        if (currentRole === "candidate") {

	            const fullName = fullNameInput.value.trim();
	            const skills = skillsInput.value.trim();

	            if (!fullName) {
	                showFeedback("Please enter your full name.", "error");
	                fullNameInput.focus();
	                return;
	            }

	            if (!skills) {
	                showFeedback("Please enter your skills.", "error");
	                skillsInput.focus();
	                return;
	            }

	            apiUrl = "https://proof-over-pedigree.onrender.com/api/candidate/register";

	            requestData = {
	                fullName: fullName,
	                email: email,
	                password: password,
	                skills: skills
	            };

	        } else {

	            const fullName = fullNameInput.value.trim();

	            if (!fullName) {
	                showFeedback("Please enter your full name.", "error");
	                fullNameInput.focus();
	                return;
	            }

	            apiUrl = "https://proof-over-pedigree.onrender.com/api/recruiter/register";

	            requestData = {
	                fullName: fullName,
	                email: email,
	                password: password
	            };
	        }
	    }

	    loginSubmitBtn.disabled = true;
	    loginSubmitBtn.textContent =
	        currentMode === "login" ? "Logging in..." : "Registering...";

	    try {

	        const response = await fetch(apiUrl, {
	            method: "POST",
	            headers: {
	                "Content-Type": "application/json"
	            },
	            body: JSON.stringify(requestData)
	        });

	        const responseText = await response.text();

	        let responseData = {};

	        try {
	            responseData = responseText ? JSON.parse(responseText) : {};
	        } catch {
	            responseData = {};
	        }

	        if (!response.ok) {
	            throw new Error(
	                responseData.message ||
	                responseText ||
	                `Request failed (${response.status})`
	            );
	        }

	        if (currentMode === "login") {

	            sessionStorage.setItem("userId", responseData.userId);
	            sessionStorage.setItem("userEmail", responseData.email);
	            sessionStorage.setItem("userRole", responseData.role);

	            if (responseData.role === "CANDIDATE") {
	                window.location.href = "candidate-dashboard.html";
	            } else if (responseData.role === "RECRUITER") {
	                window.location.href = "recruiter-dashboard.html";
	            } else {
	                showFeedback("Login successful, but user role is invalid.", "error");
	            }

	        } else {

	            const roleLabel = currentRole === "candidate"
	                ? "Candidate"
	                : "Recruiter";

	            loginForm.reset();
	            currentMode = "login";
	            updateFormMode();

	            showFeedback(
	                `${roleLabel} registration successful! You can now login.`,
	                "success"
	            );
	        }

	    } catch (error) {

	        console.error("Authentication Error:", error);

	        showFeedback(
	            error.message || "Unable to connect to the server.",
	            "error"
	        );

	    } finally {

	        loginSubmitBtn.disabled = false;

	        loginSubmitBtn.textContent =
	            currentMode === "register"
	                ? roleCopy[currentRole].buttonText
	                : `Login as ${currentRole === "candidate" ? "Candidate" : "Recruiter"}`;
	    }
	});
	
    // Initial Modal State

    updateFormMode();

  }

  /* ---------- 7. Candidate Skill Assessment ---------- */

  const assessmentForm = document.getElementById("assessment-form");

  if (assessmentForm) {

    const languageSelect = document.getElementById("language-select");
    const selectedLanguagePill = document.getElementById("selected-language-pill");
    const selectedLanguageValue = document.getElementById("selected-language-value");
    const codeInput = document.getElementById("solution-code");
    const charCounter = document.getElementById("char-counter");
    const assessmentFeedback = document.getElementById("assessment-feedback");
    const clearCodeBtn = document.getElementById("clear-code-btn");
    const submissionCard = document.getElementById("submission-card");
    const confirmationCard = document.getElementById("confirmation-card");
    const submittedLanguage = document.getElementById("submitted-language");
    const submittedLength = document.getElementById("submitted-length");
    const editDraftBtn = document.getElementById("edit-draft-btn");

    const MIN_CODE_LENGTH = 25;

    const ALLOWED_LANGUAGES = [
      "Java",
      "Python",
      "C",
      "C++",
      "JavaScript"
    ];

    const DEFAULT_PLACEHOLDER =
      "Select a programming language above, then write or paste your solution here...";

    const languagePlaceholders = {

      Java: `public static int findLargest(int[] nums) {
  int max = nums[0];

  for (int i = 1; i < nums.length; i++) {
    if (nums[i] > max) {
      max = nums[i];
    }
  }

  return max;
}`,

      Python: `def find_largest(nums):
    largest = nums[0]

    for num in nums[1:]:
        if num > largest:
            largest = num

    return largest`,

      C: `int findLargest(int nums[], int length) {
  int max = nums[0];

  for (int i = 1; i < length; i++) {
    if (nums[i] > max) {
      max = nums[i];
    }
  }

  return max;
}`,

      "C++": `int findLargest(const std::vector<int>& nums) {
  int largest = nums[0];

  for (int num : nums) {
    if (num > largest) {
      largest = num;
    }
  }

  return largest;
}`,

      JavaScript: `function findLargest(nums) {
  let largest = nums[0];

  for (let i = 1; i < nums.length; i++) {
    if (nums[i] > largest) {
      largest = nums[i];
    }
  }

  return largest;
}`

    };

    function formatCharCount(count) {

      return `${count} ${count === 1 ? "character" : "characters"}`;

    }

    function updateCharCounter() {

      charCounter.textContent = formatCharCount(
        codeInput.value.length
      );

    }

    function setAssessmentFeedback(message, type = "") {

      assessmentFeedback.textContent = message;

      assessmentFeedback.className = type
        ? `form-feedback ${type}`
        : "form-feedback";

    }

    function updateSelectedLanguage() {

      const selected = languageSelect.value;

      if (ALLOWED_LANGUAGES.includes(selected)) {

        selectedLanguageValue.textContent = selected;

        selectedLanguagePill.classList.add("is-selected");

        codeInput.placeholder = languagePlaceholders[selected];

      } else {

        selectedLanguageValue.textContent = "None";

        selectedLanguagePill.classList.remove("is-selected");

        codeInput.placeholder = DEFAULT_PLACEHOLDER;

      }

      if (assessmentFeedback.textContent) {
        setAssessmentFeedback("");
      }

    }

    updateSelectedLanguage();

    languageSelect.addEventListener(
      "change",
      updateSelectedLanguage
    );

    updateCharCounter();

    codeInput.addEventListener("input", () => {

      updateCharCounter();

      if (assessmentFeedback.textContent) {
        setAssessmentFeedback("");
      }

    });

    clearCodeBtn.addEventListener("click", () => {

      codeInput.value = "";

      updateCharCounter();

      setAssessmentFeedback("");

      codeInput.focus();

    });

    assessmentForm.addEventListener("submit", (event) => {

      event.preventDefault();

      setAssessmentFeedback("");

      const selectedLanguage = languageSelect.value;

      const code = codeInput.value.trim();

      if (!ALLOWED_LANGUAGES.includes(selectedLanguage)) {

        setAssessmentFeedback(
          "Please select a programming language before submitting.",
          "error"
        );

        languageSelect.focus();

        return;
      }

      if (!code) {

        setAssessmentFeedback(
          "Please write or paste your solution before submitting.",
          "error"
        );

        codeInput.focus();

        return;
      }

      if (code.length < MIN_CODE_LENGTH) {

        setAssessmentFeedback(
          `Please enter at least ${MIN_CODE_LENGTH} characters of code.`,
          "error"
        );

        codeInput.focus();

        return;
      }

      submittedLanguage.textContent = selectedLanguage;

      submittedLength.textContent = formatCharCount(code.length);

      submissionCard.hidden = true;

      confirmationCard.hidden = false;

      confirmationCard.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });

    });

    editDraftBtn.addEventListener("click", () => {

      confirmationCard.hidden = true;

      submissionCard.hidden = false;

      codeInput.focus();

    });

  }

});