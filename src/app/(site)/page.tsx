import AboutTheEvent from '@/components/ui/components/about-the-event';
import Location from '@/components/ui/components/location';

export default function Home() {
    return (
        <div className="flex flex-col gap-1.5">
            <AboutTheEvent />
            <Location />
        </div>
    );
}
