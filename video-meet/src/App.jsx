import { useState } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  useNavigate
} from "react-router-dom";

import MeetingRoom from "./MeetingRoom";

function Home() {

  const [meetingId, setMeetingId] = useState("");

  const navigate = useNavigate();

  const createMeeting = () => {

    const randomId =
      "Catch-" + Math.random().toString(36).substring(2, 8).toUpperCase();

    navigate(`/meeting/${randomId}`);
  };

  const joinMeeting = () => {

    if (!meetingId.trim()) {
      alert("Please enter Meeting ID");
      return;
    }

    navigate(`/meeting/${meetingId}`);
  };

  return (
    <div>
      <h1>Video Meet</h1>

      <button onClick={createMeeting}>
        Create Meeting
      </button>

      <br /><br />

      <input
        type="text"
        placeholder="Enter Meeting ID"
        value={meetingId}
        onChange={(e) => setMeetingId(e.target.value)}
      />

      <br /><br />

      <button onClick={joinMeeting}>
        Join Meeting
      </button>

    </div>
  );
}

function App() {

  return (
    <BrowserRouter>
      <Routes>

        <Route
          path="/"
          element={<Home />}
        />

        <Route
          path="/meeting/:meetingId"
          element={<MeetingRoom />}
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;