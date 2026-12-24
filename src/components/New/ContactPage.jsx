import { useState } from "react";
import { MotionConfig, motion } from "motion/react";
import { ArrowRight, Check } from "lucide-react";
import ContactRobo from "./ContactRobo";

// replace this with your official Stackenzo email
const CONTACT_EMAIL = "YOUR_EMAIL@DOMAIN.COM";

const services = [
    "Enterprise Software Development",
    "AI & Computer Vision",
    "Web & Mobile Applications",
    "IoT & Research and Development",
    "IT Services",
    "Other",
];

const reveal = (delay = 0) => ({
    initial: { opacity: 0, y: 40 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.2 },
    transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] },
});

const input = "mt-1.5 w-full rounded-xl border border-[#DCE6F7] bg-white px-4 py-3 text-base text-[#0B1224] outline-none transition focus:border-[#2B53B4] focus:ring-4 focus:ring-[#55B1FC]/20 sm:text-sm";

function Field({ label, name, type = "text", placeholder, required, autoComplete }) {
    return (
        <label className="block text-sm font-medium">
            {label}
            <input className={input} name={name} type={type} placeholder={placeholder} required={required} autoComplete={autoComplete} />
        </label>
    );
}

export default function ContactPage() {
    const [status, setStatus] = useState("");

    const handleSubmit = (event) => {
        event.preventDefault();
        if (CONTACT_EMAIL === "YOUR_EMAIL@DOMAIN.COM") {
            setStatus("The contact email is not set up yet.");
            return;
        }
        const data = Object.fromEntries(new FormData(event.currentTarget));
        const subject = encodeURIComponent(`Website Enquiry - ${data.name}`);
        const body = encodeURIComponent(
            `Name: ${data.name}\nCompany: ${data.company}\nEmail: ${data.email}\nPhone: ${data.phone}\nInterested in: ${data.service}\n\nProject details:\n${data.message}`
        );
        window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
        setStatus("Your email app should open. Press send there to finish.");
    };

    return (
        <MotionConfig reducedMotion="user">
            <section id="contact" className="relative overflow-hidden bg-white px-4 py-12 text-[#0B1224] sm:px-8 sm:py-16 lg:px-[70px] lg:py-[80px]">
                <div className="mx-auto">
                    {/* heading */}
                    <div className='flex flex-col items-center'>
                        <motion.div {...reveal()} className='flex items-center gap-2 py-2 pl-2 pr-3 bg-[#E8F0FC] rounded-full text-[0.9rem] font-semibold'>
                            <div className='w-[35px] h-[35px] bg-gradient-to-r from-[#2B53B4] to-[#55B1FC] rounded-full flex justify-center items-center'>
                                <Check className='w-4 h-4 text-white' strokeWidth={3} />
                            </div>
                            <span>  Talk to <span className='text-[#2B53B4]'>Stackenzo</span></span>
                        </motion.div>

                        <motion.h1 {...reveal(0.1)} className='mt-8 text-4xl sm:text-5xl xl:text-6xl text-center font-semibold'>
                            Your Next Big Idea <span className='text-[#2B53B4] animate-pulse'>Starts Here</span>
                        </motion.h1>
                        <motion.p {...reveal(0.2)} className='mt-6 max-w-[500px] text-center text-[#6B6B6B]'>
                        Whether it's a website, a mobile app, an AI solution or a connected device, tell us what you need and we'll work out the right next step together.
                        </motion.p>
                    </div>
                    {/* form left, robot right */}
                    <div className="mt-8 grid gap-6 sm:mt-12 lg:grid-cols-2">
                        <motion.form
                            {...reveal(0.1)}
                            onSubmit={handleSubmit}
                            className="order-2 flex min-w-0 flex-col gap-4 rounded-3xl border border-[#E8F0FC] bg-white p-5 shadow-xl shadow-blue-900/10 sm:p-8 lg:order-1"
                        >
                            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                                <Field label="Full name *" name="name" placeholder="Your name" autoComplete="name" required />
                                <Field label="Company" name="company" placeholder="Company name" autoComplete="organization" />
                                <Field label="Email address *" name="email" type="email" placeholder="you@company.com" autoComplete="email" required />
                                <Field label="Phone number" name="phone" type="tel" placeholder="+91 XXXXX XXXXX" autoComplete="tel" />
                            </div>
                            <label className="block text-sm font-medium">
                                What are you looking for? *
                                <select className={input} name="service" required defaultValue="">
                                    <option value="" disabled>Select a service</option>
                                    {services.map((s) => <option key={s}>{s}</option>)}
                                </select>
                            </label>
                            <label className="block text-sm font-medium">
                                Tell us about your project *
                                <textarea className={`${input} min-h-[120px] resize-y`} name="message" placeholder="Your idea, goals or challenge..." required />
                            </label>
                            <button type="submit" className="group flex h-14 cursor-pointer items-center justify-center gap-3 rounded-full bg-gradient-to-r from-[#2B53B4] to-[#3D7DDA] font-medium text-white transition hover:shadow-lg hover:shadow-blue-600/30">
                                Send Message
                                <ArrowRight size={20} className="transition-transform duration-300 group-hover:translate-x-1.5" />
                            </button>
                            <p role="status" className="min-h-5 text-center text-sm text-[#6B6B6B]">{status}</p>
                        </motion.form>

                        <motion.div
                            {...reveal(0.2)}
                            className="relative order-1 min-h-[300px] min-w-0 overflow-hidden rounded-3xl bg-[radial-gradient(circle_at_50%_40%,#ffffff_0%,#E8F0FC_55%,#cfe0fb_100%)] sm:min-h-[520px] lg:order-2"
                        >
                            <ContactRobo />
                        </motion.div>
                    </div>
                </div>
            </section>
        </MotionConfig>
    );
}