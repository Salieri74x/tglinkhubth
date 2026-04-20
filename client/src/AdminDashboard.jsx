function AdminDashboard() {
  return (
    <div>

      <h1 className="text-2xl font-semibold mb-6">Dashboard</h1>

      <div className="grid grid-cols-3 gap-6">

        <Card title="จำนวนกลุ่ม" value="10" />
        <Card title="ระบบ" value="พร้อมใช้งาน" />
        <Card title="สถานะ" value="Online" />

      </div>

    </div>
  );
}

function Card({ title, value }) {
  return (
    <div className="p-6 rounded-2xl bg-gradient-to-br from-[#0f172a] to-[#020617] border border-white/10 shadow-lg">
      <p className="text-white/40 text-sm">{title}</p>
      <h3 className="text-2xl font-semibold mt-2">{value}</h3>
    </div>
  );
}

export default AdminDashboard;