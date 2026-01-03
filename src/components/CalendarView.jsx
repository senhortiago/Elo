import React, { useState } from 'react';
import {
    format,
    addMonths,
    subMonths,
    startOfMonth,
    endOfMonth,
    eachDayOfInterval,
    getDay,
    getDayOfYear,
    isToday
} from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import './CalendarView.css';

export default function CalendarView({ plan, progress, onSelectDay }) {
    const [currentMonth, setCurrentMonth] = useState(new Date());

    const startDate = startOfMonth(currentMonth);
    const endDate = endOfMonth(currentMonth);
    const daysInterval = eachDayOfInterval({ start: startDate, end: endDate });

    // Brazil/ISO standard: Week starts on Monday
    // (getDay returns 0 for Sunday, 1 for Monday, etc.)
    // We want Monday (1) to be 0, ..., Sunday (0) to be 6.
    const startDayOfWeek = (getDay(startDate) + 6) % 7;
    const empties = Array(startDayOfWeek).fill(null);

    const monthBooks = new Set();
    daysInterval.forEach(date => {
        const dayNum = getDayOfYear(date);
        const dayPlan = plan.find(p => p.day === dayNum);
        if (dayPlan) {
            dayPlan.reading.forEach(r => monthBooks.add(r.book));
        }
    });

    const checkDayStatus = (date) => {
        const dayNum = getDayOfYear(date);
        if (dayNum > 365) return 'none'; // Plan limit
        const dayPlan = plan.find(p => p.day === dayNum);
        if (!dayPlan) return 'none';

        // Check complete status
        const allRead = dayPlan.reading.every(item =>
            item.chapters.every(ch => progress.isChapterRead(item.book, ch))
        );
        return allRead ? 'completed' : 'pending';
    };

    return (
        <div className="calendar-container animate-fade-in">
            <div className="month-header">
                <button onClick={() => setCurrentMonth(prev => subMonths(prev, 1))}>
                    <ChevronLeft size={24} />
                </button>
                <h2>{format(currentMonth, 'MMMM yyyy', { locale: ptBR })}</h2>
                <button onClick={() => setCurrentMonth(prev => addMonths(prev, 1))}>
                    <ChevronRight size={24} />
                </button>
            </div>

            <div className="calendar-grid">
                {['S', 'T', 'Q', 'Q', 'S', 'S', 'D'].map((d, i) => (
                    <div key={i} className="calendar-day-label">{d}</div>
                ))}

                {empties.map((_, i) => <div key={`empty-${i}`} className="calendar-day empty" />)}

                {daysInterval.map(date => {
                    const status = checkDayStatus(date);
                    const dayNum = getDayOfYear(date);
                    return (
                        <div
                            key={date.toString()}
                            className={`calendar-day ${isToday(date) ? 'today' : ''} ${status}`}
                            onClick={() => onSelectDay(dayNum)}
                        >
                            <span>{format(date, 'd')}</span>
                            <div className="status-dot"></div>
                        </div>
                    );
                })}
            </div>

            <div className="month-summary">
                <h3>Livros neste Mês</h3>
                <div>
                    {monthBooks.size > 0 ? Array.from(monthBooks).map(book => (
                        <span key={book} className="book-tag">{book}</span>
                    )) : <span className="text-secondary text-sm">Nenhuma leitura programada.</span>}
                </div>
            </div>
        </div>
    );
}
