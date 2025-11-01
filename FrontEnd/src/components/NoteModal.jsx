import { useState, useEffect } from "react";
import { X } from "lucide-react";

const NoteModal = ({ isOpen, onClose, onSave, editingNote }) => {
  const [text, setText] = useState("");

  useEffect(() => {
    if (editingNote) {
      setText(editingNote.text);
    } else {
      setText("");
    }
  }, [editingNote]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (text.trim()) {
      onSave(text);
      setText("");
      onClose();
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div className="glow-effect-strong bg-card border border-border rounded-2xl w-full max-w-lg animate-in fade-in zoom-in duration-200">
        <div className="flex items-center justify-between p-6 border-b border-border">
          <h2 className="text-2xl font-bold">
            {editingNote ? "Edit Note" : "New Note"}
          </h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-accent rounded-lg transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6">
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Write your note here..."
            className="w-full h-48 px-4 py-3 bg-input border border-border rounded-lg focus:outline-none input-glow transition-all text-foreground resize-none"
            autoFocus
          />

          <div className="flex gap-3 mt-6">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-3 bg-secondary text-secondary-foreground rounded-lg font-medium hover:bg-accent transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 py-3 bg-primary text-primary-foreground rounded-lg font-medium glow-effect-strong hover:scale-[1.02] transition-all"
            >
              {editingNote ? "Update" : "Add Note"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default NoteModal;
