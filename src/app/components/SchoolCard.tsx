export default function SchoolCard({ school }: { school: any }) {
  return (
    <div className="border rounded-lg shadow p-4 space-y-2 bg-white dark:bg-gray-700">
      <img
        src={school.image || "/placeholder.jpg"}
        alt={school.name}
        className="w-full h-40 object-cover rounded"
      />
      <h2 className="text-xl font-bold">{school.name}</h2>
      <p>{school.address}</p>
      <p>{school.city}, {school.state}</p>
      <p>📞 {school.contact}</p>
      <p>📧 {school.email_id}</p>
    </div>
  );
}
