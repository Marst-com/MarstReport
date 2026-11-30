window.MarstStorage = {
    KEY: "marst_report_data_v1",

    getAll: function() {
        try {
            const data = localStorage.getItem(this.KEY);
            return data ? JSON.parse(data) : {
                reports: [],
                settings: {
                    theme: "light"
                }
            };
        } catch (error) {
            console.error("저장 데이터 읽기 실패:", error);
            return {
                reports: [],
                settings: {
                    theme: "light"
                }
            };
        }
    },

    saveAll: function(data) {
        try {
            localStorage.setItem(this.KEY, JSON.stringify(data));
            return true;
        } catch (error) {
            console.error("저장 실패:", error);
            alert("저장 공간이 부족하거나 브라우저에서 저장을 허용하지 않습니다.");
            return false;
        }
    },

    getReports: function() {
        return this.getAll().reports;
    },

    saveReport: function(report) {
        const data = this.getAll();

        if (!report.id) {
            report.id = crypto.randomUUID
                ? crypto.randomUUID()
                : String(Date.now());
        }

        report.updatedAt = new Date().toISOString();

        const index = data.reports.findIndex(item => item.id === report.id);

        if (index >= 0) {
            data.reports[index] = report;
        } else {
            data.reports.unshift(report);
        }

        return this.saveAll(data);
    },

    deleteReport: function(id) {
        const data = this.getAll();
        data.reports = data.reports.filter(item => item.id !== id);
        return this.saveAll(data);
    },

    getSettings: function() {
        return this.getAll().settings;
    },

    updateSettings: function(settings) {
        const data = this.getAll();
        data.settings = {
            ...data.settings,
            ...settings
        };
        return this.saveAll(data);
    },

    exportJSON: function() {
        const data = this.getAll();
        const blob = new Blob(
            [JSON.stringify(data, null, 2)],
            { type: "application/json" }
        );

        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");

        a.href = url;
        a.download = `MarstReport_Backup_${Date.now()}.json`;
        a.click();

        URL.revokeObjectURL(url);
    },

    importJSON: function(file) {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();

            reader.onload = () => {
                try {
                    const data = JSON.parse(reader.result);

                    if (!data || !Array.isArray(data.reports)) {
                        throw new Error("올바른 백업 파일이 아닙니다.");
                    }

                    if (!data.settings || typeof data.settings !== "object") {
                        data.settings = { theme: "light" };
                    }

                    resolve(this.saveAll(data));
                } catch (error) {
                    reject(error);
                }
            };

            reader.onerror = () => reject(reader.error);
            reader.readAsText(file);
        });
    }
};
