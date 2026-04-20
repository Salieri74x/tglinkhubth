import { useEffect, useState } from "react";
import axios from "axios";

export default function AdminGroups() {
  const [links, setLinks] = useState([]);
  const [form, setForm] = useState({
    title: "",
    description: "",
    url: "",
    image: null
  });

  const fetchLinks = () => {
    axios.get("http://localhost:3001/links")
      .then(res => setLinks(res.data));
  };

  useEffect(() => {
    fetchLinks();
  }, []);

  /* ➕ ADD */
  const handleSubmit = async (e) => {
    e.preventDefault();

    const data = new FormData();
    data.append("title", form.title);
    data.append("description", form.description);
    data.append("url", form.url);
    if (form.image) data.append("image", form.image);

    await axios.post("http://localhost:3001/links", data);

    setForm({ title: "", description: "", url: "", image: null });
    fetchLinks();
  };

  /* ❌ DELETE */
  const deleteLink = async (id) => {
    await axios.delete(`http://localhost:3001/links/${id}`);
    fetchLinks();
  };

  return (
    <div className="p-6 text-white">

      <h1 className="text-2xl mb-6">จัดการกลุ่ม</h1>

      {/* FORM */}
      <form onSubmit={handleSubmit} className="space-y-4 mb-10">

        <input
          placeholder="ชื่อกลุ่ม"
          className="w-full p-3 bg-black border border-white/20"
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
        />

        <input
          placeholder="คำอธิบาย"
          className="w-full p-3 bg-black border border-white/20"
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
        />

        <input
          placeholder="ลิงก์ Telegram"
          className="w-full p-3 bg-black border border-white/20"
          value={form.url}
          onChange={(e) => setForm({ ...form, url: e.target.value })}
        />

        <input
          type="file"
          onChange={(e) => setForm({ ...form, image: e.target.files[0] })}
        />

        <button className="bg-green-500 px-4 py-2">
          เพิ่มกลุ่ม
        </button>
      </form>

      {/* LIST */}
      <div className="space-y-4">
        {links.map(link => (
          <div key={link.id} className="p-4 border border-white/20 flex justify-between">

            <div className="flex gap-4">
              <img src={link.image} className="w-12 h-12 rounded-full" />
              <div>
                <h3>{link.title}</h3>
                <p className="text-white/50 text-sm">{link.description}</p>
              </div>
            </div>

            <button
              onClick={() => deleteLink(link.id)}
              className="bg-red-500 px-3"
            >
              ลบ
            </button>

          </div>
        ))}
      </div>

    </div>
  );
}