import { useState } from "react";
import { PHASES, PHASE_MAP, AGENTS, CIS_AGENTS, ALL_AGENTS } from "./data/bmadWorkflow";

// ─── AGENT SIDEBAR ────────────────────────────────────────────────

function AgentSidebar({ agents, cisAgents, activeAgentId, onSelect }) {
  const [cisOpen, setCisOpen] = useState(false);

  return (
    <div style={{
      width: 230, minWidth: 230, background: "#0d0d14",
      borderRight: "1px solid #1e1e2a", display: "flex",
      flexDirection: "column", height: "100%", overflow: "hidden"
    }}>
      <div style={{ flex: 1, overflow: "auto", padding: "12px 8px" }}>
        <div style={{
          fontSize: 10, fontWeight: 700, color: "#555", letterSpacing: 1.5,
          textTransform: "uppercase", padding: "8px 8px 6px", marginBottom: 2
        }}>
          BMM Team Agents
        </div>
        {agents.map(agent => {
          const isActive = activeAgentId === agent.id;
          return (
            <button key={agent.id} onClick={() => onSelect(agent.id)} style={{
              display: "flex", alignItems: "center", gap: 10,
              width: "100%", padding: "10px 10px", fontSize: 13,
              fontFamily: "var(--font-sans)", fontWeight: isActive ? 600 : 400,
              color: isActive ? "#fff" : "#999",
              background: isActive ? agent.color + "18" : "transparent",
              border: isActive ? "1px solid " + agent.color + "30" : "1px solid transparent",
              borderRadius: 10, cursor: "pointer", textAlign: "left",
              transition: "all 0.15s"
            }}>
              <span style={{ fontSize: 20, flexShrink: 0 }}>{agent.icon}</span>
              <div style={{ overflow: "hidden", flex: 1 }}>
                <div style={{ fontSize: 13, lineHeight: 1.3 }}>{agent.name}</div>
                <div style={{
                  fontSize: 10, color: isActive ? agent.color : "#555",
                  whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis"
                }}>{agent.title}</div>
              </div>
              <span style={{
                fontSize: 10, color: "#444", background: "#1a1a24",
                padding: "2px 6px", borderRadius: 4, flexShrink: 0
              }}>{agent.tasks.length}</span>
            </button>
          );
        })}

        <div style={{ marginTop: 16 }}>
          <button onClick={() => setCisOpen(!cisOpen)} style={{
            display: "flex", alignItems: "center", justifyContent: "space-between",
            width: "100%", padding: "8px 8px 6px",
            fontSize: 10, fontWeight: 700, color: "#555", letterSpacing: 1.5,
            textTransform: "uppercase", background: "none", border: "none",
            cursor: "pointer"
          }}>
            <span>Creative Intelligence</span>
            <span style={{
              fontSize: 14, transition: "transform 0.2s",
              transform: cisOpen ? "rotate(0deg)" : "rotate(-90deg)"
            }}>{"\u25BE"}</span>
          </button>
          {cisOpen && cisAgents.map(agent => {
            const isActive = activeAgentId === agent.id;
            return (
              <button key={agent.id} onClick={() => onSelect(agent.id)} style={{
                display: "flex", alignItems: "center", gap: 10,
                width: "100%", padding: "8px 10px", fontSize: 12,
                fontFamily: "var(--font-sans)", fontWeight: isActive ? 600 : 400,
                color: isActive ? "#fff" : "#999",
                background: isActive ? agent.color + "18" : "transparent",
                border: isActive ? "1px solid " + agent.color + "30" : "1px solid transparent",
                borderRadius: 10, cursor: "pointer", textAlign: "left",
                transition: "all 0.15s"
              }}>
                <span style={{ fontSize: 16 }}>{agent.icon}</span>
                <div style={{ overflow: "hidden" }}>
                  <div style={{ fontSize: 12, lineHeight: 1.3 }}>{agent.name}</div>
                  <div style={{
                    fontSize: 9, color: isActive ? agent.color : "#555",
                    whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis"
                  }}>{agent.title}</div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

// ─── AGENT HEADER ─────────────────────────────────────────────────

function AgentHeader({ agent }) {
  return (
    <div style={{
      padding: "24px 32px", borderBottom: "1px solid #1e1e2a",
      background: "#0d0d14"
    }}>
      <div style={{ display: "flex", alignItems: "flex-start", gap: 20 }}>
        <div style={{
          fontSize: 48, width: 72, height: 72, borderRadius: 16,
          background: agent.color + "15", border: "1px solid " + agent.color + "25",
          display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0
        }}>{agent.icon}</div>
        <div style={{ flex: 1 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 4 }}>
            <h2 style={{ fontSize: 24, fontWeight: 700, color: "#fff", margin: 0 }}>{agent.name}</h2>
            <span style={{
              fontSize: 12, color: agent.color, background: agent.color + "15",
              border: "1px solid " + agent.color + "25",
              padding: "3px 10px", borderRadius: 6
            }}>{agent.title}</span>
            <span style={{
              fontSize: 10, color: "#555", background: "#1a1a24",
              padding: "3px 8px", borderRadius: 4
            }}>{agent.tasks.length} task{agent.tasks.length !== 1 ? "s" : ""}</span>
          </div>
          <div style={{ fontSize: 14, color: "#aaa", lineHeight: 1.6, marginBottom: 8 }}>
            {agent.role}
          </div>
          <div style={{ fontSize: 13, color: "#666", lineHeight: 1.6, fontStyle: "italic" }}>
            "{agent.communicationStyle}"
          </div>
        </div>
      </div>

      <div style={{ marginTop: 16, display: "flex", gap: 8, flexWrap: "wrap" }}>
        {agent.principles.map((p, i) => (
          <div key={i} style={{
            fontSize: 11, color: "#888", background: "#111118",
            border: "1px solid #1e1e2a", padding: "6px 12px",
            borderRadius: 8, lineHeight: 1.4, maxWidth: 400
          }}>
            {p}
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── TASK CARD ────────────────────────────────────────────────────

function TaskCard({ task, agentColor, isExpanded, onToggle }) {
  const phase = PHASE_MAP[task.phase];

  return (
    <div style={{
      background: "#111118", border: "1px solid #1e1e2a",
      borderRadius: 14, overflow: "hidden",
      transition: "border-color 0.2s",
      borderColor: isExpanded ? agentColor + "40" : "#1e1e2a"
    }}>
      {/* Card Header */}
      <button onClick={onToggle} style={{
        display: "flex", alignItems: "center", gap: 12,
        width: "100%", padding: "16px 20px",
        background: "none", border: "none", cursor: "pointer", textAlign: "left"
      }}>
        <code style={{
          fontFamily: "var(--font-mono)", fontSize: 13, fontWeight: 600,
          color: agentColor, background: agentColor + "15",
          padding: "4px 10px", borderRadius: 6, flexShrink: 0
        }}>{task.code}</code>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 15, fontWeight: 600, color: "#fff", marginBottom: 2 }}>
            {task.name}
          </div>
          <div style={{ fontSize: 12, color: "#666", lineHeight: 1.5 }}>
            {task.description.length > 120 && !isExpanded
              ? task.description.substring(0, 120) + "..."
              : task.description}
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 8, flexShrink: 0 }}>
          {phase && (
            <span style={{
              fontSize: 10, fontWeight: 700, color: phase.color,
              background: phase.color + "15", border: "1px solid " + phase.color + "25",
              padding: "3px 8px", borderRadius: 5
            }}>{phase.icon} {phase.name}</span>
          )}
          <span style={{
            fontSize: 16, color: "#555", transition: "transform 0.2s",
            transform: isExpanded ? "rotate(180deg)" : "rotate(0deg)"
          }}>{"\u25BE"}</span>
        </div>
      </button>

      {/* Expanded Details */}
      {isExpanded && (
        <div style={{
          padding: "0 20px 20px", borderTop: "1px solid #1e1e2a"
        }}>
          {/* Command */}
          {task.command && (
            <div style={{ marginTop: 16 }}>
              <div style={labelStyle}>Command</div>
              <code style={{
                fontFamily: "var(--font-mono)", fontSize: 13,
                color: "#43B581", background: "#43B58112",
                padding: "8px 14px", borderRadius: 8, display: "block",
                border: "1px solid #43B58120"
              }}>/{task.command}</code>
            </div>
          )}

          {/* Inputs */}
          <div style={{ marginTop: 16 }}>
            <div style={labelStyle}>Inputs</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
              {task.inputs.map((input, i) => {
                const item = typeof input === "string" ? { text: input, required: true } : input;
                return (
                  <div key={i} style={{
                    display: "flex", alignItems: "flex-start", gap: 8,
                    fontSize: 13, color: item.required ? "#ddd" : "#777", lineHeight: 1.5
                  }}>
                    <span style={{ color: item.required ? "#5B8DEF" : "#444", flexShrink: 0, marginTop: 2 }}>{"\u2192"}</span>
                    <span style={{ flex: 1 }}>{item.text}</span>
                    <span style={{
                      fontSize: 9, fontWeight: 700, flexShrink: 0, marginTop: 3,
                      padding: "1px 6px", borderRadius: 4, letterSpacing: 0.5,
                      color: item.required ? "#5B8DEF" : "#555",
                      background: item.required ? "#5B8DEF12" : "#ffffff08",
                      border: "1px solid " + (item.required ? "#5B8DEF25" : "#ffffff10")
                    }}>
                      {item.required ? "REQUIRED" : "OPTIONAL"}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Outputs */}
          <div style={{ marginTop: 16 }}>
            <div style={labelStyle}>Outputs</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
              {task.outputs.map((output, i) => (
                <div key={i} style={{
                  display: "flex", alignItems: "flex-start", gap: 8,
                  fontSize: 13, color: "#bbb", lineHeight: 1.5
                }}>
                  <span style={{ color: "#43B581", flexShrink: 0, marginTop: 2 }}>{"\u2190"}</span>
                  {output}
                </div>
              ))}
            </div>
          </div>

          {/* Output Location */}
          {task.outputLocation && (
            <div style={{ marginTop: 16 }}>
              <div style={labelStyle}>Output Location</div>
              <code style={{
                fontFamily: "var(--font-mono)", fontSize: 12,
                color: "#888", background: "#0d0d14",
                padding: "6px 12px", borderRadius: 6, display: "block"
              }}>{task.outputLocation}</code>
            </div>
          )}

          {/* Workflow */}
          <div style={{ marginTop: 16 }}>
            <div style={labelStyle}>How It Works</div>
            <div style={{
              fontSize: 13, color: "#aaa", lineHeight: 1.7,
              background: "#0d0d14", padding: "12px 16px",
              borderRadius: 10, border: "1px solid #1a1a24"
            }}>
              {task.workflow}
            </div>
          </div>

          {/* Tips */}
          {task.tips && (
            <div style={{ marginTop: 16 }}>
              <div style={labelStyle}>Tips</div>
              <div style={{
                fontSize: 12, color: "#E8AA42", lineHeight: 1.6,
                background: "#E8AA4208", padding: "10px 14px",
                borderRadius: 8, border: "1px solid #E8AA4215"
              }}>
                {"\u{1F4A1}"} {task.tips}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

const labelStyle = {
  fontSize: 10, fontWeight: 700, color: "#555", letterSpacing: 1.2,
  textTransform: "uppercase", marginBottom: 8
};

// ─── WORKFLOW OVERVIEW ────────────────────────────────────────────

function WorkflowOverview({ onSelectAgent }) {
  return (
    <div style={{ padding: "24px 32px", overflow: "auto", flex: 1 }}>
      <h2 style={{ fontSize: 20, fontWeight: 700, color: "#fff", margin: "0 0 8px" }}>
        BMAD Method Workflow
      </h2>
      <p style={{ fontSize: 13, color: "#666", lineHeight: 1.6, marginBottom: 24 }}>
        Recommended sequence for greenfield projects. Click any phase to see the agents and tasks involved.
      </p>

      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        {PHASES.filter(p => p.id !== "anytime").map((phase, idx) => (
          <div key={phase.id} style={{
            background: "#111118", border: "1px solid #1e1e2a",
            borderRadius: 14, padding: "20px 24px"
          }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 12 }}>
              <span style={{
                fontSize: 12, fontWeight: 800, color: "#0a0a10",
                background: phase.color, width: 28, height: 28,
                borderRadius: 8, display: "flex", alignItems: "center",
                justifyContent: "center"
              }}>P{idx + 1}</span>
              <span style={{ fontSize: 18 }}>{phase.icon}</span>
              <span style={{ fontSize: 16, fontWeight: 600, color: phase.color }}>{phase.name}</span>
              <span style={{ fontSize: 12, color: "#555", marginLeft: 4 }}>{phase.description}</span>
            </div>

            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
              {AGENTS.filter(a => a.tasks.some(t => t.phase === phase.id)).map(agent => (
                <button key={agent.id + phase.id} onClick={() => onSelectAgent(agent.id)} style={{
                  display: "flex", alignItems: "center", gap: 6,
                  padding: "8px 14px", fontSize: 12, color: "#bbb",
                  background: agent.color + "10", border: "1px solid " + agent.color + "20",
                  borderRadius: 8, cursor: "pointer"
                }}>
                  <span>{agent.icon}</span>
                  <span style={{ fontWeight: 600, color: agent.color }}>{agent.name}</span>
                  <span style={{ color: "#555" }}>
                    ({agent.tasks.filter(t => t.phase === phase.id).map(t => t.code).join(", ")})
                  </span>
                </button>
              ))}
            </div>
          </div>
        ))}

        {/* Anytime */}
        <div style={{
          background: "#111118", border: "1px solid #1e1e2a",
          borderRadius: 14, padding: "20px 24px"
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 12 }}>
            <span style={{
              fontSize: 12, fontWeight: 800, color: "#0a0a10",
              background: "#36B5A0", width: 28, height: 28,
              borderRadius: 8, display: "flex", alignItems: "center",
              justifyContent: "center"
            }}>{"\u26A1"}</span>
            <span style={{ fontSize: 16, fontWeight: 600, color: "#36B5A0" }}>Anytime</span>
            <span style={{ fontSize: 12, color: "#555" }}>Can be run at any point in the process</span>
          </div>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            {AGENTS.filter(a => a.tasks.some(t => t.phase === "anytime")).map(agent => (
              <button key={agent.id + "anytime"} onClick={() => onSelectAgent(agent.id)} style={{
                display: "flex", alignItems: "center", gap: 6,
                padding: "8px 14px", fontSize: 12, color: "#bbb",
                background: agent.color + "10", border: "1px solid " + agent.color + "20",
                borderRadius: 8, cursor: "pointer"
              }}>
                <span>{agent.icon}</span>
                <span style={{ fontWeight: 600, color: agent.color }}>{agent.name}</span>
                <span style={{ color: "#555" }}>
                  ({agent.tasks.filter(t => t.phase === "anytime").map(t => t.code).join(", ")})
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── MAIN DASHBOARD ───────────────────────────────────────────────

export default function BMADDashboard() {
  const [activeAgentId, setActiveAgentId] = useState(null);
  const [expandedTasks, setExpandedTasks] = useState({});

  const activeAgent = ALL_AGENTS.find(a => a.id === activeAgentId);

  const toggleTask = (taskId) => {
    setExpandedTasks(prev => ({ ...prev, [taskId]: !prev[taskId] }));
  };

  const expandAll = () => {
    if (!activeAgent) return;
    const allExpanded = activeAgent.tasks.every(t => expandedTasks[t.id]);
    const next = {};
    activeAgent.tasks.forEach(t => { next[t.id] = !allExpanded; });
    setExpandedTasks(prev => ({ ...prev, ...next }));
  };

  // Group tasks by phase
  const groupedTasks = activeAgent ? (() => {
    const groups = {};
    activeAgent.tasks.forEach(t => {
      if (!groups[t.phase]) groups[t.phase] = [];
      groups[t.phase].push(t);
    });
    return groups;
  })() : {};

  const phaseOrder = ["1-analysis", "2-planning", "3-solutioning", "4-implementation", "anytime"];

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700&family=JetBrains+Mono:wght@400;500&display=swap');
        :root {
          --font-sans: 'DM Sans', system-ui, sans-serif;
          --font-mono: 'JetBrains Mono', monospace;
        }
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { background: #0a0a10; font-family: var(--font-sans); }
        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: #2a2a3a; border-radius: 3px; }
        ::-webkit-scrollbar-thumb:hover { background: #3a3a4a; }
      `}</style>

      <div style={{
        height: "100vh", display: "flex", flexDirection: "column",
        background: "#0a0a10"
      }}>
        {/* Header */}
        <header style={{
          display: "flex", alignItems: "center", justifyContent: "space-between",
          padding: "10px 20px", background: "#0d0d14", borderBottom: "1px solid #1e1e2a",
          flexShrink: 0
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <button onClick={() => setActiveAgentId(null)} style={{
              display: "flex", alignItems: "center", gap: 12,
              background: "none", border: "none", cursor: "pointer"
            }}>
              <div style={{
                width: 32, height: 32, borderRadius: 8,
                background: "linear-gradient(135deg, #E8AA42, #5B8DEF, #7C5CFC, #43B581)",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 16, fontWeight: 700, color: "#fff"
              }}>B</div>
              <span style={{ fontSize: 16, fontWeight: 700, color: "#fff", letterSpacing: -0.5 }}>
                BMAD<span style={{ color: "#555", fontWeight: 400 }}> Dashboard</span>
              </span>
            </button>
            <span style={{
              fontSize: 10, color: "#555", background: "#1a1a24",
              padding: "3px 8px", borderRadius: 4, fontFamily: "var(--font-mono)"
            }}>v6 Reference</span>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            {activeAgent && (
              <>
                <div style={{
                  display: "flex", alignItems: "center", gap: 8,
                  fontSize: 13, color: "#888"
                }}>
                  <span style={{ fontSize: 18 }}>{activeAgent.icon}</span>
                  <span style={{ color: activeAgent.color, fontWeight: 600 }}>{activeAgent.name}</span>
                  <span style={{ color: "#444" }}>|</span>
                  <span>{activeAgent.title}</span>
                </div>
                <button onClick={expandAll} style={{
                  fontSize: 11, color: "#666", background: "#1a1a24",
                  border: "1px solid #2a2a3a", padding: "5px 12px",
                  borderRadius: 6, cursor: "pointer", fontFamily: "var(--font-sans)"
                }}>
                  {activeAgent.tasks.every(t => expandedTasks[t.id]) ? "Collapse All" : "Expand All"}
                </button>
              </>
            )}
          </div>
        </header>

        {/* Main Content */}
        <div style={{ flex: 1, display: "flex", overflow: "hidden" }}>
          <AgentSidebar
            agents={AGENTS}
            cisAgents={CIS_AGENTS}
            activeAgentId={activeAgentId}
            onSelect={setActiveAgentId}
          />

          {!activeAgent ? (
            <WorkflowOverview onSelectAgent={setActiveAgentId} />
          ) : (
            <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
              <AgentHeader agent={activeAgent} />

              <div style={{ flex: 1, overflow: "auto", padding: "20px 32px 40px" }}>
                {phaseOrder.filter(p => groupedTasks[p]).map(phaseId => {
                  const phase = PHASE_MAP[phaseId];
                  const tasks = groupedTasks[phaseId];
                  return (
                    <div key={phaseId} style={{ marginBottom: 24 }}>
                      {Object.keys(groupedTasks).length > 1 && phase && (
                        <div style={{
                          display: "flex", alignItems: "center", gap: 8,
                          marginBottom: 12, paddingLeft: 4
                        }}>
                          <span style={{ fontSize: 14 }}>{phase.icon}</span>
                          <span style={{
                            fontSize: 12, fontWeight: 700, color: phase.color,
                            letterSpacing: 1, textTransform: "uppercase"
                          }}>{phase.name}</span>
                          <div style={{
                            flex: 1, height: 1, background: phase.color + "20"
                          }} />
                        </div>
                      )}
                      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                        {tasks.map(task => (
                          <TaskCard
                            key={task.id}
                            task={task}
                            agentColor={activeAgent.color}
                            isExpanded={!!expandedTasks[task.id]}
                            onToggle={() => toggleTask(task.id)}
                          />
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
