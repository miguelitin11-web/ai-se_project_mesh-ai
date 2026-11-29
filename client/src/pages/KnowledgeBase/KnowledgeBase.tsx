import "./KnowledgeBase.css";
import { useState, useEffect } from "react";
import type { KnowledgeDoc } from "../../utils/api";
import UploadArea from "../../components/UploadArea/UploadArea";
import { getDocuments } from "../../utils/api";
import xIcon from "../../assets/icons/Vector.svg";
import { uploadDocument, deleteDocument } from "../../utils/api";

export default function KnowledgeBase() {
  const [documents, setDocuments] = useState<KnowledgeDoc[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await getDocuments();
        setDocuments(res.data || []);
      } catch {
        setError("Failed to load documents.");
      } finally {
        setIsLoading(false);
      }
    };
    load();
  }, []);
  const handleFileSelect = async (file: File) => {
    setIsUploading(true);
    try {
      const res = await uploadDocument(file);

      if (res.data) {
        const newDoc = res.data;
        setDocuments((prev) => [newDoc, ...prev]);
      }
    } catch {
      setError("Failed to upload documents.");
    } finally {
      setIsUploading(false);
    }
  };

  const handleDeleteDocument = async (id: string) => {
    setIsDeleting(true);
    try {
      await deleteDocument(id);
      setDocuments((prev) => prev.filter((doc) => doc._id !== id));
    } catch {
      setError("Failed to delete document.");
    } finally {
      setIsDeleting(false);
    }
  };
  return (
    <div className="knowledge-base">
      <h1 className="knowledge-base__title">Manage Your Knowledge Base</h1>
      <section className="knowledge-base__content">
        <h2 className="knowledge-base__uploadareatitle">
          Upload documents (PDF)
        </h2>
        <UploadArea onFileSelect={handleFileSelect} isUploading={isUploading} />
        {isLoading && <p>Loading...</p>}
        {!isLoading && error && <p>{error}</p>}
        {!isLoading && !error && documents.length === 0 && (
          <p>No documents yet</p>
        )}

        {!isLoading && !error && documents.length > 0 && (
          <div className="knowledge-base__list">
            {documents.map((doc) => (
              <div className="knowledge-base__doc" key={doc._id}>
                {doc.title}
                <button
                  aria-label="Delete document"
                  onClick={() => handleDeleteDocument(doc._id)}
                  disabled={isDeleting}
                >
                  {<img src={xIcon} alt="x icon for deleting" />}
                </button>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
