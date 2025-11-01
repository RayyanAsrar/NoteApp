import { Trash2, Edit } from "lucide-react";

const NoteCard = ({ note, onEdit, onDelete }) => {
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  const formatTime = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <div className="glow-effect bg-card border border-border rounded-xl p-6 hover:scale-[1.02] transition-all">
      <div className="mb-4">
        <p className="text-foreground whitespace-pre-wrap leading-relaxed">
          {note.text}
        </p>
      </div>

      <div className="flex items-center justify-between pt-4 border-t border-border">
        <div className="space-y-1">
          <p className="text-xs text-muted-foreground font-medium">
            {note.userName}
          </p>
          <p className="text-xs text-muted-foreground">
            {formatDate(note.createdAt)} • {formatTime(note.createdAt)}
          </p>
        </div>

        <div className="flex gap-2">
          <button
            onClick={() => onEdit(note)}
            className="p-2 hover:bg-accent rounded-lg transition-colors"
            aria-label="Edit note"
          >
            <Edit className="w-4 h-4 text-muted-foreground hover:text-foreground" />
          </button>
          <button
            onClick={() => onDelete(note.id)}
            className="p-2 hover:bg-destructive/10 rounded-lg transition-colors"
            aria-label="Delete note"
          >
            <Trash2 className="w-4 h-4 text-destructive" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default NoteCard;
