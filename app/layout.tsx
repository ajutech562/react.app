import Sidebar from "@/components/sidebar"
import Topbar from "@/components/topbar"


export default function RootLayout({ children }: { children: React.ReactNode }) {
return (
<html lang="en">
<body className="bg-gray-50">
<div className="flex min-h-screen">
<Sidebar />
<div className="flex-1">
<Topbar />
<main className="p-6">{children}</main>
</div>
</div>
</body>
</html>
)
}