import React, { useState, useEffect } from 'react';
import { format, getDayOfYear, addDays, startOfYear } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import './DailyView.css';

export default function DailyView({ plan, progress, selectedDay, onDayChange, headerTitle, planConfig }) {
    const today = new Date();

    // Calculate the date corresponding to the selected day number based on custom startDate
    const planStartDate = planConfig?.startDate ? new Date(planConfig.startDate) : startOfYear(today);
    const displayDate = addDays(planStartDate, selectedDay - 1);

    const dayPlan = plan.find(p => p.day === selectedDay);
    const { isChapterRead, toggleChapter, stats } = progress;

    return (
        <div className="daily-container">
            {/* Progress Summary */}
            <div className="progress-summary">
                <h3 className="leitura-type">{headerTitle}</h3>
                <div className="stats-row">
                    <div className="stat-item">
                        <span className="stat-label">Lido</span>
                        <span className="stat-value">{stats.percentage}%</span>
                    </div>
                    <div className="stat-item">
                        <span className="stat-label">Capítulos</span>
                        <span className="stat-value">{stats.totalRead}</span>
                    </div>
                    <div className="stat-item">
                        <span className="stat-label">Conclusão Est.</span>
                        <span className="stat-value">{format(stats.estimatedDate, 'dd MMM yyyy', { locale: ptBR })}</span>
                    </div>
                </div>
            </div>

            {/* Day Navigation */}
            <div className="day-selector">
                <button onClick={() => onDayChange(Math.max(1, selectedDay - 1))}>
                    <ChevronLeft size={20} />
                </button>
                <div className="text-center">
                    <div className="font-bold text-lg">Dia {selectedDay}</div>
                    <div className="text-sm text-secondary text-capitalize">
                        {format(displayDate, "EEEE, dd/MM/yyyy", { locale: ptBR })}
                    </div>
                </div>
                <button onClick={() => onDayChange(Math.min(365, selectedDay + 1))}>
                    <ChevronRight size={20} />
                </button>
            </div>

            {/* Reading Content */}
            <div className="reading-list">
                {dayPlan ? (
                    dayPlan.reading.map((item, idx) => (
                        <div key={`${selectedDay}-${idx}`} className="reading-card animate-fade-in" style={{ animationDelay: `${idx * 0.1}s` }}>
                            <h3>{item.book}</h3>
                            <div className="chapter-list">
                                {item.chapters.map(ch => {
                                    const read = isChapterRead(item.book, ch);
                                    return (
                                        <label key={ch} className={`chapter-item ${read ? 'completed' : ''}`}>
                                            <input
                                                type="checkbox"
                                                checked={read}
                                                onChange={() => toggleChapter(item.book, ch)}
                                            />
                                            <span>Capítulo {ch}</span>
                                        </label>
                                    )
                                })}
                            </div>
                        </div>
                    ))
                ) : (
                    <div className="text-center text-secondary py-10">
                        Sem leitura para este dia.
                    </div>
                )}
            </div>
        </div>
    );
}
