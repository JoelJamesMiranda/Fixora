
import Link from "next/link";
import Hero from "@/components/Hero";
import Features from "@/components/Features";
import { Button, Logo, Reveal } from "@/components/ui";
import CurvedLoop from "@/components/Motion/CurvedLoop";

const nav = [
    ["Home", "#"],
    ["Features", "#features"],
    ["How it works", "#how"],
    ["About", "/about"]
];

const roles = [
    {
        title: "Your voice. Your community.",
        text: "Report problems, track progress, and stay informed about the issues that matter to you.",
        list: [
            "Report issues",
            "Upload images",
            "Track reported issues",
            "Receive status updates",
            "Manage multiple organizations"
        ],
        cta: "Continue as Resident",
        href: "/login/resident"
    },
    {
        title: "Turn problems into progress.",
        text: "Manage requests, coordinate solutions, and make your organization better.",
        list: [
            "View all reported issues",
            "Manage and prioritize requests",
            "Update issue statuses",
            "Monitor resolution progress",
            "Improve accountability"
        ],
        cta: "Continue as Administrator",
        href: "/login/admin"
    },
];

const steps = [
    [
        "Create or join an organization",
        "Start one and become its administrator, or join an existing one."
    ],
    [
        "Report an issue",
        "Add a description, category and photo."
    ],
    [
        "Administrators take action",
        "They prioritize the request and update its status."
    ],
    [
        "Track the resolution",
        "Follow it until it is marked resolved."
    ]
];

export default function Home() {
    return (
        <>
            <header className="sticky top-0 z-10 border-b border-ink/10 bg-paper/75 backdrop-blur">
                <nav className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-6 gap-y-2 px-5 py-3">
                    <Logo />

                    <div className="order-last flex w-full gap-5 text-sm md:order-none md:w-auto font-medium ml-10">
                        {
                            nav.map(([n, h]) =>
                                <Link
                                    key={n}
                                    href={h}
                                    className="hover:text-brand"
                                >
                                    {n}
                                </Link>
                            )
                        }
                    </div>

                    <div className="ml-auto flex items-center gap-8 text-sm">
                        <Link href="/login/resident">
                            <span className="font-medium">login</span>
                        </Link>
                        <Button href="/register">Get started</Button>

                    </div>
                </nav>
            </header>

            <main>
                <Hero />

                <section className="mx-auto grid max-w-6xl gap-5 px-5 py-12 md:grid-cols-2">
                    {roles.map((r, i) => (
                        <Reveal
                            key={r.href}
                            delay={i * .1}
                            className={`rounded-2xl p-8 ${i ? "bg-ink text-white" : "border border-ink/10 bg-white"}`}
                        >
                            <h2 className="text-3xl font-bold">
                                {r.title}
                            </h2>

                            <p className="my-4 opacity-70">
                                {r.text}
                            </p>

                            <ul className="mb-7 space-y-2 text-sm">
                                {r.list.map(x => (
                                    <li key={x}>✓ {x}</li>
                                ))}
                            </ul>

                            <Button href={r.href}>{r.cta}</Button>
                        </Reveal>
                    ))}
                </section>

                <section
                    id="how"
                    className="mx-auto max-w-3xl px-5 py-20"
                >
                    <h2 className="mb-10 text-4xl font-bold">
                        How it works
                    </h2>

                    <ol className="border-l-2 border-brand/30">
                        {steps.map(([t, d], i) => (
                            <li key={t}>
                                <Reveal className="relative pb-10 pl-10">
                                    <span className="absolute -left-[17px] grid size-8 place-items-center rounded-full bg-brand text-sm text-white">
                                        {i + 1}
                                    </span>

                                    <h3 className="text-xl font-semibold">
                                        {t}
                                    </h3>

                                    <p className="text-ink/70">
                                        {d}
                                    </p>
                                </Reveal>
                            </li>
                        ))}
                    </ol>
                </section>

                <Features />
                          

                <CurvedLoop
                marqueeText="Fixora ✦ Fixora ✦ Fixora ✦ Fixora ✦ Fixora ✦"
                shape="arc"
                speed={1.5}
                curveAmount={0}
                direction="left"
                fontSize={26}
                fontWeight={200}
                letterSpacing={10}
                separator=""
                color="#16213b"
                outline={false}
                scrollBoost={0}
                edgeFade={0}
                interactive
                pauseOnHover={false}
                />
                
                <section className="bg-brand px-5 py-20 text-center text-white">
                    <h2 className="mx-auto max-w-2xl text-4xl font-bold">
                        Better communities start with better communication.
                    </h2>

                    <p className="my-5">
                        Bring your organization together. Report issues, take action, and make improvements visible.
                    </p>

                    <div className="flex flex-wrap justify-center gap-3 text-ink">
                        <Button href="/register" ghost>
                            Get started 
                        </Button>

                        <Button href="/organizations/new" ghost>
                            Create an organization
                        </Button>
                    </div>
                </section>
            </main>

            <footer className="mx-auto flex max-w-6xl flex-wrap gap-6 px-5 py-10 text-sm items-center font-medium justify-around">
                <div><Logo /></div>

                <div className="flex gap-6">

                    {[
                        [" • Product", "#"],
                        [" • Features", "#features"],
                        [" • About", "/about"],
                        [" • Contact", "/contact"],
                        [" • Privacy Policy", "/privacy"],
                        [" • Terms of Service", "/terms"]
                    ].map(([n, h]) => (
                        <Link key={n} href={h}>
                            {n}
                        </Link>
                    ))}
                </div>
            </footer>
        </>
    );
}
