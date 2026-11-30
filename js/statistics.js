window.MarstStatistics = {
    sum: function(values) {
        return values.reduce((a, b) => a + Number(b || 0), 0);
    },

    average: function(values) {
        if (!values.length) return 0;
        return this.sum(values) / values.length;
    },

    percentage: function(part, total) {
        if (!total) return 0;
        return (part / total) * 100;
    },

    min: function(values) {
        return values.length ? Math.min(...values) : 0;
    },

    max: function(values) {
        return values.length ? Math.max(...values) : 0;
    },

    countWords: function(text) {
        return String(text || "")
            .split(/\s+/)
            .filter(Boolean).length;
    },

    classifyOpinion: function(text) {
        const positive = [
            "좋다", "좋아요", "만족", "편리", "훌륭",
            "추천", "빠르다", "유용", "최고", "감사",
            "좋았", "개선됐", "성공"
        ];

        const negative = [
            "싫다", "불편", "불만", "느리다", "문제",
            "오류", "별로", "최악", "어렵다", "실패",
            "부족", "나쁘다", "고장"
        ];

        const normalized = text.toLowerCase();

        let positiveCount = 0;
        let negativeCount = 0;

        positive.forEach(word => {
            if (normalized.includes(word)) positiveCount++;
        });

        negative.forEach(word => {
            if (normalized.includes(word)) negativeCount++;
        });

        if (positiveCount > negativeCount) return "긍정";
        if (negativeCount > positiveCount) return "부정";
        return "중립";
    },

    analyzeOpinions: function(text) {
        const opinions = String(text || "")
            .split("\n")
            .map(item => item.trim())
            .filter(Boolean);

        const result = {
            total: opinions.length,
            positive: 0,
            neutral: 0,
            negative: 0,
            items: []
        };

        opinions.forEach(opinion => {
            const category = this.classifyOpinion(opinion);

            if (category === "긍정") result.positive++;
            else if (category === "부정") result.negative++;
            else result.neutral++;

            result.items.push({
                text: opinion,
                category
            });
        });

        return result;
    },

    analyzeRevenue: function(text) {
        const values = String(text || "")
            .split(/[\s,]+/)
            .map(Number)
            .filter(value => Number.isFinite(value) && value >= 0);

        return {
            count: values.length,
            total: this.sum(values),
            average: this.average(values),
            min: this.min(values),
            max: this.max(values),
            values
        };
    },

    analyzeUsage: function(text) {
        const values = String(text || "")
            .split(/[\s,]+/)
            .map(Number)
            .filter(value => Number.isFinite(value) && value >= 0);

        return {
            count: values.length,
            average: this.average(values),
            min: this.min(values),
            max: this.max(values),
            values
        };
    }
};
