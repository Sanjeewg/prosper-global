import "@/node_modules/react-modal-video/css/modal-video.css"
import "../public/assets/css/style.css"
import 'swiper/css'
// import "swiper/css/navigation"
import "swiper/css/pagination"
import 'swiper/css/free-mode';
import { dM_Sans, } from '@/lib/font'
export const metadata = {
    title: {
        default: 'Prosper Global Holdings',
        template: '%s | Prosper Global Holdings',
    },
    description: 'Prosper Global Holdings — interior design and architecture services.',
    icons: {
        icon: '/assets/img/resource/logo-1.png',
        apple: '/assets/img/resource/logo-1.png',
    },
}

export default function RootLayout({ children }) {
    return (
        <html lang="en" className={`${dM_Sans.variable}`}>
            <body>{children}</body>
        </html>
    )
}

