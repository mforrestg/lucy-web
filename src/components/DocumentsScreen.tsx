"use client";

import { useState } from "react";
import { useApp } from "@/lib/store";

export default function DocumentsScreen() {
  const { documents, toggleDocument, updateDocumentNotes } = useApp();
  const [editingId, setEditingId] = useState<string | null>(null);
  const [noteText, setNoteText] = useState("");

  const toGather = documents.filter((d) => !d.gathered);
  const gathered = documents.filter((d) => d.gathered);

  const startEditNote = (docId: string, currentNotes: string) => {
    setEditingId(docId);
    setNoteText(currentNotes);
  };

  const saveNote = (docId: string) => {
    updateDocumentNotes(docId, noteText);
    setEditingId(null);
    setNoteText("");
  };

  return (
    <div className="pb-24 px-5 pt-8 max-w-lg mx-auto">
      <h1 className="font-serif text-2xl text-lucy-warmblack mb-2">Documents</h1>
      <p className="text-lucy-slate mb-6">
        Keep track of what you need to gather. You don&rsquo;t need everything at once.
      </p>

      {/* To gather */}
      {toGather.length > 0 && (
        <div className="mb-8">
          <h2 className="text-lucy-charcoal font-medium text-sm uppercase tracking-wide mb-3">
            Gather now
          </h2>
          <div className="space-y-2">
            {toGather.map((doc) => (
              <div key={doc.id} className="card">
                <div className="flex items-start gap-3">
                  <button
                    onClick={() => toggleDocument(doc.id)}
                    className="w-5 h-5 rounded border-2 border-lucy-border hover:border-lucy-warmblack flex-shrink-0 mt-0.5 transition-colors"
                  />
                  <div className="flex-1">
                    <p className="text-lucy-warmblack font-medium text-sm">{doc.name}</p>
                    <p className="text-lucy-muted text-xs mt-0.5">{doc.description}</p>

                    {editingId === doc.id ? (
                      <div className="mt-2">
                        <textarea
                          value={noteText}
                          onChange={(e) => setNoteText(e.target.value)}
                          placeholder="Add a note..."
                          className="w-full h-16 p-2 text-xs rounded-lg border border-lucy-border bg-white resize-none focus:outline-none focus:border-lucy-warmblack"
                        />
                        <div className="flex gap-2 mt-1">
                          <button
                            onClick={() => saveNote(doc.id)}
                            className="text-xs text-lucy-warmblack font-medium"
                          >
                            Save
                          </button>
                          <button
                            onClick={() => setEditingId(null)}
                            className="text-xs text-lucy-muted"
                          >
                            Cancel
                          </button>
                        </div>
                      </div>
                    ) : doc.notes ? (
                      <button
                        onClick={() => startEditNote(doc.id, doc.notes)}
                        className="text-xs text-lucy-amber mt-1 hover:underline"
                      >
                        Note: {doc.notes}
                      </button>
                    ) : (
                      <button
                        onClick={() => startEditNote(doc.id, "")}
                        className="text-xs text-lucy-muted mt-1 hover:text-lucy-slate"
                      >
                        + Add note
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Already gathered */}
      {gathered.length > 0 && (
        <div>
          <h2 className="text-lucy-charcoal font-medium text-sm uppercase tracking-wide mb-3">
            Already have
          </h2>
          <div className="space-y-2">
            {gathered.map((doc) => (
              <div key={doc.id} className="card opacity-60">
                <div className="flex items-start gap-3">
                  <button
                    onClick={() => toggleDocument(doc.id)}
                    className="w-5 h-5 rounded border-2 bg-lucy-sage border-lucy-sage flex-shrink-0 mt-0.5 flex items-center justify-center"
                  >
                    <span className="text-white text-xs font-bold">✓</span>
                  </button>
                  <div>
                    <p className="text-lucy-muted font-medium text-sm line-through">{doc.name}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
