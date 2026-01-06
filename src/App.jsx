import { useState, useMemo } from "react";
import Layout from "./components/Layout";
import DailyView from "./components/DailyView";
import CalendarView from "./components/CalendarView";
import PlanView from "./components/PlanView";
import StatsView from "./components/StatsView";
import { useReadingProgress } from "./hooks/useReadingProgress";
import { differenceInDays } from "date-fns";

function App() {
  const {
    currentPlan,
    allPlans,
    currentPlanId,
    planConfig,
    setPlan,
    updatePlanConfig,
    readChapters,
    toggleChapter,
    isChapterRead,
    clearProgress,
    stats,
  } = useReadingProgress();

  const [currentView, setCurrentView] = useState("home");

  // Calculate selectedDay based on planConfig.startDate
  const today = new Date();
  // Normalize stored startDate (ISO) to local midnight to avoid timezone off-by-one
  const rawStartDate = new Date(planConfig.startDate);
  // Use UTC getters so an ISO UTC midnight doesn't shift to the previous local day
  const startDate = new Date(
    rawStartDate.getUTCFullYear(),
    rawStartDate.getUTCMonth(),
    rawStartDate.getUTCDate()
  );

  // differenceInDays returns full days elapsed. Day 1 is the startDate itself.
  const daysSinceStart = differenceInDays(today, startDate) + 1;
  const currentPlanDay =
    daysSinceStart < 1
      ? 1
      : daysSinceStart > planConfig.durationDays
      ? planConfig.durationDays
      : daysSinceStart;

  const [selectedDay, setSelectedDay] = useState(currentPlanDay);

  const handleNavigate = (view) => {
    setCurrentView(view);
  };

  const handleDaySelect = (day) => {
    setSelectedDay(day);
    setCurrentView("home");
  };

  const handlePlanSelect = (planId, config) => {
    setPlan(planId);
    if (config) {
      updatePlanConfig(config);
      // Reset selected day to 1 if we are changing plans/config
      setSelectedDay(1);
    }
    setCurrentView("home");
  };

  // Derived Title
  let headerTitle = "Elo";
  if (currentPlan) {
    headerTitle = currentPlan.title;
  }

  return (
    <Layout
      currentView={currentView}
      onNavigate={handleNavigate}
      headerTitle={headerTitle}
    >
      {currentView === "home" && currentPlan && (
        <DailyView
          plan={currentPlan.data}
          planConfig={planConfig}
          progress={{ isChapterRead, toggleChapter, stats }}
          selectedDay={selectedDay}
          onDayChange={setSelectedDay}
          headerTitle={headerTitle}
        />
      )}
      {currentView === "calendar" && currentPlan && (
        <CalendarView
          plan={currentPlan.data}
          progress={{ isChapterRead, toggleChapter, stats }}
          onSelectDay={handleDaySelect}
          planConfig={planConfig}
        />
      )}
      {currentView === "plans" && (
        <PlanView
          allPlans={allPlans}
          currentPlanId={currentPlanId}
          onSelectPlan={handlePlanSelect}
        />
      )}
      {currentView === "stats" && (
        <StatsView stats={stats} onClearProgress={clearProgress} />
      )}
    </Layout>
  );
}

export default App;
