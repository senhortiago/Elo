import { useState, useEffect, useMemo } from 'react';
import allPlansData from '../data/biblePlans.json';
import { bibleBooks } from '../data/bibleMetadata.js';

const PROGRESS_KEY = 'bible_reading_progress_v1';
const PLAN_KEY = 'bible_reading_selected_plan_id';
const CONFIG_KEY = 'bible_reading_plan_config';

/**
 * Adapt a 365-day plan to a custom duration.
 */
function adaptPlanToDuration(originalData, totalDays) {
    // Flatten all chapters into a sequence
    const allChapters = [];
    originalData.forEach(dayInfo => {
        dayInfo.reading.forEach(item => {
            item.chapters.forEach(chapter => {
                allChapters.push({ book: item.book, chapter });
            });
        });
    });

    const totalChapters = allChapters.length;
    const adaptedData = [];

    // Distribute chapters across the new number of days
    let chapterIndex = 0;
    for (let day = 1; day <= totalDays; day++) {
        // Calculate how many chapters should be on this day
        const targetCount = Math.ceil((day / totalDays) * totalChapters);
        const dailyChapters = [];

        while (chapterIndex < targetCount && chapterIndex < totalChapters) {
            dailyChapters.push(allChapters[chapterIndex]);
            chapterIndex++;
        }

        if (dailyChapters.length > 0) {
            // Group chapters by book for display
            const readingByBook = {};
            dailyChapters.forEach(item => {
                if (!readingByBook[item.book]) readingByBook[item.book] = [];
                readingByBook[item.book].push(item.chapter);
            });

            adaptedData.push({
                day,
                reading: Object.entries(readingByBook).map(([book, chapters]) => ({
                    book,
                    chapters
                }))
            });
        }
    }

    return adaptedData;
}

export function useReadingProgress() {
    // Reading Progress State: "BookName:Chapter"
    const [readChapters, setReadChapters] = useState(() => {
        try {
            const saved = localStorage.getItem(PROGRESS_KEY);
            return saved ? JSON.parse(saved) : [];
        } catch (e) {
            console.error("Failed to load progress", e);
            return [];
        }
    });

    // Plan Selection State
    const [selectedPlanId, setSelectedPlanId] = useState(() => {
        try {
            return localStorage.getItem(PLAN_KEY) || 'standard';
        } catch (e) {
            return 'standard';
        }
    });

    // Plan Configuration (Start Date and Duration)
    const [planConfig, setPlanConfig] = useState(() => {
        try {
            const saved = localStorage.getItem(CONFIG_KEY);
            if (saved) return JSON.parse(saved);
        } catch (e) { }

        // Default: Starts Jan 1st of current year, 365 days
        const defaultDate = new Date(new Date().getFullYear(), 0, 1);
        return {
            startDate: defaultDate.toISOString(),
            durationDays: 365
        };
    });

    // Persist
    useEffect(() => {
        localStorage.setItem(PROGRESS_KEY, JSON.stringify(readChapters));
    }, [readChapters]);

    useEffect(() => {
        localStorage.setItem(PLAN_KEY, selectedPlanId);
    }, [selectedPlanId]);

    useEffect(() => {
        localStorage.setItem(CONFIG_KEY, JSON.stringify(planConfig));
    }, [planConfig]);

    const readSet = useMemo(() => new Set(readChapters), [readChapters]);

    const toggleChapter = (book, chapter) => {
        const id = `${book}:${chapter}`;
        setReadChapters(prev => {
            if (prev.includes(id)) {
                return prev.filter(c => c !== id);
            } else {
                return [...prev, id];
            }
        });
    };

    const isChapterRead = (book, chapter) => readSet.has(`${book}:${chapter}`);

    const clearProgress = () => {
        setReadChapters([]);
    };

    // Stats calculation
    const totalChaptersInBible = 1189;
    const totalRead = readChapters.length;
    const percentage = Math.round((totalRead / totalChaptersInBible) * 100);

    // Calculate completion metrics based on custom plan
    const chaptersPerDay = totalChaptersInBible / planConfig.durationDays;
    const remainingChapters = totalChaptersInBible - totalRead;
    const daysLeftNeeded = remainingChapters / chaptersPerDay;

    const estimatedDate = new Date();
    estimatedDate.setDate(estimatedDate.getDate() + daysLeftNeeded);

    // Detailed Stats Aggregation
    const detailedStats = useMemo(() => {
        const bookStats = {};
        const groupStats = {};
        const testamentStats = {
            "Antigo Testamento": { read: 0, total: 0 },
            "Novo Testamento": { read: 0, total: 0 }
        };

        bibleBooks.forEach(book => {
            // Book Level
            let bookReadCount = 0;
            for (let c = 1; c <= book.chapters; c++) {
                if (readSet.has(`${book.name}:${c}`)) bookReadCount++;
            }

            bookStats[book.name] = {
                name: book.name,
                total: book.chapters,
                read: bookReadCount,
                percentage: Math.round((bookReadCount / book.chapters) * 100)
            };

            // Group Level
            if (!groupStats[book.group]) {
                groupStats[book.group] = { name: book.group, read: 0, total: 0 };
            }
            groupStats[book.group].total += book.chapters;
            groupStats[book.group].read += bookReadCount;

            // Testament Level
            if (testamentStats[book.testament]) {
                testamentStats[book.testament].total += book.chapters;
                testamentStats[book.testament].read += bookReadCount;
            }
        });

        // Finalize percentages
        Object.values(groupStats).forEach(g => {
            g.percentage = Math.round((g.read / g.total) * 100);
        });
        Object.values(testamentStats).forEach(t => {
            t.percentage = t.total > 0 ? Math.round((t.read / t.total) * 100) : 0;
        });

        return { bookStats, groupStats, testamentStats };
    }, [readSet]);

    const rawPlan = allPlansData[selectedPlanId];
    const currentPlan = useMemo(() => {
        if (!rawPlan) return null;
        if (planConfig.durationDays === 365) return rawPlan;

        return {
            ...rawPlan,
            data: adaptPlanToDuration(rawPlan.data, planConfig.durationDays)
        };
    }, [rawPlan, planConfig.durationDays]);

    const updatePlanConfig = (config) => {
        setPlanConfig(prev => ({ ...prev, ...config }));
    };

    return {
        allPlans: allPlansData,
        currentPlanId: selectedPlanId,
        currentPlan,
        planConfig,
        setPlan: setSelectedPlanId,
        updatePlanConfig,
        readChapters: readSet,
        toggleChapter,
        isChapterRead,
        clearProgress,
        stats: {
            totalRead,
            percentage,
            estimatedDate,
            detailed: detailedStats
        }
    };
}
