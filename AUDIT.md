# AUDIT: Twiga (Context version)

Measured by: <names> · Date: <date> · Browser: <browser> (dev mode, StrictMode on)

## Measurements
| Test | Result |
|---|---|
| Components re-rendering while typing in search | <number + names> |
| Commit time, 10 characters (median of 3) | <ms> |
| Commits recorded for 10 characters | <number> |
| Components re-rendering per timer tick | <number + names> |

## Problems found
| # | Problem | Where | Why it hurts |
|---|---|---|---|
| 1 | One context for everything | AppContext.jsx | Any change re-renders every consumer |
| 2 | `value={{ state, dispatch }}` | AppProvider | New object every render, so consumers re-render even if state didn't change |
| 3 | `Date.now()` in the reducer | START_TIMER | Impure: the same action gives different results |
| 4 | Impure work in components (`crypto.randomUUID`, `Date.now`) | TaskList, Timer | Every caller must remember it |
| 5 | Search text stored globally | SET_SEARCH | Only TaskList needs it, but everyone re-renders per keystroke |
| 6 | Whole state saved on every change | useEffect in AppProvider | A disk write per keystroke and per tick |
| 7 | Elapsed seconds stored in state | TICK | A ticking value forces a global update each second |
| 8 | No way to see which action changed state | whole app | No action log, no diff |
| 9 | Side effects inside the provider | theme class, persistence | Hidden coupling |

## State classification
| Field | Category | Global? | Where it should live |
|---|---|---|---|
| tasks, subjects, sessions | Domain data (server state if a backend existed) | Yes | Redux slices (React Query later) |
| timer.running / startedAt / subjectId | Small shared client state | Yes | timer slice |
| timer.elapsed | Derived, ticking value | No | Local state in TimerDisplay |
| theme | UI preference | Yes | ui slice |
| user | Auth/session | Yes | auth slice |
| search | Local UI state | No | `useState` in TaskList |
| filter | URL state | No | `?filter=` |

