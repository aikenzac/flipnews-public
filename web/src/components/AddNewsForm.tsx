import { useState } from "react";
import { addNews } from "../api";

export default function AddNewsForm() {
  const [title, setTitle] = useState("");
  const [url, setUrl] = useState("");
  const [source, setSource] = useState("");
  const [description, setDescription] = useState("");
  const [urlToImage, setUrlToImage] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!title || !url) {
      alert("Titre et URL sont obligatoires");
      return;
    }

    await addNews({ title, url, source, description, urlToImage });
    // reset
    setTitle("");
    setUrl("");
    setSource("");
    setDescription("");
    setUrlToImage("");

    // demander au NewsList de se recharger
    window.dispatchEvent(new CustomEvent("refresh-news"));
  }

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: "1rem" }}>
      <input
        type="text"
        placeholder="Titre de la news"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <input
        type="text"
        placeholder="URL de l'article"
        value={url}
        onChange={(e) => setUrl(e.target.value)}
      />
      <input
        type="text"
        placeholder="Source (facultatif)"
        value={source}
        onChange={(e) => setSource(e.target.value)}
      />
      <input
        type="text"
        placeholder="URL de l'image (facultatif)"
        value={urlToImage}
        onChange={(e) => setUrlToImage(e.target.value)}
      />
      <button>Ajouter</button>
    </form>
  );
}
