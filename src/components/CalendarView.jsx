import React, { useState } from "react";
import {
  format,
  addMonths,
  subMonths,
  startOfMonth,
  endOfMonth,
  eachDayOfInterval,
  getDay,
  differenceInDays,
  isToday,
} from "date-fns";
import { ptBR } from "date-fns/locale";
import { ChevronLeft, ChevronRight } from "lucide-react";
import "./CalendarView.css";

export default function CalendarView({
  plan,
  progress,
  onSelectDay,
  planConfig,
}) {
  const [currentMonth, setCurrentMonth] = useState(new Date());

  const startDate = startOfMonth(currentMonth);
  const endDate = endOfMonth(currentMonth);
  const daysInterval = eachDayOfInterval({ start: startDate, end: endDate });

  // Brazil/ISO standard: Week starts on Monday
  // (getDay returns 0 for Sunday, 1 for Monday, etc.)
  // We want Monday (1) to be 0, ..., Sunday (0) to be 6.
  const startDayOfWeek = (getDay(startDate) + 6) % 7;
  const empties = Array(startDayOfWeek).fill(null);

  // Determine plan start and duration (safe defaults)
  // Normalize stored startDate to local midnight to avoid timezone off-by-one
  const rawPlanStart = planConfig
    ? new Date(planConfig.startDate)
    : new Date(new Date().getFullYear(), 0, 1);
  // Use UTC getters so an ISO UTC midnight doesn't shift to the previous local day
  const planStart = new Date(
    rawPlanStart.getUTCFullYear(),
    rawPlanStart.getUTCMonth(),
    rawPlanStart.getUTCDate()
  );
  const planDuration = planConfig?.durationDays || 365;

  const monthBooks = new Set();
  daysInterval.forEach((date) => {
    const dayNum = differenceInDays(date, planStart) + 1;
    const dayPlan = plan.find((p) => p.day === dayNum);
    if (dayPlan) {
      dayPlan.reading.forEach((r) => monthBooks.add(r.book));
    }
  });

  const checkDayStatus = (date) => {
    const dayNum = differenceInDays(date, planStart) + 1;
    if (dayNum < 1 || dayNum > planDuration) return "none"; // Outside plan range
    const dayPlan = plan.find((p) => p.day === dayNum);
    if (!dayPlan) return "none";

    // Check complete status
    const allRead = dayPlan.reading.every((item) =>
      item.chapters.every((ch) => progress.isChapterRead(item.book, ch))
    );
    return allRead ? "completed" : "pending";
  };

  return (
    <div className="calendar-container animate-fade-in">
      <div className="month-header">
        <button onClick={() => setCurrentMonth((prev) => subMonths(prev, 1))}>
          <ChevronLeft size={24} />
        </button>
        <h2>{format(currentMonth, "MMMM yyyy", { locale: ptBR })}</h2>
        <button onClick={() => setCurrentMonth((prev) => addMonths(prev, 1))}>
          <ChevronRight size={24} />
        </button>
      </div>

      <div className="calendar-grid">
        {["S", "T", "Q", "Q", "S", "S", "D"].map((d, i) => (
          <div key={i} className="calendar-day-label">
            {d}
          </div>
        ))}

        {empties.map((_, i) => (
          <div key={`empty-${i}`} className="calendar-day empty" />
        ))}

        {daysInterval.map((date) => {
          const status = checkDayStatus(date);
          const dayNum = differenceInDays(date, planStart) + 1;
          return (
            <div
              key={date.toString()}
              className={`calendar-day ${
                isToday(date) ? "today" : ""
              } ${status}`}
              onClick={() => {
                if (status !== "none") onSelectDay(dayNum);
              }}
              role={status !== "none" ? "button" : "presentation"}
            >
              <span>{format(date, "d")}</span>
              <div className="status-dot"></div>
            </div>
          );
        })}
      </div>

      <div className="month-summary">
        <h3>Livros neste Mês</h3>
        <div>
          {monthBooks.size > 0 ? (
            Array.from(monthBooks).map((book) => (
              <span key={book} className="book-tag">
                {book}
              </span>
            ))
          ) : (
            <span className="text-secondary text-sm">
              Nenhuma leitura programada.
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
