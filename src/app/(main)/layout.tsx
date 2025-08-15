import { Providers } from '@/app/providers'

export default function MainLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <Providers>
      <div className="app-container">
        {children}
      </div>
    </Providers>
  )
}