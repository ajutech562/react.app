import "./globals.css"
import Sidebar from "@/components/sidebar"
import Topbar from "@/components/topbar"
import PageTransition from "@/components/page-transition"

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="bg-gray-50">
        <div className="flex min-h-screen">
          <Sidebar />

          <div className="flex flex-1 flex-col">
            <Topbar />

            {/* Client animation wrapper */}
            <PageTransition>{children}</PageTransition>
          </div>
        </div>
      </body>
    </html>
  )
}
