import { useEffect, useState } from "react";
import axios from "axios";
import { Pencil, Trash2, Plus, X, Search } from "lucide-react";

const SEARCH_OPTIONS = [
  { value: "sno", label: "Sno." },
  { value: "title", label: "Title" },
  { value: "content", label: "Content" },
  { value: "createdAt", label: "Created At" },
];

export default function Notes() {
  const [notes, setNotes] = useState([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [editId, setEditId] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [searchBy, setSearchBy] = useState("title");
  const [searchTerm, setSearchTerm] = useState("");

  // Fetch Notes
  const fetchNotes = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await axios.get(`${import.meta.env.VITE_API_URL}/notes`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setNotes(res.data);
    } catch (error) {
      console.error("Error fetching notes:", error);
    }
  };

  useEffect(() => {
    fetchNotes();
  }, []);

  // Add or Update Note
  const handleAddOrUpdateNote = async () => {
    if (!title.trim() || !content.trim()) {
      alert("Please fill both Title and Content.");
      return;
    }
    try {
      const token = localStorage.getItem("token");
      if (editId) {
        await axios.put(
          `${import.meta.env.VITE_API_URL}/notes/${editId}`,
          { title, content },
          { headers: { Authorization: `Bearer ${token}` } }
        );
      } else {
        await axios.post(
          `${import.meta.env.VITE_API_URL}/notes`,
          { title, content },
          { headers: { Authorization: `Bearer ${token}` } }
        );
      }
      setTitle("");
      setContent("");
      setEditId(null);
      setShowForm(false);
      fetchNotes();
    } catch (error) {
      console.error("Error saving note:", error);
    }
  };

  // Delete Note
  const handleDelete = async (id) => {
    if (!confirm("Are you sure you want to delete this note?")) return;
    try {
      const token = localStorage.getItem("token");
      await axios.delete(`${import.meta.env.VITE_API_URL}/notes/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      fetchNotes();
    } catch (error) {
      console.error("Error deleting note:", error);
    }
  };

  // Edit Note
  const handleEdit = (note) => {
    setEditId(note.id);
    setTitle(note.title);
    setContent(note.content);
    setShowForm(true);
  };

  // Format date string to IST display
  const formatDateIST = (isoDateString) => {
    if (!isoDateString) return "";
    const date = new Date(isoDateString);
    return date.toLocaleString("en-IN", {
      timeZone: "Asia/Kolkata",
      hour12: true,
      year: "numeric",
      month: "short",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  // Filter notes based on search
  const getFilteredNotes = () => {
    if (!searchTerm.trim()) return notes;

    return notes.filter((note, idx) => {
      let value = "";
      switch (searchBy) {
        case "sno":
          value = String(idx + 1);
          break;
        case "title":
          value = note.title || "";
          break;
        case "content":
          value = note.content || "";
          break;
        case "createdAt":
          value = formatDateIST(note.createdAt);
          break;
        default:
          value = "";
      }
      return value.toLowerCase().includes(searchTerm.toLowerCase());
    });
  };

  const filteredNotes = getFilteredNotes();

  return (
    <div className="min-h-screen bg-gray-50 pt-20 px-4 sm:px-10 lg:px-20">
      {/* Search Bar */}
      <div className="max-w-7xl mx-auto mb-8 flex flex-col sm:flex-row items-center justify-between gap-4 bg-white p-4 rounded-lg shadow-sm">
        <div className="flex items-center gap-2 w-full sm:w-auto">
          <label htmlFor="searchBy" className="font-semibold text-gray-700 sr-only">
            Search by
          </label>
          <select
            id="searchBy"
            className="border border-gray-300 px-3 py-2 rounded-md text-sm focus:outline-blue-500"
            value={searchBy}
            onChange={(e) => setSearchBy(e.target.value)}
            aria-label="Select field to search by"
          >
            {SEARCH_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
          <div className="relative flex-1 min-w-0">
            <label htmlFor="searchTerm" className="sr-only">
              Search
            </label>
            <input
              id="searchTerm"
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="border border-gray-300 w-full rounded-md px-3 py-2 text-sm placeholder-gray-400 focus:outline-blue-500"
              placeholder={`Search by ${SEARCH_OPTIONS.find((o) => o.value === searchBy)?.label}`}
            />
            <Search size={18} className="absolute right-3 top-2.5 text-gray-400 pointer-events-none" />
          </div>
        </div>
      </div>

      {/* Toggle Add/Edit Note Button */}
      <div className="max-w-7xl mx-auto flex justify-end mb-4">
        <button
          onClick={() => {
            setShowForm(!showForm);
            setEditId(null);
            setTitle("");
            setContent("");
          }}
          className="bg-blue-600 hover:bg-blue-700 focus-visible:ring-2 focus-visible:ring-blue-500 text-white px-4 py-2 rounded-md flex items-center gap-2 fixed bottom-6 right-6 shadow-lg z-50 sm:static sm:shadow-none"
          aria-expanded={showForm}
          aria-controls="noteForm"
        >
          {showForm ? <X size={18} /> : <Plus size={18} />}
          <span className="hidden sm:inline">{showForm ? "Close" : "Add New Note"}</span>
        </button>
      </div>

      {/* Note Form */}
      {showForm && (
        <div
          id="noteForm"
          className="max-w-3xl mx-auto bg-white shadow-md rounded-xl p-6 mb-8 border border-gray-300"
          role="region"
          aria-live="polite"
          aria-label={editId ? "Edit Note Form" : "Add Note Form"}
        >
          <h2 className="text-2xl font-semibold text-gray-800 mb-5">{editId ? "Edit Note" : "Add Note"}</h2>

          <label htmlFor="noteTitle" className="block mb-1 font-medium text-gray-700">
            Title <span className="text-red-500">*</span>
          </label>
          <input
            id="noteTitle"
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Title"
            className="w-full px-4 py-2 mb-4 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400 text-sm"
            required
          />

          <label htmlFor="noteContent" className="block mb-1 font-medium text-gray-700">
            Content <span className="text-red-500">*</span>
          </label>
          <textarea
            id="noteContent"
            rows={6}
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Content"
            className="w-full px-4 py-2 mb-6 border border-gray-300 rounded-md resize-y focus:outline-none focus:ring-2 focus:ring-blue-400 text-sm"
            required
          />

          <button
            onClick={handleAddOrUpdateNote}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-md transition font-semibold text-lg focus-visible:ring-4 focus-visible:ring-blue-500"
            aria-label={editId ? "Update note" : "Add note"}
          >
            {editId ? "Update Note" : "Add Note"}
          </button>
        </div>
      )}

      {/* Notes Table */}
      <div className="max-w-7xl mx-auto bg-white shadow-md rounded-lg overflow-x-auto border border-gray-300 mb-12">
        <table className="min-w-full border-collapse table-auto">
          <thead className="bg-gray-100 border-b border-gray-300">
            <tr>
              <th
                scope="col"
                className="sticky top-0 p-3 text-left text-xs font-semibold text-gray-700 bg-gray-100 z-10"
              >
                Sno.
              </th>
              <th
                scope="col"
                className="sticky top-0 p-3 text-left text-xs font-semibold text-gray-700 bg-gray-100 z-10"
              >
                Title
              </th>
              <th
                scope="col"
                className="sticky top-0 p-3 text-left text-xs font-semibold text-gray-700 bg-gray-100 z-10"
              >
                Content
              </th>
              <th
                scope="col"
                className="sticky top-0 p-3 text-left text-xs font-semibold text-gray-700 bg-gray-100 z-10"
              >
                Created At
              </th>
              <th
                scope="col"
                className="sticky top-0 p-3 text-center text-xs font-semibold text-gray-700 bg-gray-100 z-10"
              >
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            {filteredNotes.length === 0 ? (
              <tr>
                <td colSpan={5} className="p-6 text-center text-gray-500 italic">
                  No notes found.
                </td>
              </tr>
            ) : (
              filteredNotes.map((note, index) => (
                <tr
                  key={note.id}
                  className="border-t hover:bg-gray-50 transition-colors duration-150"
                >
                  <td className="p-3 whitespace-nowrap text-sm text-gray-800">{index + 1}</td>
                  <td className="p-3 max-w-xs truncate text-sm font-semibold text-gray-900">{note.title}</td>
                  <td className="p-3 max-w-lg truncate text-sm text-gray-700">{note.content}</td>
                  <td className="p-3 whitespace-nowrap text-sm text-gray-500">{formatDateIST(note.createdAt)}</td>
                  <td className="p-3 flex justify-center space-x-4">
                    <button
                      onClick={() => handleEdit(note)}
                      className="text-blue-600 hover:text-blue-800 focus:outline-none focus:ring-2 focus:ring-blue-400 rounded p-1"
                      aria-label={`Edit note titled ${note.title}`}
                    >
                      <Pencil size={20} />
                    </button>
                    <button
                      onClick={() => handleDelete(note.id)}
                      className="text-red-600 hover:text-red-800 focus:outline-none focus:ring-2 focus:ring-red-400 rounded p-1"
                      aria-label={`Delete note titled ${note.title}`}
                    >
                      <Trash2 size={20} />
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}