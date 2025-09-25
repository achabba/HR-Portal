import Nav from './Nav'

export default function Shell({ active, children }) {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <div className="max-w-7xl mx-auto flex">
        <Nav active={active} />
        <main className="flex-1 p-6">{children}</main>
      </div>
    </div>
  )
}
