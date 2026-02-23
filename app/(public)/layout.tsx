import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import SmoothScrolling from '@/components/SmoothScrolling'

export default function PublicLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <SmoothScrolling>
            <Navbar />
            <main className="min-h-screen">
                {children}
            </main>
            <Footer />
        </SmoothScrolling>
    )
}
