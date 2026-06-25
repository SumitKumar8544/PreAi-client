import { useState, useEffect, useRef } from "react";

const challenges = [
  {
    id: 1,
    title: "Reverse a String",
    difficulty: "Easy",
    category: "Strings",
    description: "Write a JavaScript function that reverses a string without using the built-in `.reverse()` method.",
    examples: [
      { input: '"hello"', output: '"olleh"', explanation: 'Because "hello" reversed is "olleh"' },
      { input: '"OpenAI"', output: '"IAnepO"', explanation: null },
    ],
    constraints: ["1 ≤ str.length ≤ 10⁴", "String contains only ASCII characters"],
    starter: `function reverseString(str) {\n  // Write your solution here\n  \n}`,
    testFn: (code) => {
      const fn = new Function(`${code}\nreturn reverseString('hello');`);
      return { result: fn(), expected: "olleh" };
    },
  },
  {
    id: 2,
    title: "Two Sum",
    difficulty: "Easy",
    category: "Arrays",
    description: "Given an array of integers nums and an integer target, return the indices of the two numbers such that they add up to target.",
    examples: [
      { input: "nums = [2,7,11,15], target = 9", output: "[0,1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." },
      { input: "nums = [3,2,4], target = 6", output: "[1,2]", explanation: null },
    ],
    constraints: ["2 ≤ nums.length ≤ 10⁴", "-10⁹ ≤ nums[i] ≤ 10⁹"],
    starter: `function twoSum(nums, target) {\n  // Write your solution here\n  \n}`,
    testFn: (code) => {
      const fn = new Function(`${code}\nreturn JSON.stringify(twoSum([2,7,11,15],9));`);
      return { result: fn(), expected: "[0,1]" };
    },
  },
  {
    id: 3,
    title: "Valid Parentheses",
    difficulty: "Medium",
    category: "Stack",
    description: "Given a string of brackets, determine if the input string is valid. Brackets must close in the correct order.",
    examples: [
      { input: '"()"', output: "true", explanation: null },
      { input: '"([)]"', output: "false", explanation: null },
    ],
    constraints: ["1 ≤ s.length ≤ 10⁴", "s consists of '()[]{}'"],
    starter: `function isValid(s) {\n  // Write your solution here\n  \n}`,
    testFn: (code) => {
      const fn = new Function(`${code}\nreturn String(isValid('()[]{}'));`);
      return { result: fn(), expected: "true" };
    },
  },
];

const diffColor = { Easy: "#16a34a", Medium: "#d97706", Hard: "#dc2626" };
const diffBg = { Easy: "#dcfce7", Medium: "#fef3c7", Hard: "#fee2e2" };

function TimerDisplay() {
  const [seconds, setSeconds] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setSeconds(s => s + 1), 1000);
    return () => clearInterval(t);
  }, []);
  const h = String(Math.floor(seconds / 3600)).padStart(2, "0");
  const m = String(Math.floor((seconds % 3600) / 60)).padStart(2, "0");
  const s = String(seconds % 60).padStart(2, "0");
  return <span>{h}:{m}:{s}</span>;
}

export default function TechnicalPractice() {
  const [activeQ, setActiveQ] = useState(1);
  const [code, setCode] = useState(challenges[1].starter);
  const [tab, setTab] = useState("question"); // question | submissions | solution
  const [output, setOutput] = useState(null);
  const [running, setRunning] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [lang, setLang] = useState("JavaScript");
  const textareaRef = useRef(null);

  const q = challenges[activeQ];

  const selectQ = (i) => {
    setActiveQ(i);
    setCode(challenges[i].starter);
    setOutput(null);
    setSubmitted(false);
    setTab("question");
  };

  const handleRun = async () => {
    setRunning(true);
    setOutput(null);
    await new Promise(r => setTimeout(r, 800));
    try {
      const { result, expected } = q.testFn(code);
      setOutput({
        type: result === expected ? "accepted" : "wrong",
        result,
        expected,
        runtime: Math.floor(Math.random() * 80 + 40) + " ms",
      });
    } catch (e) {
      setOutput({ type: "error", error: e.message });
    }
    setRunning(false);
  };

  const handleSubmit = async () => {
    setRunning(true);
    await new Promise(r => setTimeout(r, 1000));
    try {
      const { result, expected } = q.testFn(code);
      const ok = result === expected;
      setOutput({
        type: ok ? "accepted" : "wrong",
        result,
        expected,
        runtime: Math.floor(Math.random() * 80 + 40) + " ms",
      });
      setSubmitted(ok);
    } catch (e) {
      setOutput({ type: "error", error: e.message });
    }
    setRunning(false);
  };

  // Syntax-highlight line numbers
  const lines = code.split("\n");

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&display=swap');
        @import url('https://fonts.googleapis.com/css2?family=Fira+Code:wght@400;500&display=swap');

        * { box-sizing: border-box; margin: 0; padding: 0; }

        .tp-wrap {
          font-family: 'Manrope', sans-serif;
          background: #f4f5f7;
          min-height: 100vh;
          display: flex;
          flex-direction: column;
        }

        /* Top navbar */
        .tp-nav {
          background: #fff;
          border-bottom: 1px solid #e8eaed;
          padding: 0 24px;
          height: 52px;
          display: flex;
          align-items: center;
          gap: 16px;
          position: sticky;
          top: 0;
          z-index: 100;
        }
        .tp-nav-back {
          width: 28px; height: 28px;
          display: flex; align-items: center; justify-content: center;
          border-radius: 6px;
          background: #f4f5f7;
          cursor: pointer;
          border: none;
          color: #5f6368;
          font-size: 14px;
        }
        .tp-nav-title {
          font-size: 15px;
          font-weight: 700;
          color: #1a1a2e;
          flex: 1;
        }
        .tp-nav-lang {
          display: flex; align-items: center; gap: 6px;
          padding: 5px 12px;
          border: 1px solid #e8eaed;
          border-radius: 8px;
          font-size: 13px;
          font-weight: 600;
          color: #3c4043;
          cursor: pointer;
          background: #fff;
        }
        .tp-nav-lang img { width: 16px; height: 16px; }
        .tp-nav-timer {
          display: flex; align-items: center; gap: 6px;
          padding: 5px 12px;
          border: 1px solid #e8eaed;
          border-radius: 8px;
          font-size: 13px;
          font-weight: 600;
          color: #3c4043;
          font-family: 'Fira Code', monospace;
        }
        .tp-nav-submit {
          background: #6c63ff;
          color: #fff;
          border: none;
          border-radius: 8px;
          padding: 7px 18px;
          font-size: 13px;
          font-weight: 700;
          cursor: pointer;
          font-family: 'Manrope', sans-serif;
          transition: background .15s;
        }
        .tp-nav-submit:hover { background: #574fd6; }
        .tp-nav-submit:disabled { background: #a89ff8; cursor: not-allowed; }

        /* Body layout */
        .tp-body {
          display: grid;
          grid-template-columns: 400px 1fr;
          gap: 0;
          flex: 1;
          height: calc(100vh - 52px);
          overflow: hidden;
        }

        /* Left pane */
        .tp-left {
          background: #fff;
          border-right: 1px solid #e8eaed;
          display: flex;
          flex-direction: column;
          overflow: hidden;
        }

        .tp-tabs {
          display: flex;
          border-bottom: 1px solid #e8eaed;
          padding: 0 20px;
        }
        .tp-tab {
          padding: 12px 14px;
          font-size: 13px;
          font-weight: 600;
          cursor: pointer;
          border: none;
          background: none;
          font-family: 'Manrope', sans-serif;
          color: #9aa0a6;
          border-bottom: 2px solid transparent;
          margin-bottom: -1px;
          transition: color .15s;
        }
        .tp-tab.active {
          color: #6c63ff;
          border-bottom-color: #6c63ff;
        }

        .tp-content {
          padding: 20px 22px;
          overflow-y: auto;
          flex: 1;
        }

        .tp-q-title {
          font-size: 17px;
          font-weight: 800;
          color: #1a1a2e;
          margin-bottom: 8px;
        }
        .badge {
          display: inline-flex;
          align-items: center;
          padding: 2px 10px;
          border-radius: 99px;
          font-size: 11px;
          font-weight: 700;
          margin-bottom: 14px;
        }
        .tp-desc {
          font-size: 13.5px;
          color: #3c4043;
          line-height: 1.75;
          margin-bottom: 18px;
        }
        .tp-section-label {
          font-size: 12px;
          font-weight: 700;
          color: #1a1a2e;
          margin-bottom: 6px;
          margin-top: 16px;
        }
        .tp-example {
          background: #f8f9fc;
          border: 1px solid #e8eaed;
          border-radius: 8px;
          padding: 12px 14px;
          margin-bottom: 8px;
          font-size: 13px;
        }
        .tp-example-row { margin-bottom: 2px; line-height: 1.6; }
        .tp-example-label { font-weight: 700; color: #1a1a2e; }
        .tp-example-val { font-family: 'Fira Code', monospace; color: #3c4043; }
        .tp-example-exp { color: #5f6368; font-size: 12px; margin-top: 4px; }
        .tp-constraint {
          font-size: 13px;
          color: #3c4043;
          display: flex;
          align-items: center;
          gap: 6px;
          margin-bottom: 4px;
        }
        .tp-constraint::before { content: "•"; color: #9aa0a6; }

        /* Right pane */
        .tp-right {
          display: flex;
          flex-direction: column;
          background: #1e1e2e;
          overflow: hidden;
        }

        /* Editor */
        .tp-editor-wrap {
          flex: 1;
          display: flex;
          overflow: hidden;
          position: relative;
        }
        .tp-line-nums {
          padding: 16px 0 16px 12px;
          font-family: 'Fira Code', monospace;
          font-size: 13px;
          line-height: 1.7;
          color: #4a4a6a;
          text-align: right;
          user-select: none;
          min-width: 44px;
          background: #1e1e2e;
          overflow: hidden;
          padding-right: 10px;
        }
        .tp-editor {
          flex: 1;
          background: #1e1e2e;
          color: #cdd6f4;
          font-family: 'Fira Code', monospace;
          font-size: 13px;
          line-height: 1.7;
          border: none;
          outline: none;
          resize: none;
          padding: 16px 16px 16px 0;
          caret-color: #cba6f7;
          tab-size: 2;
          overflow-y: auto;
          overflow-x: auto;
          white-space: pre;
        }
        .tp-editor::selection { background: #313244; }

        /* Bottom bar */
        .tp-bottom {
          background: #181825;
          border-top: 1px solid #313244;
          padding: 12px 16px;
          display: flex;
          align-items: center;
          gap: 10px;
        }
        .tp-btn {
          display: inline-flex; align-items: center; gap: 6px;
          padding: 7px 16px;
          border-radius: 7px;
          font-size: 13px;
          font-weight: 600;
          cursor: pointer;
          border: none;
          font-family: 'Manrope', sans-serif;
          transition: all .15s;
        }
        .tp-btn-run {
          background: #2a2a3e;
          color: #cdd6f4;
          border: 1px solid #45475a;
        }
        .tp-btn-run:hover { background: #313244; }
        .tp-btn-cases {
          background: #2a2a3e;
          color: #cdd6f4;
          border: 1px solid #45475a;
        }
        .tp-btn-cases:hover { background: #313244; }
        .tp-btn:disabled { opacity: .45; cursor: not-allowed; }

        /* Output panel */
        .tp-output {
          background: #fff;
          border-top: 1px solid #e8eaed;
          padding: 16px 20px;
          max-height: 200px;
          overflow-y: auto;
        }
        .tp-output-grid {
          display: grid;
          grid-template-columns: 1fr 1fr 1fr 1fr;
          gap: 20px;
          align-items: start;
        }
        .tp-output-label {
          font-size: 11px;
          font-weight: 700;
          color: #9aa0a6;
          text-transform: uppercase;
          letter-spacing: 0.6px;
          margin-bottom: 5px;
        }
        .tp-output-val {
          font-family: 'Fira Code', monospace;
          font-size: 13px;
          font-weight: 600;
          color: #1a1a2e;
          background: #f4f5f7;
          padding: 5px 10px;
          border-radius: 6px;
          display: inline-block;
        }
        .tp-status-accepted {
          display: flex; align-items: center; gap: 5px;
          font-size: 13px; font-weight: 700; color: #16a34a;
        }
        .tp-status-wrong {
          display: flex; align-items: center; gap: 5px;
          font-size: 13px; font-weight: 700; color: #dc2626;
        }
        .tp-status-error {
          display: flex; align-items: center; gap: 5px;
          font-size: 13px; font-weight: 700; color: #dc2626;
        }
        .tp-runtime { font-size: 13px; color: #3c4043; }

        .fade-in { animation: fadeIn .25s ease; }
        @keyframes fadeIn { from { opacity: 0; transform: translateY(4px); } to { opacity: 1; transform: translateY(0); } }

        /* Submissions placeholder */
        .tp-empty {
          display: flex; flex-direction: column; align-items: center; justify-content: center;
          padding: 48px 20px; color: #9aa0a6; text-align: center;
        }
        .tp-empty-icon { font-size: 36px; margin-bottom: 12px; }
        .tp-empty-text { font-size: 13px; }

        /* Solution tab */
        .tp-hint {
          background: #f0fdf4;
          border: 1px solid #bbf7d0;
          border-radius: 8px;
          padding: 12px 14px;
          margin-bottom: 10px;
          font-size: 13.5px;
          color: #166534;
          line-height: 1.65;
        }

        /* Scrollbar */
        ::-webkit-scrollbar { width: 6px; height: 6px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: #313244; border-radius: 99px; }
      `}</style>

      <div className="tp-wrap">
        {/* Navbar */}
        <nav className="tp-nav">
          <button className="tp-nav-back">←</button>
          <span className="tp-nav-title">Technical Practice</span>

          <div className="tp-nav-lang">
            <span>🟡</span> {lang} <span style={{ color: "#9aa0a6", fontSize: 10 }}>▾</span>
          </div>

          <div className="tp-nav-timer">
            <span style={{ color: "#9aa0a6", fontSize: 14 }}>⏱</span>
            <TimerDisplay />
          </div>

          <button
            className="tp-nav-submit"
            onClick={handleSubmit}
            disabled={running || submitted}
          >
            {submitted ? "✓ Submitted" : "Submit Code"}
          </button>
        </nav>

        {/* Body */}
        <div className="tp-body">
          {/* LEFT */}
          <div className="tp-left">
            <div className="tp-tabs">
              {["question", "submissions", "solution"].map(t => (
                <button
                  key={t}
                  className={`tp-tab${tab === t ? " active" : ""}`}
                  onClick={() => setTab(t)}
                >
                  {t.charAt(0).toUpperCase() + t.slice(1)}
                </button>
              ))}
            </div>

            <div className="tp-content">
              {tab === "question" && (
                <div className="fade-in">
                  <h2 className="tp-q-title">{q.title}</h2>
                  <span className="badge" style={{ background: diffBg[q.difficulty], color: diffColor[q.difficulty] }}>
                    {q.difficulty}
                  </span>
                  <p className="tp-desc">{q.description}</p>

                  {q.examples.map((ex, i) => (
                    <div key={i}>
                      <p className="tp-section-label">Example {i + 1}:</p>
                      <div className="tp-example">
                        <div className="tp-example-row">
                          <span className="tp-example-label">Input: </span>
                          <span className="tp-example-val">{ex.input}</span>
                        </div>
                        <div className="tp-example-row">
                          <span className="tp-example-label">Output: </span>
                          <span className="tp-example-val">{ex.output}</span>
                        </div>
                        {ex.explanation && (
                          <div className="tp-example-exp">
                            <strong>Explanation:</strong> {ex.explanation}
                          </div>
                        )}
                      </div>
                    </div>
                  ))}

                  <p className="tp-section-label">Constraints:</p>
                  {q.constraints.map((c, i) => (
                    <p key={i} className="tp-constraint">{c}</p>
                  ))}
                </div>
              )}

              {tab === "submissions" && (
                <div className="fade-in">
                  {submitted ? (
                    <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                      <div style={{ background: "#f0fdf4", border: "1px solid #bbf7d0", borderRadius: 10, padding: "14px 16px" }}>
                        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                          <span style={{ fontWeight: 700, color: "#16a34a", fontSize: 13 }}>✓ Accepted</span>
                          <span style={{ fontSize: 12, color: "#9aa0a6" }}>Just now</span>
                        </div>
                        <div style={{ fontSize: 12, color: "#5f6368" }}>Runtime: {output?.runtime || "68 ms"}</div>
                      </div>
                    </div>
                  ) : (
                    <div className="tp-empty">
                      <div className="tp-empty-icon">📋</div>
                      <p className="tp-empty-text">No submissions yet.<br />Submit your solution to see results here.</p>
                    </div>
                  )}
                </div>
              )}

              {tab === "solution" && (
                <div className="fade-in">
                  <p style={{ fontSize: 13.5, color: "#3c4043", lineHeight: 1.75, marginBottom: 14 }}>
                    Here are some hints to guide your thinking:
                  </p>
                  <div className="tp-hint">💡 <strong>Hint 1:</strong> Think about using a <code>Map</code> to store values you've already seen while iterating.</div>
                  <div className="tp-hint">💡 <strong>Hint 2:</strong> For each element, check if its complement (<code>target - nums[i]</code>) exists in the map.</div>
                  <div className="tp-hint">💡 <strong>Hint 3:</strong> This approach gives you O(n) time complexity — much better than a nested loop.</div>
                </div>
              )}
            </div>
          </div>

          {/* RIGHT */}
          <div className="tp-right">
            {/* Line numbers + editor */}
            <div className="tp-editor-wrap">
              <div className="tp-line-nums">
                {lines.map((_, i) => (
                  <div key={i}>{i + 1}</div>
                ))}
              </div>
              <textarea
                ref={textareaRef}
                className="tp-editor"
                value={code}
                onChange={e => setCode(e.target.value)}
                spellCheck={false}
                onKeyDown={e => {
                  if (e.key === "Tab") {
                    e.preventDefault();
                    const s = e.target.selectionStart;
                    const newCode = code.substring(0, s) + "  " + code.substring(e.target.selectionEnd);
                    setCode(newCode);
                    requestAnimationFrame(() => {
                      e.target.selectionStart = e.target.selectionEnd = s + 2;
                    });
                  }
                }}
              />
            </div>

            {/* Output panel */}
            {output && (
              <div className="tp-output fade-in">
                <div className="tp-output-grid">
                  <div>
                    <p className="tp-output-label">Output</p>
                    <span className="tp-output-val">{output.result ?? "—"}</span>
                  </div>
                  <div>
                    <p className="tp-output-label">Expected Output</p>
                    <span className="tp-output-val">{output.expected ?? "—"}</span>
                  </div>
                  <div>
                    <p className="tp-output-label">Status</p>
                    {output.type === "accepted" && <div className="tp-status-accepted"><span>✓</span> Accepted</div>}
                    {output.type === "wrong" && <div className="tp-status-wrong"><span>✗</span> Wrong Answer</div>}
                    {output.type === "error" && <div className="tp-status-error"><span>✗</span> Runtime Error</div>}
                  </div>
                  <div>
                    <p className="tp-output-label">Runtime</p>
                    <p className="tp-runtime">{output.runtime ?? output.error ?? "—"}</p>
                  </div>
                </div>
              </div>
            )}

            {/* Bottom action bar */}
            <div className="tp-bottom">
              <button className="tp-btn tp-btn-run" onClick={handleRun} disabled={running}>
                {running ? (
                  <><span style={{ display: "inline-block", animation: "spin .8s linear infinite" }}>⟳</span> Running...</>
                ) : (
                  <>▶ Run Code</>
                )}
              </button>
              <button className="tp-btn tp-btn-cases" disabled={running}>
                ⊞ Test Cases
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}