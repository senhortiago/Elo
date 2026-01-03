import React, { useState } from 'react';
import { Check, ChevronDown, ChevronUp, Info } from 'lucide-react';
import './PlanView.css';
import PlanSetupModal from './PlanSetupModal';

export default function PlanView({ allPlans, currentPlanId, onSelectPlan }) {
    const [expandedId, setExpandedId] = useState(null);
    const [selectingPlan, setSelectingPlan] = useState(null);

    const toggleExpand = (id) => {
        setExpandedId(prev => prev === id ? null : id);
    };

    const handlePlanChoose = (plan) => {
        setSelectingPlan(plan);
    };

    const handleConfirmSetup = (config) => {
        onSelectPlan(selectingPlan.id, config);
        setSelectingPlan(null);
    };

    return (
        <div className="plans-container animate-fade-in">
            <div style={{ marginBottom: '1.5rem' }}>
                <h2 className="text-xl font-bold">Planos de Leitura</h2>
                <p className="text-secondary text-sm">Escolha como você quer ler a Bíblia este ano.</p>
            </div>

            {Object.values(allPlans).map(plan => {
                const isActive = currentPlanId === plan.id;
                const isExpanded = expandedId === plan.id;

                return (
                    <div key={plan.id} className={`plan-card ${isActive ? 'active' : ''}`}>
                        {isActive && <span className="badge-active">Atual</span>}

                        <div className="plan-header">
                            <h3>{plan.title}</h3>
                        </div>

                        <p className="plan-description">
                            {plan.description}
                        </p>

                        {isExpanded && (
                            <div className="plan-details-content animate-fade-in">
                                <p><strong>Duração original:</strong> 365 dias</p>
                                <p><strong>Estilo:</strong> {plan.id === 'intercalated' ? 'Misto' : 'Sequencial'}</p>
                                <p style={{ marginTop: '8px', fontSize: '0.85rem' }}>
                                    Este plano ajustará sua leitura diária automaticamente.
                                </p>
                            </div>
                        )}

                        <div className="plan-actions">
                            <button className="btn-details" onClick={() => toggleExpand(plan.id)}>
                                {isExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                                {isExpanded ? 'Menos detalhes' : 'Saiba mais'}
                            </button>

                            {isActive ? (
                                <button className="btn-select selected">
                                    <Check size={18} style={{ marginRight: '4px', verticalAlign: 'middle' }} />
                                    Selecionado
                                </button>
                            ) : (
                                <button className="btn-select choose" onClick={() => handlePlanChoose(plan)}>
                                    Selecionar
                                </button>
                            )}
                        </div>
                    </div>
                );
            })}

            {selectingPlan && (
                <PlanSetupModal
                    plan={selectingPlan}
                    onConfirm={handleConfirmSetup}
                    onCancel={() => setSelectingPlan(null)}
                />
            )}
        </div>
    );
}

