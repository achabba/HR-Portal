export default function Card({ title, children }) {
  return (
    <div className="rounded-2xl shadow-sm border bg-white p-4">
      <div className="text-sm font-semibold mb-2">{title}</div>
      {children}
    </div>
  )
}
