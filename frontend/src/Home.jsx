import { Link } from "react-router-dom"
import { Button } from "@/components/ui/button";
import { Sparkles } from "lucide-react";

function Home() {
    return (
        <div className="min-h-screen w-full overflow-x-hidden">
            {/* SECTION 1: Hero with Background Image */}
            <section className="relative h-screen w-full">
                <img
                    src="https://images.rawpixel.com/image_800/czNmcy1wcml2YXRlL3Jhd3BpeGVsX2ltYWdlcy93ZWJzaXRlX2NvbnRlbnQvbHIvcm0zNzNiYXRjaDItMDQuanBn.jpg"
                    alt="Hero Background"
                    className="absolute inset-0 w-full h-full object-cover brightness-75"
                    loading="lazy"
                />
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white px-4">
                    <h1 className="text-5xl md:text-6xl font-bold mb-4 drop-shadow-lg">
                        Real-Time Faculty Availability
                    </h1>
                    <p className="text-xl md:text-2xl mb-6 drop-shadow">
                        IoT powered presence tracking system using ESP32
                    </p>
                    <div className="space-x-4">
                        <Link to="/login">
                            <Button variant="default" size="lg">Admin Login</Button>
                        </Link>
                        <Link to="/login">
                            <Button variant="outline" size="lg" className="text-black">Faculty Dashboard</Button>
                        </Link>
                    </div>
                </div>
            </section>


            {/* SECTION 2: Futuristic Features */}
            <section className="py-24 px-6 bg-black text-white text-center relative">
                <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-white to-transparent" />
                <div className="max-w-5xl mx-auto">
                    <h2 className="text-4xl font-semibold mb-6 flex items-center justify-center gap-2">
                        <Sparkles className="w-6 h-6 animate-pulse text-blue-500" />
                        Built for the Future
                    </h2>
                    <p className="text-lg mb-8">
                        From smart classrooms to intelligent attendance — our platform leverages ESP32 and modern web tech to deliver seamless, real-time experiences.
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
                        {[
                            "ESP32-based Device Integration",
                            "Real-Time Web Dashboard",
                            "Secure & Role-based Access",
                            "Mobile-Responsive Interface",
                            "Auto-Syncing with Cloud",
                            "Low Power Consumption",
                        ].map((feature, index) => (
                            <div
                                key={index}
                                className="bg-white/5 border border-white/10 rounded-xl p-6 hover:bg-white/10 transition"
                            >
                                <h3 className="text-xl font-medium mb-2 text-blue-400">
                                    {feature}
                                </h3>
                                <p className="text-sm text-gray-300">
                                    Enabled with modern tech and seamless integration.
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* SECTION 3: System Architecture Image or Illustration */}
            <section className="py-20 px-6 bg-white text-gray-800 text-center">
                <div className="max-w-5xl mx-auto">
                    <h2 className="text-3xl font-bold mb-6">System Architecture</h2>
                    <p className="mb-8">
                        A simplified overview of how our devices, cloud, and dashboards work together.
                    </p>
                    <img
                        src="https://api.pdeu.ac.in/pdpu/images/65b3779cf06a0.jpeg"
                        alt="System Architecture"
                        width={1000}
                        height={600}
                        className="mx-auto rounded shadow"
                    />
                </div>
            </section>

            {/* SECTION 4: Testimonials / Use Cases */}
            <section className="py-20 px-6 bg-gray-100 text-gray-800">
                <div className="max-w-5xl mx-auto text-center">
                    <h2 className="text-3xl font-bold mb-10">What Institutions Say</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div className="bg-white p-6 rounded-lg shadow">
                            <p className="italic">
                                “A game-changer for real-time faculty tracking. Setup was easy, and the live dashboard is brilliant.”
                            </p>
                            <p className="mt-4 font-semibold">— Principal, XYZ College</p>
                        </div>
                        <div className="bg-white p-6 rounded-lg shadow">
                            <p className="italic">
                                “We deployed ESP32 for each faculty and now have 100% accurate presence logs. Love it!”
                            </p>
                            <p className="mt-4 font-semibold">— Head IT, ABC University</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* SECTION 5: CTA Footer */}
            <footer className="py-12 px-6 bg-blue-600 text-white text-center">
                <div className="max-w-4xl mx-auto">
                    <h2 className="text-3xl font-bold mb-4">Ready to modernize your institution?</h2>
                    <p className="mb-6">
                        Start tracking real-time faculty availability with our IoT-powered system.
                    </p>
                    <Link href="/register">
                        <Button variant="secondary" size="lg">
                            Get Started
                        </Button>
                    </Link>
                </div>
            </footer>
        </div>
    );
}

export default Home
