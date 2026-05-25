import AnnouncementCarousel from '../components/AnnouncementCarousel'
import QuickStats from '../components/QuickStats'
import SystemsGrid from '../components/SystemsGrid'
import { announcements } from '../config/announcements'

export default function HomePage() {
  return (
    <div className="bg-slate-100/80">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10">
        <QuickStats />

        <div className="mt-8 grid items-start gap-6 lg:grid-cols-[1fr_320px] xl:grid-cols-[1fr_360px] xl:gap-8">
          <AnnouncementCarousel items={announcements} />
          <SystemsGrid />
        </div>
      </div>
    </div>
  )
}
