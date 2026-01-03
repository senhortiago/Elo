import React from 'react';
import { BookOpen, Calendar, Eclipse, TrendingUp, Map } from 'lucide-react';
import './Layout.css';

export default function Layout({ children, currentView, onNavigate, headerTitle }) {
    return (
        <div className="layout-container">
            <header className="layout-header">
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
                    <Eclipse size={26} className="text-primary" />
                    <h1>Elo</h1>
                </div>
            </header>
            <main className="layout-content">
                {children}
            </main>

            <nav className="bottom-nav">
                <button
                    className={currentView === 'home' ? 'active' : ''}
                    onClick={() => onNavigate('home')}
                >
                    <BookOpen size={24} />
                    <span>Leitura</span>
                </button>

                <button
                    className={currentView === 'calendar' ? 'active' : ''}
                    onClick={() => onNavigate('calendar')}
                >
                    <Calendar size={24} />
                    <span>Calendário</span>
                </button>

                <button
                    className={currentView === 'plans' ? 'active' : ''}
                    onClick={() => onNavigate('plans')}
                >
                    <Map size={24} />
                    <span>Planos</span>
                </button>

                <button
                    className={currentView === 'stats' ? 'active' : ''}
                    onClick={() => onNavigate('stats')}
                >
                    <TrendingUp size={24} />
                    <span>Progresso</span>
                </button>
            </nav>
        </div>
    );
}
