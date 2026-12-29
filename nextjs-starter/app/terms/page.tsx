import GlobalHeader from '@/components/GlobalHeader';
import GlobalFooter from '@/components/GlobalFooter';

export const metadata = {
    title: 'Terms of Service | Nomad Yellowstone',
    description: 'Booking terms, cancellation policy, liability waiver requirements, and guest conduct guidelines for Nomad Yellowstone ATV tours.',
    alternates: { canonical: 'https://nomadyellowstone.com/terms' },
};

export default function TermsOfService() {
    return (
        <div className="min-h-screen flex flex-col bg-nomad-black text-foreground font-body bg-topo">
            <GlobalHeader />

            <main className="flex-grow container mx-auto px-4 pt-32 md:pt-40 pb-20 max-w-3xl">
                <h1 className="font-heading text-4xl text-white uppercase mb-8">Terms of Service</h1>
                <div className="prose prose-invert prose-lg text-nomad-paper/80">
                    <p className="text-sm font-mono text-accent mb-8">EFFECTIVE DATE: FEBRUARY 15, 2026</p>

                    <h2>1. Acceptance of Terms</h2>
                    <p>
                        By booking a tour with Nomad Yellowstone, you agree to these Terms of Service. If you do not agree, please do not use our services.
                    </p>

                    <h2>2. Booking &amp; Cancellations</h2>
                    <p>
                        <strong>Reservations:</strong> A credit card hold secures your reservation; your card is not charged until your departure slot is confirmed by our Island Park base camp.<br />
                        <strong>Cancellations:</strong> Free cancellation up to 24 hours before departure. Cancellations made within 24 hours of departure are non-refundable but may be rescheduled subject to availability.
                    </p>

                    <h2>3. Liability Waiver</h2>
                    <p>
                        All guests must sign a liability waiver before participating in any tour. Adventure travel involves inherent risks, and while we prioritize safety, Nomad Yellowstone assumes no liability for personal injury or property damage.
                    </p>

                    <h2>4. Guest Conduct</h2>
                    <p>
                        We operate in a sensitive ecosystem. Guests are expected to follow guide instructions, respect wildlife distances, and adhere to Leave No Trace principles. We reserve the right to terminate a tour without refund if a guest&apos;s behavior endangers themselves, others, or the environment.
                    </p>
                </div>
            </main>

            <GlobalFooter />
        </div>
    );
}
