import { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";

export default function Dashboard() {
  const [notes, setNotes] = useState([]);
  const [drafts, setDrafts] = useState([]);
  const [input, setInput] = useState("");
  const [editIndex, setEditIndex] = useState(null);
  const [loading, setLoading] = useState(false);

  // ✅ Load Notes & Drafts on page load
  useEffect(() => {
    const fetchData = async () => {
      const token = localStorage.getItem("token");
      if (!token) return toast.error("Please Login first!");

      try {
        const [notesRes, draftsRes] = await Promise.all([
          axios.get("http://localhost:5000/api/notes/myNotes", {
            headers: { Authorization: `Bearer ${token}` },
          }),
          axios.get("http://localhost:5000/api/notes/drafts", {
            headers: { Authorization: `Bearer ${token}` },
          }),
        ]);

        setNotes(notesRes.data.notes);
        setDrafts(draftsRes.data.notes);
      } catch (err) {
        toast.error("Error loading notes");
      }
    };

    fetchData();
  }, []);

  // ✅ Save / Update Note
  const handleSave = async () => {
    if (!input.trim()) {
      toast.error("⚠️ Please type a note first!");
      return;
    }

    const token = localStorage.getItem("token");
    if (!token) return toast.error("Login first!");

    setLoading(true);
    try {
      // ✏️ Update
      if (editIndex !== null) {
        const noteId = notes[editIndex]._id;

        const res = await axios.put(
          `http://localhost:5000/api/notes/update/${noteId}`,
          { note: input },
          { headers: { Authorization: `Bearer ${token}` } }
        );

        const updated = [...notes];
        updated[editIndex] = res.data.note;
        setNotes(updated);
        setEditIndex(null);
        toast.success("✅ Note Updated");
      }
      // ➕ Create
      else {
        const res = await axios.post(
          "http://localhost:5000/api/notes/create",
          { note: input },
          { headers: { Authorization: `Bearer ${token}` } }
        );

        setNotes((prev) => [res.data.note, ...prev]);
        toast.success("✅ Note Saved");
      }

      setInput("");
    } catch {
      toast.error("Server Error");
    }
    setLoading(false);
  };

  // ✏️ Edit Note Button
  const handleEdit = (index) => {
    setInput(notes[index].note);
    setEditIndex(index);
  };

  // 📦 Move To Drafts
  const moveToDrafts = async (index) => {
    const token = localStorage.getItem("token");
    const noteId = notes[index]._id;

    await axios.put(
      `http://localhost:5000/api/notes/moveToDraft/${noteId}`,
      {},
      { headers: { Authorization: `Bearer ${token}` } }
    );

    setDrafts([notes[index], ...drafts]);
    setNotes(notes.filter((_, i) => i !== index));
    toast.success("Moved to Drafts");
  };

  // 🔄 Restore Note
  const restoreDraft = async (index) => {
    const token = localStorage.getItem("token");
    const noteId = drafts[index]._id;

    await axios.put(
      `http://localhost:5000/api/notes/restore/${noteId}`,
      {},
      { headers: { Authorization: `Bearer ${token}` } }
    );

    setNotes([drafts[index], ...notes]);
    setDrafts(drafts.filter((_, i) => i !== index));
    toast.success("Restored");
  };

  // ❌ Permanently Delete
  const permDelete = async (index) => {
    const token = localStorage.getItem("token");
    const noteId = drafts[index]._id;

    await axios.delete(`http://localhost:5000/api/notes/delete/${noteId}`, {
      headers: { Authorization: `Bearer ${token}` },
    });

    setDrafts(drafts.filter((_, i) => i !== index));
    toast.success("Deleted");
  };

  return (
    <div className="min-h-screen p-5 bg-gray-50">
      {/* NAVBAR */}
      <nav className="flex justify-between items-center p-4 bg-white shadow rounded-xl mb-5">
        <h2 className="text-xl font-bold">📒 Sticky Notes</h2>
        <button
          onClick={() => {
            localStorage.removeItem("token");
            window.location.href = "/login";
          }}
          className="text-sm text-red-600 cursor-pointer"
        >
          Logout
        </button>
      </nav>

      {/* INPUT */}
      <div className="grid gap-4 max-w-xl mx-auto">
        <textarea
          placeholder="Write your note..."
          className="p-3 rounded-xl border shadow"
          value={input}
          onChange={(e) => setInput(e.target.value)}
        ></textarea>

        <button
          onClick={handleSave}
          disabled={loading}
          className="p-3 cursor-pointer bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl shadow"
        >
          {editIndex !== null ? "Update Note" : "Save Note"}
        </button>
      </div>

      {/* NOTES + DRAFTS */}
      <div className="grid grid-cols-2 gap-5 mt-8">
        {/* SAVED NOTES */}
        <div>
          <h3 className="font-bold text-lg mb-3">✅ Saved Notes</h3>
          <div className="space-y-3">
            {notes.map((note, i) => (
              <div
                key={note._id}
                className="p-3 bg-white rounded-xl shadow flex justify-between items-center"
              >
                <span>{note.note}</span>
                <div className="flex gap-2">
                  <button
                    onClick={() => handleEdit(i)}
                    className="px-3 py-1 text-sm border rounded-lg cursor-pointer"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => moveToDrafts(i)}
                    className="px-3 py-1 text-sm border rounded-lg text-red-600 cursor-pointer"
                  >
                    Draft
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* DRAFT NOTES */}
        <div>
          <h3 className="font-bold text-lg mb-3">🗂 Draft Notes</h3>
          <div className="space-y-3">
            {drafts.map((note, i) => (
              <div
                key={note._id}
                className="p-3 bg-white rounded-xl shadow flex justify-between items-center"
              >
                <span>{note.note}</span>
                <div className="flex gap-2">
                  <button
                    onClick={() => restoreDraft(i)}
                    className="px-3 py-1 text-sm border rounded-lg text-green-600"
                  >
                    Restore
                  </button>
                  <button
                    onClick={() => permDelete(i)}
                    className="px-3 py-1 text-sm border rounded-lg text-red-600"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
