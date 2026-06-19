import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import SideNav from "../components/SideNav";
import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";

function Dashboard() {
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user"));

  const [totalNotes, setTotalNotes] = useState(0);
  const [pinnedCount, setPinnedCount] = useState(0);

  const [recentNotes, setRecentNotes] =
    useState([]);

  const [allNotes, setAllNotes] =
    useState([]);

  const [categories, setCategories] =
    useState([]);

  const [
    selectedCategory,
    setSelectedCategory,
  ] = useState("");

  const [
    upcomingReminders,
    setUpcomingReminders,
  ] = useState([]);

  const [date, setDate] = useState(new Date());

  const fetchDashboardData = async () => {
    try {
      const res = await axios.get(
        `http://localhost:5000/api/notes/${user.email}`
      );

      setAllNotes(res.data);

      setTotalNotes(res.data.length);

      setPinnedCount(
        res.data.filter(
          (note) => note.pinned
        ).length
      );

      setRecentNotes(res.data.slice(0, 3));

      const uniqueCategories = [
        ...new Set(
          res.data.map(
            (note) =>
              note.category || "General"
          )
        ),
      ];

      setCategories(uniqueCategories);

      const reminders =
        res.data.filter(
          (note) => note.reminderDate
        );

      setUpcomingReminders(reminders);

    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    if (!user) {
      navigate("/");
    } else {
      fetchDashboardData();
    }
  }, [user, navigate]);

  const handleLogout = () => {
    localStorage.clear();
    navigate("/");
  };

  return (
    <div className="dashboard-container">
      <SideNav />

      <div className="dashboard-content">

        <h2>
          Welcome Back,
          {" "}
          {user?.fullName} 👋
        </h2>

        {/* TOP CARDS */}

        <div className="cards">

          <div className="card-box">
            <h4>Total Notes</h4>
            <h2>{totalNotes}</h2>
          </div>

          <div className="card-box">
            <h4>Pinned Notes</h4>
            <h2>{pinnedCount}</h2>
          </div>

          <div className="card-box">
            <h4>User</h4>
            <h5>{user?.fullName}</h5>
          </div>

        </div>

        {/* RECENT NOTES */}

        <div className="coming-soon mt-4">

          <h3>📒 Recent Notes</h3>

          {recentNotes.length === 0 ? (
            <p>No Notes Available</p>
          ) : (
            recentNotes.map((note) => (
              <div
                key={note._id}
                className="note-card"
              >
                <h5>{note.title}</h5>

                <small>
                  Category:
                  {" "}
                  {note.category ||
                    "General"}
                </small>

                <p>{note.description}</p>

                {note.reminderDate && (
                  <p>
                    📅 Deadline:
                    {" "}
                    {new Date(
                      note.reminderDate
                    ).toLocaleDateString()}
                  </p>
                )}
              </div>
            ))
          )}

        </div>

        {/* CATEGORY CARDS */}

        <div className="coming-soon mt-4">

          <h3>📂 Categories</h3>

          <div className="cards">

            {categories.map((cat) => (

              <div
                key={cat}
                className="card-box"
                style={{
                  cursor: "pointer",
                }}
                onClick={() =>
                  setSelectedCategory(cat)
                }
              >
                <h4>{cat}</h4>

                <h5>
                  {
                    allNotes.filter(
                      (note) =>
                        (note.category ||
                          "General") === cat
                    ).length
                  }
                  {" "}
                  Notes
                </h5>

              </div>

            ))}

          </div>

        </div>

        {/* NOTES INSIDE CATEGORY */}

        {selectedCategory && (

          <div className="coming-soon mt-4">

            <h3>
              📒 {selectedCategory} Notes
            </h3>

            {allNotes
              .filter(
                (note) =>
                  (note.category ||
                    "General") ===
                  selectedCategory
              )
              .map((note) => (

                <div
                  key={note._id}
                  className="note-card"
                >
                  <h5>
                    {note.title}
                    {note.pinned &&
                      " 📌"}
                  </h5>

                  <p>
                    {note.description}
                  </p>

                  {note.reminderDate && (
                    <p>
                      📅 Deadline:
                      {" "}
                      {new Date(
                        note.reminderDate
                      ).toLocaleDateString()}
                    </p>
                  )}
                </div>

              ))}
          </div>

        )}

        {/* UPCOMING REMINDERS */}

        <div className="coming-soon mt-4">

          <h3>📅 Upcoming Reminders</h3>

          {upcomingReminders.length ===
          0 ? (
            <p>
              No Deadlines Available
            </p>
          ) : (
            upcomingReminders.map(
              (note) => (
                <div
                  key={note._id}
                  className="note-card"
                >
                  <h5>{note.title}</h5>

                  <small>
                    Category:
                    {" "}
                    {note.category ||
                      "General"}
                  </small>

                  <br />

                  <strong>
                    Deadline:
                    {" "}
                    {new Date(
                      note.reminderDate
                    ).toLocaleDateString()}
                  </strong>
                </div>
              )
            )
          )}

        </div>

      {/* CALENDAR */}

<div className="calendar-widget">

  <h3>📆 Deadline Calendar</h3>

  <Calendar
    onChange={setDate}
    value={date}
    tileClassName={({ date }) => {

      const deadline =
        upcomingReminders.find(
          (note) =>
            note.reminderDate &&
            new Date(
              note.reminderDate
            ).toDateString() ===
            date.toDateString()
        );

      return deadline
        ? "deadline-date"
        : null;
    }}
  />

  <div className="mt-4">

    <h4>Upcoming Deadlines</h4>

    {upcomingReminders.length === 0 ? (
      <p>No Deadlines</p>
    ) : (
      upcomingReminders.map((note) => (
        <div
          key={note._id}
          className="note-card"
        >
          <strong>{note.title}</strong>

          <br />

          Category:
          {" "}
          {note.category || "General"}

          <br />

          Deadline:
          {" "}
          {new Date(
            note.reminderDate
          ).toLocaleDateString()}
        </div>
      ))
    )}

  </div>

</div>
        

        <button
          className="btn btn-danger mt-4"
          onClick={handleLogout}
        >
          Logout
        </button>

      </div>
    </div>
  );
}

export default Dashboard;