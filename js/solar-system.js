/**
 * Solar System Interactive Simulation
 * Main controller for planet interactions and animations
 */

class SolarSystem {
  constructor() {
    console.log("🏗️ SolarSystem constructor called");
    this.selectedPlanet = null;
    this.isAnimating = false;
    this.animationSpeed = 1;
    this.showLabels = true;
    this.isMobile =
      /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
        navigator.userAgent,
      );

    // User preferences from localStorage
    this.preferences = {
      animationSpeed: Storage.get("solar-system-speed", 1),
      showLabels: Storage.get("solar-system-labels", true),
      reducedMotion: false,
    };

    this.events = new EventEmitter();
    console.log("🔧 Initializing SolarSystem...");
    this.init();
  }

  /**
   * Initialize the solar system
   */
  init() {
    console.log("🌟 init() method called");
    this.showLoadingScreen();

    // Simplified DOM ready check
    const initialize = () => {
      console.log("⚡ Starting initialization process...");
      setTimeout(() => this.setup(), 100);
    };

    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", initialize);
    } else {
      initialize();
    }
  }

  /**
   * Setup all components
   */
  setup() {
    console.log("🔧 Starting setup process...");
    try {
      console.log("📦 Caching elements...");
      this.cacheElements();
      console.log("📦 Elements cached successfully");
      
      console.log("⚙️ Applying preferences...");
      this.applyPreferences();
      console.log("⚙️ Preferences applied");
      
      console.log("🔗 Binding events...");
      this.bindEvents();
      console.log("🔗 Events bound");
      
      console.log("🌀 Initializing orbits...");
      this.initializeOrbits();
      console.log("🌀 Orbits initialized");
      
      console.log("🔍 Initializing search...");
      this.initializeSearch();
      console.log("🔍 Search initialized");
      
      console.log("💬 Initializing tooltips...");
      this.initializeTooltips();
      console.log("💬 Tooltips initialized");
      
      console.log("⌨️ Setting up keyboard navigation...");
      this.setupKeyboardNavigation();
      console.log("⌨️ Keyboard navigation setup");
      
      console.log("👁️ Hiding loading screen...");
      this.hideLoadingScreen();
      console.log("👁️ Loading screen hidden");
      
      this.events.emit("initialized");
      console.log("✅ Solar System initialized successfully");
    } catch (error) {
      console.error("❌ Failed to initialize Solar System:", error);
      console.error("Stack trace:", error.stack);
    }
  }

  /**
   * Cache DOM elements
   */
  cacheElements() {
    console.log("🔍 Caching DOM elements...");
    this.elements = {
      loadingScreen: document.getElementById("loadingScreen"),
      loadingBar: document.getElementById("loadingBar"),
      universeContainer: document.getElementById("mainContent"),
      solarSystem: document.getElementById("solarSystem"),
      planets: document.querySelectorAll("[data-planet]"),
      orbits: document.querySelectorAll(".orbit"),
      infoPanel: document.getElementById("planetInfo"),
      planetName: document.getElementById("infoPlanetName"),
      planetImage: document.getElementById("planetImage"),
      planetStats: document.getElementById("planetStats"),
      planetDescription: document.getElementById("planetDescription"),
      interestingFact: document.getElementById("interestingFact"),
      closeInfo: document.getElementById("closeInfo"),
      resetView: document.getElementById("resetView"),
      speedSlider: document.getElementById("speedSlider"),
      speedValue: document.getElementById("speedValue"),
      toggleLabels: document.getElementById("toggleLabels"),
      searchBox: document.getElementById("planetSearch"),
      searchResults: document.getElementById("searchResults"),
      backgroundLayers: document.querySelector(".background-layers"),
    };
    
    // Check critical elements
    const criticalElements = [
      { name: 'loadingScreen', element: this.elements.loadingScreen },
      { name: 'universeContainer', element: this.elements.universeContainer },
      { name: 'planets', element: this.elements.planets }
    ];
    
    criticalElements.forEach(({ name, element }) => {
      if (!element) {
        console.error(`❌ Critical element not found: ${name}`);
      } else {
        console.log(`✅ ${name} found`);
      }
    });
  }

  /**
   * Apply user preferences
   */
  applyPreferences() {
    // Set animation speed
    this.updateSpeed(this.preferences.animationSpeed);
    this.elements.speedSlider.value = this.preferences.animationSpeed;

    // Set labels visibility
    if (!this.preferences.showLabels) {
      this.toggleLabels();
    }

    // Check for reduced motion preference
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      this.preferences.reducedMotion = true;
      this.updateSpeed(0.5);
    }
  }

  /**
   * Bind event listeners
   */
  bindEvents() {
    // Planet interactions
    this.elements.planets.forEach((planet) => {
      const planetId = planet.dataset.planet;

      // Click event
      planet.addEventListener("click", (e) =>
        this.handlePlanetClick(e, planetId),
      );

      // Keyboard navigation
      planet.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          this.handlePlanetClick(e, planetId);
        }
      });

      // Focus/blur for accessibility
      planet.addEventListener("focus", () => {
        planet.classList.add("keyboard-focused");
      });

      planet.addEventListener("blur", () => {
        planet.classList.remove("keyboard-focused");
      });

      // Touch events for mobile
      if (this.isMobile) {
        planet.addEventListener("touchstart", (e) => {
          e.preventDefault();
          this.handlePlanetClick(e, planetId);
        });
      }
    });

    // Control panel events
    this.elements.closeInfo.addEventListener("click", () => this.resetView());
    this.elements.resetView.addEventListener("click", () => this.resetView());

    this.elements.speedSlider.addEventListener("input", (e) => {
      this.updateSpeed(e.target.value);
      Storage.set("solar-system-speed", parseFloat(e.target.value));
    });

    this.elements.toggleLabels.addEventListener("change", (e) => {
      this.showLabels = e.target.checked;
      this.toggleLabels();
      Storage.set("solar-system-labels", this.showLabels);
    });

    // Keyboard shortcuts
    Keyboard.onEscape(() => {
      if (this.selectedPlanet) {
        this.resetView();
      }
    });

    Keyboard.on("r", () => {
      this.resetView();
    });

    Keyboard.on("s", () => {
      this.elements.searchBox.focus();
    });

    // Window resize
    window.addEventListener(
      "resize",
      debounce(() => {
        this.handleResize();
      }, 250),
    );

    // Prevent context menu on planets (for mobile)
    this.elements.planets.forEach((planet) => {
      planet.addEventListener("contextmenu", (e) => {
        e.preventDefault();
      });
    });
  }

  /**
   * Initialize orbits with random starting positions
   */
  initializeOrbits() {
    this.elements.orbits.forEach((orbit, index) => {
      // Set random starting rotation
      const randomRotation = Math.random() * 360;
      orbit.style.transform = `rotateY(${randomRotation}deg)`;

      // Add staggered animation delays
      orbit.style.animationDelay = `${index * 0.2}s`;

      // Set CSS custom property for index
      orbit.style.setProperty("--orbit-index", index);
    });
  }

  /**
   * Initialize search functionality
   */
  initializeSearch() {
    if (!this.elements.searchBox) return;

    this.elements.searchBox.addEventListener(
      "input",
      debounce((e) => {
        this.handleSearch(e.target.value);
      }, 300),
    );

    this.elements.searchBox.addEventListener("focus", () => {
      if (this.elements.searchBox.value) {
        this.showSearchResults();
      }
    });

    // Hide search results when clicking outside
    document.addEventListener("click", (e) => {
      if (!e.target.closest(".search-box")) {
        this.hideSearchResults();
      }
    });
  }

  /**
   * Initialize tooltips for planets
   */
  initializeTooltips() {
    console.log("💬 Initializing tooltips...");
    this.elements.planets.forEach((planet) => {
      const planetId = planet.dataset.planet;
      try {
        const data = getPlanetData(planetId);
        if (data) {
          planet.setAttribute("title", data.name);
          planet.setAttribute("aria-describedby", `tooltip-${planetId}`);
        }
      } catch (error) {
        console.warn(`⚠️ Could not get data for planet ${planetId}:`, error);
      }
    });
    console.log("💬 Tooltips initialized");
  }

  /**
   * Setup keyboard navigation
   */
  setupKeyboardNavigation() {
    // Navigate between planets with arrow keys
    document.addEventListener("keydown", (e) => {
      if (!["ArrowLeft", "ArrowRight"].includes(e.key)) return;

      const currentIndex = this.selectedPlanet
        ? this.elements.planets.forEach((p, i) => {
            if (p.dataset.planet === this.selectedPlanet) return i;
          })
        : -1;

      let nextIndex;
      if (e.key === "ArrowLeft") {
        nextIndex =
          currentIndex > 0
            ? currentIndex - 1
            : this.elements.planets.length - 1;
      } else {
        nextIndex =
          currentIndex < this.elements.planets.length - 1
            ? currentIndex + 1
            : 0;
      }

      const nextPlanet = this.elements.planets[nextIndex];
      if (nextPlanet) {
        nextPlanet.focus();
      }
    });
  }

  /**
   * Handle planet click
   */
  handlePlanetClick(event, planetId) {
    if (this.isAnimating || planetId === "sun") return;

    this.isAnimating = true;

    // Prevent event bubbling
    event.stopPropagation();

    // Select planet
    this.selectPlanet(planetId);

    // Reset animation flag after animation completes
    setTimeout(() => {
      this.isAnimating = false;
    }, 1000);

    this.events.emit("planetSelected", planetId);
  }

  /**
   * Select a planet
   */
  selectPlanet(planetId) {
    this.selectedPlanet = planetId;

    // Highlight selected planet
    this.highlightPlanet(planetId);

    // Dim other planets
    this.dimOtherPlanets(planetId);

    // Move planet to center
    this.movePlanetToCenter(planetId);

    // Show info panel
    this.showInfoPanel(planetId);
  }

  /**
   * Highlight selected planet
   */
  highlightPlanet(planetId) {
    // Remove previous selection
    this.elements.planets.forEach((planet) => {
      planet.classList.remove("selected", "centering");
      planet.style.removeProperty("--current-transform");
      planet.style.removeProperty("--current-filter");
    });

    // Add selection to current planet
    const planet = document.querySelector(`[data-planet="${planetId}"]`);
    if (planet) {
      planet.classList.add("selected");

      // Store current styles
      const computedStyle = window.getComputedStyle(planet);
      planet.style.setProperty("--current-transform", computedStyle.transform);
      planet.style.setProperty("--current-filter", computedStyle.filter);
    }
  }

  /**
   * Dim other planets
   */
  dimOtherPlanets(selectedId) {
    this.elements.planets.forEach((planet) => {
      if (planet.dataset.planet !== selectedId) {
        planet.classList.add("dimmed");
      }
    });

    this.elements.orbits.forEach((orbit) => {
      orbit.classList.add("dimmed");
    });
  }

  /**
   * Move planet to center
   */
  movePlanetToCenter(planetId) {
    const planet = document.querySelector(`[data-planet="${planetId}"]`);
    const orbit = planet.closest(".orbit");

    if (!orbit) return;

    // Get current transform
    const computedStyle = window.getComputedStyle(orbit);
    const currentTransform = computedStyle.transform;

    // Calculate target position
    const rect = orbit.getBoundingClientRect();
    const centerX = window.innerWidth / 2;
    const centerY = window.innerHeight / 2;

    const planetRect = planet.getBoundingClientRect();
    const planetCenterX = planetRect.left + planetRect.width / 2;
    const planetCenterY = planetRect.top + planetRect.height / 2;

    const deltaX = centerX - planetCenterX;
    const deltaY = centerY - planetCenterY;

    // Apply transform
    orbit.style.setProperty("--current-transform", currentTransform);
    orbit.classList.add("centering");
    orbit.style.animationPlayState = "paused";

    // Add custom CSS variable for animation
    orbit.style.setProperty("--target-x", `${deltaX}px`);
    orbit.style.setProperty("--target-y", `${deltaY}px`);

    // Trigger centering animation
    requestAnimationFrame(() => {
      orbit.style.transform += ` translate(${deltaX}px, ${deltaY}px)`;
    });
  }

  /**
   * Show information panel
   */
  showInfoPanel(planetId) {
    const data = getPlanetData(planetId);
    if (!data) return;

    // Update panel content
    this.elements.planetName.textContent = data.name;
    this.elements.planetImage.textContent = data.image;
    this.elements.planetDescription.textContent = data.description;

    // Create stats HTML
    this.elements.planetStats.innerHTML = this.createStatsHTML(data);

    // Update interesting fact
    this.elements.interestingFact.innerHTML = `
            <strong>🌟 有趣事实</strong>
            ${data.interestingFact}
        `;

    // Show panel with animation
    this.elements.infoPanel.classList.add("active", "sliding");
    this.elements.infoPanel.style.display = "block";
  }

  /**
   * Create stats HTML
   */
  createStatsHTML(data) {
    return `
            <div class="stat-item">
                <span class="stat-label">类型</span>
                <span class="stat-value">${data.type}</span>
            </div>
            <div class="stat-item">
                <span class="stat-label">直径</span>
                <span class="stat-value">${data.diameter}</span>
            </div>
            <div class="stat-item">
                <span class="stat-label">距离太阳</span>
                <span class="stat-value">${data.distance}</span>
            </div>
            <div class="stat-item">
                <span class="stat-label">公转周期</span>
                <span class="stat-value">${data.period}</span>
            </div>
            <div class="stat-item">
                <span class="stat-label">表面温度</span>
                <span class="stat-value">${data.temperature}</span>
            </div>
            <div class="stat-item">
                <span class="stat-label">卫星数量</span>
                <span class="stat-value">${data.moons}</span>
            </div>
            <div class="stat-item">
                <span class="stat-label">重力</span>
                <span class="stat-value">${data.gravity}</span>
            </div>
        `;
  }

  /**
   * Reset view to default
   */
  resetView() {
    if (this.isAnimating) return;

    this.isAnimating = true;

    // Remove selections
    this.elements.planets.forEach((planet) => {
      planet.classList.remove("selected", "centering", "dimmed");
      planet.style.removeProperty("--current-transform");
      planet.style.removeProperty("--current-filter");
    });

    // Reset orbits
    this.elements.orbits.forEach((orbit) => {
      orbit.classList.remove("dimmed", "centering");
      orbit.style.removeProperty("--current-transform");
      orbit.style.removeProperty("--target-x");
      orbit.style.removeProperty("--target-y");
      orbit.style.animationPlayState = "running";

      // Remove translation but keep rotation
      const match = orbit.style.transform.match(/rotateY\([^)]+\)/);
      if (match) {
        orbit.style.transform = match[0];
      }
    });

    // Hide info panel
    this.elements.infoPanel.classList.remove("active", "sliding");
    setTimeout(() => {
      this.elements.infoPanel.style.display = "none";
    }, 500);

    // Clear selected planet
    this.selectedPlanet = null;

    // Reset animation flag
    setTimeout(() => {
      this.isAnimating = false;
    }, 500);

    this.events.emit("viewReset");
  }

  /**
   * Update animation speed
   */
  updateSpeed(speed) {
    this.animationSpeed = parseFloat(speed);
    document.documentElement.style.setProperty(
      "--animation-speed",
      this.animationSpeed,
    );
    this.elements.speedValue.textContent = `${this.animationSpeed.toFixed(1)}x`;
    this.preferences.animationSpeed = this.animationSpeed;

    this.events.emit("speedChanged", this.animationSpeed);
  }

  /**
   * Toggle planet labels
   */
  toggleLabels() {
    const body = document.body;
    if (this.showLabels) {
      body.classList.remove("labels-hidden");
    } else {
      body.classList.add("labels-hidden");
    }
    this.elements.toggleLabels.checked = this.showLabels;

    this.events.emit("labelsToggled", this.showLabels);
  }

  /**
   * Handle search
   */
  handleSearch(query) {
    if (!query.trim()) {
      this.hideSearchResults();
      return;
    }

    const results = searchPlanets(query);
    this.showSearchResults(results);
  }

  /**
   * Show search results
   */
  showSearchResults(results = []) {
    this.elements.searchResults.innerHTML = "";
    this.elements.searchResults.classList.add("active");

    if (results.length === 0) {
      this.elements.searchResults.innerHTML = `
                <div class="search-result-item">
                    <span>未找到匹配的行星</span>
                </div>
            `;
      return;
    }

    results.forEach((result) => {
      const item = createElement("div", {
        class: "search-result-item",
        role: "option",
      });

      const colorBox = createElement("div", {
        class: "search-result-color",
      });
      colorBox.style.backgroundColor = result.color;

      const text = createElement("span");
      text.textContent = result.name;

      item.appendChild(colorBox);
      item.appendChild(text);

      item.addEventListener("click", () => {
        const planet = document.querySelector(`[data-planet="${result.id}"]`);
        if (planet) {
          planet.click();
          this.hideSearchResults();
          this.elements.searchBox.blur();
        }
      });

      this.elements.searchResults.appendChild(item);
    });
  }

  /**
   * Hide search results
   */
  hideSearchResults() {
    this.elements.searchResults.classList.remove("active");
  }

  /**
   * Handle window resize
   */
  handleResize() {
    if (this.selectedPlanet) {
      // Recalculate position if a planet is selected
      this.movePlanetToCenter(this.selectedPlanet);
    }

    this.events.emit("resized");
  }

  /**
   * Show loading screen
   */
  showLoadingScreen() {
    if (this.elements.loadingScreen) {
      this.elements.loadingScreen.classList.remove("hidden");

      // Simulate loading progress
      let progress = 0;
      const interval = setInterval(() => {
        progress += Math.random() * 15;
        if (progress >= 100) {
          progress = 100;
          clearInterval(interval);
        }
        this.elements.loadingBar.style.width = `${progress}%`;
      }, 200);
    }
  }

  /**
   * Hide loading screen
   */
  hideLoadingScreen() {
    console.log("🪟 Hiding loading screen... (elements found:", !!this.elements.loadingScreen, ")");
    if (this.elements.loadingScreen) {
      console.log("💫 Starting loading screen fade out animation...");
      setTimeout(() => {
        console.log("🎬 Adding 'exiting' class...");
        this.elements.loadingScreen.classList.add("exiting");
        setTimeout(() => {
          console.log("🔒 Adding 'hidden' class...");
          this.elements.loadingScreen.classList.add("hidden");
          console.log("✅ Loading screen should now be hidden");
        }, 800);
      }, 1000);
    } else {
      console.error("❌ Loading screen element not found!");
    }
  }

  /**
   * Get current state
   */
  getState() {
    return {
      selectedPlanet: this.selectedPlanet,
      isAnimating: this.isAnimating,
      animationSpeed: this.animationSpeed,
      showLabels: this.showLabels,
      preferences: this.preferences,
    };
  }

  /**
   * Destroy the solar system instance
   */
  destroy() {
    // Remove event listeners
    this.elements.planets.forEach((planet) => {
      planet.replaceWith(planet.cloneNode(true));
    });

    // Clear references
    this.selectedPlanet = null;
    this.elements = null;

    console.log("🗑️ Solar System destroyed");
  }
}

// Initialize when DOM is ready
let solarSystem;

function initializeApp() {
  // Check if dependencies are loaded
  console.log("🔍 Checking dependencies...");
  console.log("Storage:", typeof Storage);
  console.log("getPlanetData:", typeof getPlanetData);
  console.log("EventEmitter:", typeof EventEmitter);
  
  if (
    typeof Storage === "undefined" ||
    typeof getPlanetData === "undefined" ||
    typeof EventEmitter === "undefined"
  ) {
    console.warn("⏳ Waiting for dependencies to load...");
    console.warn("Missing dependencies:", {
      Storage: typeof Storage,
      getPlanetData: typeof getPlanetData,
      EventEmitter: typeof EventEmitter
    });
    setTimeout(initializeApp, 100);
    return;
  }

  console.log("✅ All dependencies loaded, initializing Solar System...");
  
  // Add safety timeout
  const safetyTimeout = setTimeout(() => {
    console.error("❌ SAFETY TIMEOUT: Solar System failed to initialize within 10 seconds!");
  }, 10000);
  
  const startInitialization = () => {
    console.log("🚀 Creating Solar System instance...");
    try {
      solarSystem = new SolarSystem();
      clearTimeout(safetyTimeout);
      console.log("✅ Solar System instance created successfully");
    } catch (error) {
      console.error("❌ Failed to create Solar System instance:", error);
    }
  };
  
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => {
      setTimeout(startInitialization, 100);
    });
  } else {
    setTimeout(startInitialization, 100);
  }
}

// Start initialization
initializeApp();

// Export for external use
if (typeof module !== "undefined" && module.exports) {
  module.exports = { SolarSystem };
}

// Make available globally for debugging
window.SolarSystemApp = solarSystem;
