import GlobalHeader from '@/components/GlobalHeader';
import GlobalFooter from '@/components/GlobalFooter';

export const metadata = {
    title: 'Privacy Policy | Nomad Yellowstone',
    description: 'Read how Nomad Yellowstone collects, protects, and uses booking and guest information for guided ATV tours in Island Park, Idaho.',
    alternates: { canonical: 'https://nomadyellowstone.com/privacy' },
};

export default function PrivacyPolicy() {
    return (
        <div className="min-h-screen flex flex-col bg-nomad-black text-foreground font-body bg-topo">
            <GlobalHeader />

            <main className="flex-grow container mx-auto px-4 pt-32 md:pt-40 pb-20 max-w-3xl">
                <h1 className="font-heading text-4xl text-white uppercase mb-8">Privacy Policy</h1>
                <div className="prose prose-invert prose-lg text-nomad-paper/80">
                    <p className="text-sm font-mono text-accent mb-8">LAST UPDATED: FEBRUARY 15, 2026</p>

                    <h2>1. Data Collection</h2>
                    <p>
                        We collect information you provide directly to us, such as when you request a booking, subscribe to our newsletter, or communicate with us. This may include your name, email address, phone number, and payment information.
                    </p>

                    <h2>2. Use of Information</h2>
                    <p>
                        We use your information to operate our tours, process transactions, communicate with you about your booking, and for internal analytics to improve our services.
                    </p>

                    <h2>3. Data Sharing</h2>
                    <p>
                        We do not sell your personal data. We may share information with third-party vendors who support our operations (e.g., payment processors, booking software) strictly for the purpose of providing our services to you.
                    </p>

                    <h2>4. Security</h2>
                    <p>
                        We implement reasonable security measures to protect your personal information. However, no method of transmission over the Internet is 100% secure.
                    </p>

                    <h2>5. Contact Us</h2>
                    <p>
                        If you have questions about this policy, please contact us at hq@nomadyellowstone.com.
                    </p>
                </div>
            </main>

            <GlobalFooter />
        </div>
    );
}
