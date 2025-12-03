/**
 * Utility Functions for Solar System Simulation
 */

/**
 * Debounce function to limit the rate of function calls
 * @param {Function} func - Function to debounce
 * @param {number} wait - Wait time in milliseconds
 * @param {boolean} immediate - Trigger on leading edge
 * @returns {Function} Debounced function
 */
function debounce(func, wait, immediate = false) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      timeout = null;
      if (!immediate) func(...args);
    };
    const callNow = immediate && !timeout;
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
    if (callNow) func(...args);
  };
}

/**
 * Throttle function to limit the rate of function calls
 * @param {Function} func - Function to throttle
 * @param {number} limit - Time limit in milliseconds
 * @returns {Function} Throttled function
 */
function throttle(func, limit) {
  let inThrottle;
  return function (...args) {
    if (!inThrottle) {
      func.apply(this, args);
      inThrottle = true;
      setTimeout(() => (inThrottle = false), limit);
    }
  };
}

/**
 * Clamp a number between min and max
 * @param {number} value - Value to clamp
 * @param {number} min - Minimum value
 * @param {number} max - Maximum value
 * @returns {number} Clamped value
 */
function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

/**
 * Linear interpolation between two values
 * @param {number} start - Start value
 * @param {number} end - End value
 * @param {number} t - Interpolation factor (0 to 1)
 * @returns {number} Interpolated value
 */
function lerp(start, end, t) {
  return start + (end - start) * t;
}

/**
 * Easing function for smooth animations
 * @param {number} t - Time factor (0 to 1)
 * @returns {number} Eased value
 */
function easeInOutCubic(t) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

/**
 * Format number with commas
 * @param {number} num - Number to format
 * @returns {string} Formatted number
 */
function formatNumber(num) {
  return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

/**
 * Get random number between min and max
 * @param {number} min - Minimum value
 * @param {number} max - Maximum value
 * @returns {number} Random number
 */
function randomBetween(min, max) {
  return Math.random() * (max - min) + min;
}

/**
 * Check if device is mobile
 * @returns {boolean} True if mobile device
 */
function isMobile() {
  return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
    navigator.userAgent,
  );
}

/**
 * Check if device is touch capable
 * @returns {boolean} True if touch device
 */
function isTouchDevice() {
  return "ontouchstart" in window || navigator.maxTouchPoints > 0;
}

/**
 * Get random color from array
 * @param {Array<string>} colors - Array of color strings
 * @returns {string} Random color
 */
function getRandomColor(colors) {
  return colors[Math.floor(Math.random() * colors.length)];
}

/**
 * Smooth scroll to element
 * @param {HTMLElement} element - Target element
 * @param {number} duration - Duration in milliseconds
 */
function smoothScrollTo(element, duration = 1000) {
  const targetPosition = element.offsetTop;
  const startPosition = window.pageYOffset;
  const distance = targetPosition - startPosition;
  let startTime = null;

  function animation(currentTime) {
    if (startTime === null) startTime = currentTime;
    const timeElapsed = currentTime - startTime;
    const run = easeInOutCubic(timeElapsed / duration);
    window.scrollTo(0, startPosition + distance * run);
    if (timeElapsed < duration) requestAnimationFrame(animation);
  }

  requestAnimationFrame(animation);
}

/**
 * Animate CSS properties
 * @param {HTMLElement} element - Element to animate
 * @param {Object} properties - CSS properties to animate
 * @param {number} duration - Duration in milliseconds
 * @param {string} easing - Easing function
 * @returns {Promise} Animation promise
 */
function animate(element, properties, duration = 300, easing = "ease-in-out") {
  return new Promise((resolve) => {
    const startTime = performance.now();
    const startValues = {};
    const endValues = properties;

    // Get start values
    for (const prop in properties) {
      startValues[prop] = parseFloat(getComputedStyle(element)[prop]) || 0;
    }

    function update(currentTime) {
      const elapsed = currentTime - startTime;
      const progress = clamp(elapsed / duration, 0, 1);

      // Apply easing
      let easedProgress;
      switch (easing) {
        case "ease-in":
          easedProgress = progress * progress;
          break;
        case "ease-out":
          easedProgress = 1 - Math.pow(1 - progress, 2);
          break;
        case "ease-in-out":
          easedProgress =
            progress < 0.5
              ? 2 * progress * progress
              : 1 - Math.pow(-2 * progress + 2, 2) / 2;
          break;
        default:
          easedProgress = progress;
      }

      // Interpolate values
      for (const prop in properties) {
        const start = startValues[prop];
        const end = parseFloat(properties[prop]) || 0;
        const value = lerp(start, end, easedProgress);

        if (prop.includes("opacity")) {
          element.style[prop] = value;
        } else if (prop.includes("scale")) {
          element.style.transform = `translateX(-50%) scale(${value})`;
        } else {
          element.style[prop] = value + "px";
        }
      }

      if (progress < 1) {
        requestAnimationFrame(update);
      } else {
        resolve();
      }
    }

    requestAnimationFrame(update);
  });
}

/**
 * Create element with attributes
 * @param {string} tag - HTML tag
 * @param {Object} attributes - Attributes to set
 * @param {string|HTMLElement} content - Content to add
 * @returns {HTMLElement} Created element
 */
function createElement(tag, attributes = {}, content = "") {
  const element = document.createElement(tag);

  for (const [key, value] of Object.entries(attributes)) {
    if (key === "className") {
      element.className = value;
    } else if (key === "dataset") {
      for (const [dataKey, dataValue] of Object.entries(value)) {
        element.dataset[dataKey] = dataValue;
      }
    } else {
      element.setAttribute(key, value);
    }
  }

  if (content instanceof HTMLElement) {
    element.appendChild(content);
  } else if (typeof content === "string") {
    element.innerHTML = content;
  }

  return element;
}

/**
 * Check if element is in viewport
 * @param {HTMLElement} element - Element to check
 * @param {number} threshold - Visibility threshold (0 to 1)
 * @returns {boolean} True if in viewport
 */
function isInViewport(element, threshold = 0) {
  const rect = element.getBoundingClientRect();
  const windowHeight =
    window.innerHeight || document.documentElement.clientHeight;
  const windowWidth = window.innerWidth || document.documentElement.clientWidth;

  const verticalInView =
    rect.bottom >= windowHeight * threshold &&
    rect.top <= windowHeight * (1 - threshold);
  const horizontalInView =
    rect.right >= windowWidth * threshold &&
    rect.left <= windowWidth * (1 - threshold);

  return verticalInView && horizontalInView;
}

/**
 * Get device pixel ratio
 * @returns {number} Pixel ratio
 */
function getPixelRatio() {
  return window.devicePixelRatio || 1;
}

/**
 * Check if user prefers reduced motion
 * @returns {boolean} True if prefers reduced motion
 */
function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/**
 * Check if user prefers dark mode
 * @returns {boolean} True if prefers dark mode
 */
function prefersDarkMode() {
  return window.matchMedia("(prefers-color-scheme: dark)").matches;
}

/**
 * Storage utilities
 */
const Storage = {
  /**
   * Set item in localStorage
   * @param {string} key - Storage key
   * @param {any} value - Value to store
   */
  set(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
      console.warn("Failed to save to localStorage:", e);
    }
  },

  /**
   * Get item from localStorage
   * @param {string} key - Storage key
   * @param {any} defaultValue - Default value if not found
   * @returns {any} Stored value
   */
  get(key, defaultValue = null) {
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : defaultValue;
    } catch (e) {
      console.warn("Failed to read from localStorage:", e);
      return defaultValue;
    }
  },

  /**
   * Remove item from localStorage
   * @param {string} key - Storage key
   */
  remove(key) {
    try {
      localStorage.removeItem(key);
    } catch (e) {
      console.warn("Failed to remove from localStorage:", e);
    }
  },

  /**
   * Clear all localStorage
   */
  clear() {
    try {
      localStorage.clear();
    } catch (e) {
      console.warn("Failed to clear localStorage:", e);
    }
  },
};

/**
 * Keyboard event helpers
 */
const Keyboard = {
  /**
   * Listen for key press
   * @param {string} key - Key to listen for
   * @param {Function} callback - Callback function
   */
  on(key, callback) {
    document.addEventListener("keydown", (e) => {
      if (e.key === key || e.code === key) {
        callback(e);
      }
    });
  },

  /**
   * Listen for escape key
   * @param {Function} callback - Callback function
   */
  onEscape(callback) {
    this.on("Escape", callback);
    this.on("Esc", callback);
  },

  /**
   * Listen for enter key
   * @param {Function} callback - Callback function
   */
  onEnter(callback) {
    this.on("Enter", callback);
    this.on(" ", callback);
  },
};

/**
 * Event emitter for custom events
 */
class EventEmitter {
  constructor() {
    this.events = {};
  }

  /**
   * Subscribe to event
   * @param {string} event - Event name
   * @param {Function} callback - Callback function
   */
  on(event, callback) {
    if (!this.events[event]) {
      this.events[event] = [];
    }
    this.events[event].push(callback);
  }

  /**
   * Unsubscribe from event
   * @param {string} event - Event name
   * @param {Function} callback - Callback function
   */
  off(event, callback) {
    if (this.events[event]) {
      this.events[event] = this.events[event].filter((cb) => cb !== callback);
    }
  }

  /**
   * Emit event
   * @param {string} event - Event name
   * @param {any} data - Event data
   */
  emit(event, data) {
    if (this.events[event]) {
      this.events[event].forEach((callback) => callback(data));
    }
  }
}

// Export utilities
if (typeof module !== "undefined" && module.exports) {
  module.exports = {
    debounce,
    throttle,
    clamp,
    lerp,
    easeInOutCubic,
    formatNumber,
    randomBetween,
    isMobile,
    isTouchDevice,
    getRandomColor,
    smoothScrollTo,
    animate,
    createElement,
    isInViewport,
    getPixelRatio,
    prefersReducedMotion,
    prefersDarkMode,
    Storage,
    Keyboard,
    EventEmitter,
  };
}

// Make utilities available globally in browser
if (typeof window !== "undefined") {
  window.Storage = Storage;
  window.Keyboard = Keyboard;
  window.EventEmitter = EventEmitter;
  window.debounce = debounce;
  window.throttle = throttle;
  window.createElement = createElement;
}
