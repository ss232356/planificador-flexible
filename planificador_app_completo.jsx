import React, { useState, useEffect } from 'react';
import { Calendar, CheckCircle2, AlertCircle, TrendingUp, Clock, Zap, Bell, ChevronRight } from 'lucide-react';

const PlanificadorApp = () => {
  const [view, setView] = useState('calendar');
  const [showDailyPopup, setShowDailyPopup] = useState(false);
  const [tasks, setTasks] = useState([
    {
      id: 1,
      name: 'Correr',
      duration: 1,
      frequency: 3,
      priority: 'Media',
      type: 'Flexible',
      color: '#FF6B6B',
      days: []
    },
    {
      id: 2,
      name: 'Lectura',
      duration: 3,
      frequency: 3,
      priority: 'Media',
      type: 'Flexible',
      color: '#4ECDC4',
      days: ['L', 'M', 'M', 'J']
    },
    {
      id: 3,
      name: 'Derecho Penal',
      duration: 4,
      frequency: 1,
      priority: 'Alta',
      type: 'Fijo',
      color: '#95E1D3',
      days: ['Sábado']
    },
    {
      id: 4,
      name: 'Preparar Causa',
      duration: 2,
      frequency: 5,
      priority: 'Muy Alta',
      type: 'Fijo',
      color: '#F7B731',
      days: ['L-V']
    }
  ]);

  const [calendar, setCalendar] = useState({});
  const [history, setHistory] = useState([]);
  const [todayTasks, setTodayTasks] = useState([]);
  const [selectedTasks, setSelectedTasks] = useState({});
  const [suggestions, setSuggestions] = useState([]);

  // Inicializar
  useEffect(() => {
    initializeCalendar();
    checkDailyPopup();
    loadHistory();
  }, []);

  const initializeCalendar = () => {
    const dias = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo'];
    const newCalendar = {};

    dias.forEach(dia => {
      newCalendar[dia] = {
        date: getDateForDay(dia),
        tasks: []
      };
    });

    // Agregar tareas fijas
    const tareasFixas = {
      'Lunes': [
        { name: 'LITIGACIÓN', time: '14:00', duration: 2, color: '#FFB3BA', priority: 5, type: 'Fijo' },
        { name: 'PREPARAR CAUSA', time: '18:00', duration: 2, color: '#FFDFBA', priority: 5, type: 'Fijo' },
        { name: 'GIMNASIO', time: '20:00', duration: 1, color: '#BAFFC9', priority: 2, type: 'Fijo' }
      ],
      'Martes': [
        { name: 'AYUDANTÍA', time: '14:00', duration: 2, color: '#BAE1FF', priority: 4, type: 'Fijo' },
        { name: 'PREPARAR CAUSA', time: '18:00', duration: 2, color: '#FFDFBA', priority: 5, type: 'Fijo' }
      ],
      'Miércoles': [
        { name: 'LITIGACIÓN', time: '14:00', duration: 2, color: '#FFB3BA', priority: 5, type: 'Fijo' },
        { name: 'PREPARAR CAUSA', time: '18:00', duration: 2, color: '#FFDFBA', priority: 5, type: 'Fijo' },
        { name: 'GIMNASIO', time: '20:00', duration: 1, color: '#BAFFC9', priority: 2, type: 'Fijo' }
      ],
      'Jueves': [
        { name: 'AYUDANTÍA', time: '14:00', duration: 2, color: '#BAE1FF', priority: 4, type: 'Fijo' },
        { name: 'PREPARAR CAUSA', time: '18:00', duration: 2, color: '#FFDFBA', priority: 5, type: 'Fijo' }
      ],
      'Viernes': [
        { name: 'PREPARAR CAUSA', time: '18:00', duration: 2, color: '#FFDFBA', priority: 5, type: 'Fijo' },
        { name: 'GIMNASIO', time: '20:00', duration: 1, color: '#BAFFC9', priority: 2, type: 'Fijo' }
      ],
      'Sábado': [
        { name: 'DERECHO PENAL', time: '08:00', duration: 4, color: '#D4A5FF', priority: 5, type: 'Fijo' }
      ]
    };

    Object.keys(tareasFixas).forEach(dia => {
      newCalendar[dia].tasks = tareasFixas[dia];
    });

    setCalendar(newCalendar);

    // Definir tareas de hoy
    const hoyDia = dias[new Date().getDay() === 0 ? 6 : new Date().getDay() - 1];
    if (newCalendar[hoyDia]) {
      setTodayTasks(newCalendar[hoyDia].tasks);
    }
  };

  const getDateForDay = (dia) => {
    const dates = {
      'Lunes': '2026-08-17',
      'Martes': '2026-08-18',
      'Miércoles': '2026-08-19',
      'Jueves': '2026-08-20',
      'Viernes': '2026-08-21',
      'Sábado': '2026-08-22',
      'Domingo': '2026-08-23'
    };
    return dates[dia];
  };

  const checkDailyPopup = () => {
    const lastPopup = localStorage.getItem('lastPopupDate');
    const today = new Date().toDateString();

    if (lastPopup !== today) {
      setShowDailyPopup(true);
      localStorage.setItem('lastPopupDate', today);
      requestNotificationPermission();
    }
  };

  const requestNotificationPermission = () => {
    if ('Notification' in window && Notification.permission === 'default') {
      Notification.requestPermission();
    }
  };

  const loadHistory = () => {
    const saved = localStorage.getItem('taskHistory');
    if (saved) {
      setHistory(JSON.parse(saved));
    }
  };

  const saveHistory = (newHistory) => {
    localStorage.setItem('taskHistory', JSON.stringify(newHistory));
    setHistory(newHistory);
  };

  const handleDailyFormSubmit = (tareasQueNoPuedo) => {
    if (tareasQueNoPuedo.length === 0) {
      setShowDailyPopup(false);
      return;
    }

    // Buscar días menos cargados y reorganizar
    const newSuggestions = tareasQueNoPuedo.map(taskName => {
      const diaDestino = buscarDiaMenosCargado();
      return {
        taskName,
        diaOriginal: getTodayName(),
        diaDestino,
        approved: false
      };
    });

    setSuggestions(newSuggestions);
  };

  const buscarDiaMenosCargado = () => {
    const carga = {
      'Lunes': 6,
      'Martes': 4,
      'Miércoles': 6,
      'Jueves': 4,
      'Viernes': 3,
      'Sábado': 4,
      'Domingo': 0
    };

    let diaMin = null;
    let cargaMin = 999;

    for (const dia in carga) {
      if (carga[dia] < cargaMin) {
        diaMin = dia;
        cargaMin = carga[dia];
      }
    }

    return diaMin;
  };

  const getTodayName = () => {
    const dias = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];
    return dias[new Date().getDay()];
  };

  const approveSuggestion = (index) => {
    const newSuggestions = [...suggestions];
    newSuggestions[index].approved = true;

    if (newSuggestions.every(s => s.approved)) {
      // Guardar cambios y cerrar
      setSuggestions([]);
      setShowDailyPopup(false);
      notifyReorganization();
    } else {
      setSuggestions(newSuggestions);
    }
  };

  const notifyReorganization = () => {
    if ('Notification' in window && Notification.permission === 'granted') {
      new Notification('✅ Tu calendario fue reorganizado');
    }
  };

  const marcarTareaHecha = (taskName) => {
    const newEntry = {
      date: new Date().toISOString(),
      task: taskName,
      completed: true
    };

    const newHistory = [...history, newEntry];
    saveHistory(newHistory);

    if ('Notification' in window && Notification.permission === 'granted') {
      new Notification('✅ ' + taskName + ' completada!');
    }
  };

  const getStatistics = () => {
    const stats = {
      'Correr': { total: 3, completed: 0 },
      'Lectura': { total: 3, completed: 0 },
      'Derecho Penal': { total: 1, completed: 0 },
      'Preparar Causa': { total: 5, completed: 0 }
    };

    history.forEach(entry => {
      const taskType = Object.keys(stats).find(key => entry.task.includes(key));
      if (taskType && entry.completed) {
        stats[taskType].completed++;
      }
    });

    return stats;
  };

  const stats = getStatistics();

  return (
    <div style={{ fontFamily: 'system-ui, -apple-system, sans-serif', background: '#f8f9fa', minHeight: '100vh', paddingBottom: '80px' }}>
      
      {/* Header */}
      <div style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', color: 'white', padding: '2rem 1rem', textAlign: 'center', boxShadow: '0 4px 12px rgba(0,0,0,0.15)' }}>
        <h1 style={{ margin: '0 0 0.5rem', fontSize: '28px', fontWeight: '700' }}>📅 Tu Planificador</h1>
        <p style={{ margin: '0', opacity: '0.9', fontSize: '14px' }}>Semana 17-23 de agosto 2026</p>
      </div>

      {/* Navigation Tabs */}
      <div style={{ display: 'flex', gap: '0', background: 'white', borderBottom: '3px solid #667eea', padding: '0', margin: '0' }}>
        <button onClick={() => setView('calendar')} style={{ flex: 1, padding: '14px 12px', border: 'none', background: view === 'calendar' ? '#667eea' : '#f0f0f0', color: view === 'calendar' ? 'white' : '#333', cursor: 'pointer', fontWeight: '600', fontSize: '13px', transition: 'all 0.3s' }}>
          📋 Calendario
        </button>
        <button onClick={() => setView('today')} style={{ flex: 1, padding: '14px 12px', border: 'none', background: view === 'today' ? '#667eea' : '#f0f0f0', color: view === 'today' ? 'white' : '#333', cursor: 'pointer', fontWeight: '600', fontSize: '13px', transition: 'all 0.3s' }}>
          ⏰ Hoy
        </button>
        <button onClick={() => setView('stats')} style={{ flex: 1, padding: '14px 12px', border: 'none', background: view === 'stats' ? '#667eea' : '#f0f0f0', color: view === 'stats' ? 'white' : '#333', cursor: 'pointer', fontWeight: '600', fontSize: '13px', transition: 'all 0.3s' }}>
          📈 Progreso
        </button>
      </div>

      {/* Contenido */}
      <div style={{ padding: '1rem' }}>

        {/* Vista Calendario */}
        {view === 'calendar' && (
          <div style={{ display: 'grid', gap: '12px' }}>
            {Object.entries(calendar).map(([dia, data]) => (
              <div key={dia} style={{ background: 'white', borderRadius: '12px', padding: '1.5rem', boxShadow: '0 2px 8px rgba(0,0,0,0.08)', overflow: 'hidden' }}>
                <h2 style={{ margin: '0 0 1rem', fontSize: '16px', fontWeight: '700', color: '#333' }}>{dia}</h2>
                <div style={{ display: 'grid', gap: '8px' }}>
                  {data.tasks.map((task, idx) => (
                    <div
                      key={idx}
                      style={{
                        background: task.color,
                        padding: '12px',
                        borderRadius: '8px',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        fontSize: '13px',
                        fontWeight: '500'
                      }}
                    >
                      <div>
                        <div style={{ fontWeight: '600', marginBottom: '4px' }}>{task.time} - {task.name}</div>
                        <div style={{ fontSize: '12px', opacity: '0.8' }}>({task.duration}h)</div>
                      </div>
                      {task.type !== 'Fijo' && (
                        <button
                          onClick={() => marcarTareaHecha(task.name)}
                          style={{
                            background: 'white',
                            border: 'none',
                            width: '32px',
                            height: '32px',
                            borderRadius: '50%',
                            cursor: 'pointer',
                            fontSize: '18px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center'
                          }}
                        >
                          ✓
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Vista Hoy */}
        {view === 'today' && (
          <div style={{ background: 'white', borderRadius: '12px', padding: '1.5rem', boxShadow: '0 2px 8px rgba(0,0,0,0.08)' }}>
            <h2 style={{ margin: '0 0 1rem', fontSize: '18px', fontWeight: '700' }}>Hoy - {getTodayName()}</h2>
            <div style={{ display: 'grid', gap: '12px' }}>
              {todayTasks.length > 0 ? (
                todayTasks.map((task, idx) => (
                  <div key={idx} style={{ background: '#f9f9f9', border: `2px solid ${task.color}`, borderRadius: '8px', padding: '12px' }}>
                    <div style={{ fontWeight: '600', marginBottom: '4px' }}>⏰ {task.time}</div>
                    <div style={{ fontSize: '14px', marginBottom: '8px' }}>{task.name}</div>
                    <button
                      onClick={() => marcarTareaHecha(task.name)}
                      style={{
                        padding: '6px 12px',
                        background: task.color,
                        color: 'white',
                        border: 'none',
                        borderRadius: '6px',
                        fontSize: '12px',
                        fontWeight: '600',
                        cursor: 'pointer'
                      }}
                    >
                      ✓ Marcar como hecha
                    </button>
                  </div>
                ))
              ) : (
                <p style={{ color: '#999', textAlign: 'center' }}>No hay tareas registradas para hoy</p>
              )}
            </div>
          </div>
        )}

        {/* Vista Estadísticas */}
        {view === 'stats' && (
          <div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '12px', marginBottom: '1.5rem' }}>
              {Object.entries(stats).map(([task, data]) => (
                <div key={task} style={{ background: 'white', borderRadius: '12px', padding: '1.5rem', textAlign: 'center', boxShadow: '0 2px 8px rgba(0,0,0,0.08)' }}>
                  <div style={{ fontSize: '12px', color: '#999', marginBottom: '8px', fontWeight: '600' }}>{task}</div>
                  <div style={{ fontSize: '32px', fontWeight: '700', color: '#667eea', marginBottom: '4px' }}>{data.completed}/{data.total}</div>
                  <div style={{ fontSize: '11px', color: '#999' }}>{Math.round((data.completed / data.total) * 100)}%</div>
                </div>
              ))}
            </div>

            <div style={{ background: 'white', borderRadius: '12px', padding: '1.5rem', boxShadow: '0 2px 8px rgba(0,0,0,0.08)' }}>
              <h3 style={{ margin: '0 0 1rem', fontSize: '16px', fontWeight: '700' }}>Meta general</h3>
              <div style={{ background: '#f0f0f0', height: '8px', borderRadius: '4px', overflow: 'hidden', marginBottom: '1rem' }}>
                <div style={{ background: 'linear-gradient(90deg, #667eea, #764ba2)', height: '100%', width: Math.round((Object.values(stats).reduce((a, b) => a + b.completed, 0) / Object.values(stats).reduce((a, b) => a + b.total, 0)) * 100) + '%' }}></div>
              </div>
              <p style={{ margin: '0', fontSize: '13px', color: '#666' }}>
                Completaste {Object.values(stats).reduce((a, b) => a + b.completed, 0)}/{Object.values(stats).reduce((a, b) => a + b.total, 0)} tareas esta semana
              </p>
            </div>
          </div>
        )}

      </div>

      {/* Daily Popup */}
      {showDailyPopup && (
        <DailyPopup
          tasks={todayTasks}
          onSubmit={handleDailyFormSubmit}
          onClose={() => setShowDailyPopup(false)}
        />
      )}

      {/* Sugerencias de reorganización */}
      {suggestions.length > 0 && (
        <SuggestionsPopup
          suggestions={suggestions}
          onApprove={approveSuggestion}
        />
      )}
    </div>
  );
};

// Componente Daily Popup
const DailyPopup = ({ tasks, onSubmit, onClose }) => {
  const [selected, setSelected] = useState({});

  return (
    <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'flex-end', zIndex: 1000 }}>
      <div style={{ background: 'white', borderRadius: '24px 24px 0 0', padding: '2rem', width: '100%', maxHeight: '80vh', overflowY: 'auto' }}>
        <h2 style={{ margin: '0 0 1rem', fontSize: '20px', fontWeight: '700' }}>☀️ ¿Qué podés hacer hoy?</h2>
        <p style={{ color: '#666', fontSize: '14px', marginBottom: '1.5rem' }}>Indica qué tareas NO podés hacer y reorganizaremos automáticamente tu calendario.</p>

        <div style={{ display: 'grid', gap: '12px', marginBottom: '1.5rem' }}>
          {tasks.map((task, idx) => (
            <label key={idx} style={{ display: 'flex', alignItems: 'center', padding: '12px', background: '#f9f9f9', borderRadius: '8px', cursor: 'pointer', border: '1px solid #eee' }}>
              <input
                type="checkbox"
                checked={selected[task.name] || false}
                onChange={(e) => setSelected({ ...selected, [task.name]: e.target.checked })}
                style={{ marginRight: '12px', width: '18px', height: '18px', cursor: 'pointer' }}
              />
              <span style={{ fontSize: '14px', fontWeight: '500' }}>{task.name} ({task.time})</span>
            </label>
          ))}
        </div>

        <button
          onClick={() => {
            onSubmit(Object.keys(selected).filter(k => selected[k]));
            onClose();
          }}
          style={{
            width: '100%',
            padding: '14px',
            background: '#667eea',
            color: 'white',
            border: 'none',
            borderRadius: '8px',
            fontSize: '16px',
            fontWeight: 'bold',
            cursor: 'pointer'
          }}
        >
          ✓ Actualizar mi calendario
        </button>

        <button
          onClick={onClose}
          style={{
            width: '100%',
            padding: '12px',
            background: '#f0f0f0',
            color: '#333',
            border: 'none',
            borderRadius: '8px',
            fontSize: '14px',
            marginTop: '12px',
            cursor: 'pointer'
          }}
        >
          Cerrar
        </button>
      </div>
    </div>
  );
};

// Componente Suggestions Popup
const SuggestionsPopup = ({ suggestions, onApprove }) => {
  return (
    <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'flex-end', zIndex: 999 }}>
      <div style={{ background: 'white', borderRadius: '24px 24px 0 0', padding: '2rem', width: '100%', maxHeight: '80vh', overflowY: 'auto' }}>
        <h2 style={{ margin: '0 0 1rem', fontSize: '20px', fontWeight: '700' }}>🔄 Reorganizar tareas</h2>
        <p style={{ color: '#666', fontSize: '14px', marginBottom: '1.5rem' }}>Sugerimos mover estas tareas a días menos cargados.</p>

        <div style={{ display: 'grid', gap: '12px', marginBottom: '1.5rem' }}>
          {suggestions.map((sug, idx) => (
            <div key={idx} style={{ background: '#f9f9f9', border: '2px solid #4ECDC4', borderRadius: '8px', padding: '1rem' }}>
              <div style={{ marginBottom: '12px' }}>
                <div style={{ fontWeight: '600', marginBottom: '4px' }}>{sug.taskName}</div>
                <div style={{ fontSize: '13px', color: '#666' }}>De {sug.diaOriginal} a {sug.diaDestino}</div>
              </div>
              <button
                onClick={() => onApprove(idx)}
                style={{
                  padding: '8px 16px',
                  background: '#4ECDC4',
                  color: 'white',
                  border: 'none',
                  borderRadius: '6px',
                  fontSize: '12px',
                  fontWeight: '600',
                  cursor: 'pointer'
                }}
              >
                ✓ Aprobar
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PlanificadorApp;
