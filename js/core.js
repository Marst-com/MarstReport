window.MarstReport = {
    version: "0.1.0",
    currentPage: "dashboard",
    currentTemplate: null,
    currentReport: null,

    $: function(selector) {
        return document.querySelector(selector);
    },

    $$: function(selector) {
        return [...document.querySelectorAll(selector)];
    },

    escapeHTML: function(value) {
        return String(value ?? "").replace(/[&<>"']/g, char => ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        })[char]);
    },

    formatNumber: function(value) {
        return Number(value || 0).toLocaleString("ko-KR");
    },

    today: function() {
        return new Date().toISOString().slice(0, 10);
    },

    navigate: function(page) {
        this.currentPage = page;
        this.render();
    },

    render: function() {
        if (window.MarstApp) {
            window.MarstApp.render();
        }
    }
};
