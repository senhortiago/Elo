import React from 'react';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import './StatsView.css';

export default function StatsView({ stats, onClearProgress }) {
    const { detailed, percentage, totalRead, estimatedDate } = stats;

    const handleClearProgress = () => {
        const confirmed = window.confirm("Você tem certeza que deseja limpar todo o seu progresso de leitura? Esta ação é irreversível!");
        if (confirmed) {
            onClearProgress();
        }
    };

    return (
        <div className="stats-container animate-fade-in">

            {/* Hero Stats */}
            <div className="main-stats-card">
                <h2 className="main-card-title">Estatísticas</h2>
                <div className="main-stat-circle">
                    <span className="overall-percent">{percentage}%</span>
                    <span className="text-sm opacity-80">Concluído</span>
                </div>
                <p className="text-sm opacity-90">
                    Previsão de Término: {format(estimatedDate, "d 'de' MMMM, yyyy", { locale: ptBR })}
                </p>
            </div>

            {/* Testaments */}
            <h3 className="section-title">Por Testamento</h3>
            <div className="testament-grid">
                {['Antigo Testamento', 'Novo Testamento'].map(tName => {
                    const data = detailed.testamentStats[tName];
                    return (
                        <div key={tName} className="stat-card">
                            <div className="card-label">{tName}</div>
                            <div className="progress-bar-container">
                                <div
                                    className="progress-bar"
                                    style={{ width: `${data.percentage}%` }}
                                ></div>
                            </div>
                            <div className="stat-detail">
                                {data.read} / {data.total} caps ({data.percentage}%)
                            </div>
                        </div>
                    )
                })}
            </div>

            {/* Groups */}
            <h3 className="section-title">Por Categoria</h3>
            <div className="group-list">
                {Object.values(detailed.groupStats).map(group => (
                    <div key={group.name} className="group-item">
                        <div className="group-info">
                            <div className="flex justify-between mb-1">
                                <span className="group-name">{group.name}</span>
                                <span className="stat-detail">{group.read}/{group.total}</span>
                            </div>
                            <div className="progress-bar-container">
                                <div
                                    className="progress-bar"
                                    style={{ width: `${group.percentage}%` }}
                                ></div>
                            </div>
                        </div>
                        <div className="text-sm font-bold text-secondary">
                            {group.percentage}%
                        </div>
                    </div>
                ))}
            </div>

            {/* Settings / Actions */}
            <div className="stats-footer">
                <h3 className="section-title">Configurações</h3>
                <div className="settings-card">
                    <div className="settings-info">
                        <div className="settings-title">Limpar Leituras</div>
                        <p className="settings-desc">Remove todo o seu progresso de capítulos lidos. Esta ação é irreversível.</p>
                    </div>
                    <button className="btn-danger" onClick={handleClearProgress}>
                        Limpar Agora
                    </button>
                </div>
            </div>
        </div>
    );
}
