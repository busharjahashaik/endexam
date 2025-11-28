import React, { useReducer } from "react";
import "./styles.css";

const initialState = [
  { id: 1, name: "Rahul", status: "absent" },
  { id: 2, name: "Priya", status: "absent" },
  { id: 3, name: "Asha", status: "absent" },
  { id: 4, name: "Kiran", status: "absent" },
];

function attendanceReducer(state, action) {
  switch (action.type) {
    case "MARK_PRESENT":
      return state.map((s) =>
        s.id === action.id ? { ...s, status: "present" } : s
      );

    case "MARK_ABSENT":
      return state.map((s) =>
        s.id === action.id ? { ...s, status: "absent" } : s
      );

    case "RESET":
      return state.map((s) => ({ ...s, status: "absent" }));

    default:
      return state;
  }
}

export default function App() {
  const [state, dispatch] = useReducer(attendanceReducer, initialState);

  const presentList = state.filter((s) => s.status === "present");
  const absentList = state.filter((s) => s.status === "absent");

  return (
    <div className="container">
      <h1>Classroom Attendance App</h1>

      <table className="att-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Student</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {state.map((s) => (
            <tr key={s.id}>
              <td>{s.id}</td>
              <td>{s.name}</td>
              <td className={s.status === "present" ? "present" : "absent"}>
                {s.status}
              </td>

              <td>
                <button
                  onClick={() =>
                    dispatch({ type: "MARK_PRESENT", id: s.id })
                  }
                >
                  Present
                </button>

                <button
                  onClick={() =>
                    dispatch({ type: "MARK_ABSENT", id: s.id })
                  }
                >
                  Absent
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <button className="reset-btn" onClick={() => dispatch({ type: "RESET" })}>
        Reset All
      </button>

      <h2>Present Students</h2>
      <ul className="list">
        {presentList.length === 0 && <li>No students present</li>}
        {presentList.map((s) => (
          <li key={s.id}>{s.name}</li>
        ))}
      </ul>

      <h2>Absent Students</h2>
      <ul className="list">
        {absentList.length === 0 && <li>No students absent</li>}
        {absentList.map((s) => (
          <li key={s.id}>{s.name}</li>
        ))}
      </ul>
    </div>
  );
}
