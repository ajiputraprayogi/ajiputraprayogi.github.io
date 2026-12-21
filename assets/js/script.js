document.addEventListener("DOMContentLoaded", function () {
    // Dynamic footer year
    var yearEl = document.getElementById("currentYear");
    if (yearEl) {
        yearEl.textContent = new Date().getFullYear();
    }

    // Portfolio category filter
    var filterButtons = document.querySelectorAll(".filter-button");
    var filterItems = document.querySelectorAll(".filter");

    filterButtons.forEach(function (button) {
        button.addEventListener("click", function () {
            var value = this.getAttribute("data-filter");

            filterButtons.forEach(function (btn) {
                btn.classList.remove("active");
            });
            this.classList.add("active");

            filterItems.forEach(function (item) {
                if (value === "all" || item.classList.contains(value)) {
                    item.classList.remove("d-none");
                } else {
                    item.classList.add("d-none");
                }
            });
        });
    });

    // Portfolio detail modal (populate before Bootstrap Data API opens it)
    var modalEl = document.getElementById("portfolioModal");
    if (modalEl) {
        modalEl.addEventListener("show.bs.modal", function (event) {
            var btn = event.relatedTarget;
            if (!btn) {
                return;
            }

            document.getElementById("portfolioModalTitle").textContent = btn.getAttribute("data-title") || "";
            document.getElementById("portfolioModalCategory").textContent = btn.getAttribute("data-category") || "";
            document.getElementById("portfolioModalRole").textContent = btn.getAttribute("data-role") || "";
            document.getElementById("portfolioModalStack").textContent = btn.getAttribute("data-stack") || "";
            document.getElementById("portfolioModalDesc").textContent = btn.getAttribute("data-desc") || "";

            var url = btn.getAttribute("data-url") || "";
            var accessText = btn.getAttribute("data-access") || (url ? "Publik (Live Website)" : "Sistem Internal (Tidak Publik)");
            document.getElementById("portfolioModalAccess").textContent = accessText;

            var urlBtn = document.getElementById("portfolioModalUrl");
            if (urlBtn) {
                if (url) {
                    urlBtn.href = url;
                    urlBtn.classList.remove("d-none");
                } else {
                    urlBtn.href = "#";
                    urlBtn.classList.add("d-none");
                }
            }

            var img = document.getElementById("portfolioModalImage");
            var imgSrc = btn.getAttribute("data-image") || "";
            if (imgSrc) {
                img.src = imgSrc;
                img.alt = "Preview " + (btn.getAttribute("data-title") || "Project");
                img.classList.remove("d-none");
            } else {
                img.removeAttribute("src");
                img.classList.add("d-none");
            }
        });
    }

    // Close mobile navbar on link click & update active nav state
    var navLinks = document.querySelectorAll(".nav-link-item");
    var navbarNav = document.getElementById("navbarNav");

    navLinks.forEach(function (link) {
        link.addEventListener("click", function () {
            navLinks.forEach(function (item) {
                item.classList.remove("active");
            });
            this.classList.add("active");

            if (navbarNav && navbarNav.classList.contains("show") && typeof bootstrap !== "undefined") {
                var collapseInstance = bootstrap.Collapse.getInstance(navbarNav) || new bootstrap.Collapse(navbarNav, { toggle: false });
                collapseInstance.hide();
            }
        });
    });

    // Scroll spy for sidebar active state
    var sections = document.querySelectorAll("main section[id]");
    window.addEventListener("scroll", function () {
        var scrollPos = window.scrollY + 120;
        sections.forEach(function (section) {
            var top = section.offsetTop;
            var height = section.offsetHeight;
            var id = section.getAttribute("id");
            if (scrollPos >= top && scrollPos < top + height) {
                navLinks.forEach(function (link) {
                    link.classList.remove("active");
                    if (link.getAttribute("href") === "#" + id) {
                        link.classList.add("active");
                    }
                });
            }
        });
    });
});
