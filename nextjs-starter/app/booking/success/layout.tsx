import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Booking Confirmed | Nomad Yellowstone',
    description: 'Your Nomad Yellowstone guided ATV tour booking is confirmed.',
    robots: {
        index: false,
        follow: false,
    },
    alternates: {},
};

export default function BookingSuccessLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return <>{children}</>;
}
