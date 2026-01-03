import React, { useState } from 'react';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import './PlanSetupModal.css';

export default function PlanSetupModal({ plan, onConfirm, onCancel }) {
    const [startDate, setStartDate] = useState(new Date().toISOString().split('T')[0]);
    const [duration, setDuration] = useState('1');
    const [unit, setUnit] = useState('year');

    const handleConfirm = () => {
        let durationDays = parseInt(duration);
        if (unit === 'month') {
            durationDays = Math.round(durationDays * 30.44); // Average month length
        } else if (unit === 'year') {
            durationDays = durationDays * 365;
        }

        if (isNaN(durationDays) || durationDays <= 0) {
            durationDays = 365;
        }

        onConfirm({
            startDate: new Date(startDate).toISOString(),
            durationDays
        });
    };

    const formattedPreview = () => {
        try {
            return format(new Date(startDate + 'T00:00:00'), 'dd/MM/yyyy', { locale: ptBR });
        } catch (e) {
            return '';
        }
    };

    return (
        <div className="modal-overlay">
            <div className="modal-content animate-fade-in">
                <h3>Configurar Plano</h3>
                <p>Personalize como você quer ler o plano <strong>{plan.title}</strong></p>

                <div className="form-group">
                    <label>Quando você quer começar?</label>
                    <input
                        type="date"
                        value={startDate}
                        onChange={(e) => setStartDate(e.target.value)}
                    />
                    <small style={{ color: 'var(--primary)', fontWeight: 'bold', marginTop: '6px', display: 'block' }}>
                        Início selecionado: {formattedPreview()}
                    </small>
                </div>

                <div className="form-group">
                    <label>Em quanto tempo quer terminar?</label>
                    <div className="duration-row">
                        <input
                            type="number"
                            min="1"
                            value={duration}
                            onChange={(e) => setDuration(e.target.value)}
                            placeholder="Ex: 1"
                        />
                        <select value={unit} onChange={(e) => setUnit(e.target.value)}>
                            <option value="day">Dia(s)</option>
                            <option value="month">Mês(es)</option>
                            <option value="year">Ano(s)</option>
                        </select>
                    </div>
                    <small style={{ color: '#666666', fontSize: '0.75rem', marginTop: '6px', display: 'block' }}>
                        Deixe vazio ou 1 ano para o padrão.
                    </small>
                </div>

                <div className="modal-actions">
                    <button className="btn-cancel" onClick={onCancel}>Cancelar</button>
                    <button className="btn-confirm" onClick={handleConfirm}>Confirmar</button>
                </div>
            </div>
        </div>
    );
}
