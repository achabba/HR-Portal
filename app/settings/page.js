import Guard from '@/app/(protected)/guard'
import Shell from '@/components/Shell'
import { auth } from '@/lib/auth'

export default async function SettingsPage() {
  const session = await auth()
  const isAdmin = session?.user?.role === 'ADMIN'

  return (
    <Guard>
      <Shell active="/settings">
        <h2 className="text-lg font-semibold mb-4">Admin Settings</h2>
        {isAdmin ? (
          <div className="text-sm text-gray-700">As an admin, you can manage roles, configure providers, and view audit logs (coming soon).</div>
        ) : (
          <div className="text-sm text-gray-600">You need ADMIN role to view settings.</div>
        )}
      </Shell>
    </Guard>
  )
}
