import { AiFillGithub, AiOutlineX, AiFillFacebook, AiFillInstagram } from "react-icons/ai"

export const Footer = () => {

    return (
        <footer className="bg-black border-t border-purple-900/30 py-10 px-6 text-white" style={{ opacity: 1, transform: 'none' }}>

            <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between gap-10">
                <div className="flex-1">
                    <h2 className="text-2xl font-bold text-purple-400">Digital Content Creations</h2>
                    <p className="mt-2 text-sm text-white/70">
                        Empowering filmmakers, photographers, and creatives by connecting them with actors, locations, and resources.
                    </p>

                    <div className="flex gap-4 mt-4 text-purple-400 text-lg">
                        <a className="hover:text-white transition" href="https://instagram.com"><AiFillInstagram size={30} /></a>
                        <a className="hover:text-white transition" href="https://facebook.com"><AiFillFacebook size={30} /></a>
                        <a className="hover:text-white transition" href="https://github.com"><AiFillGithub size={30} /></a>
                        <a className="hover:text-white transition" href="https://x.com"><AiOutlineX size={30} /></a>

                    </div>
                </div>

                <div className="flex-1">
                    <h3 className="text-lg font-semibold text-purple-300 mb-2">Quick Links</h3>
                    <ul className="space-y-2 text-sm text-white/70">
                        <li>
                            <a className="hover:text-purple-400 transition" href="#about">About</a>
                        </li>
                        <li>
                            <a className="hover:text-purple-400 transition" href="#portfolio">Portfolio</a>
                        </li>
                        <li>
                            <a className="hover:text-purple-400 transition" href="#stack">Stack</a>
                        </li>
                        <li>
                            <a className="hover:text-purple-400 transition" href="#contact">Contact</a>
                        </li>
                    </ul>
                </div>

                <div className="flex-1">
                    <h3 className="text-lg font-semibold text-purple-300 mb-2">Connect</h3>
                    <ul className="space-y-1 text-sm text-white/70">
                        <li>
                            <a className="hover:text-purple-400 transition" href="mailto:hello@dcc.com">Email Us</a>
                        </li>
                        <li>
                            <a className="hover:text-purple-400 transition" href="#0">Privacy Policy</a>
                        </li>
                        <li>
                            <a className="hover:text-purple-400 transition" href="#0">Terms of Service</a>
                        </li>
                    </ul>
                </div>
            </div>
            <div className="text-center text-sm text-white/40 mt-10">
                © 2025 Digital Content Creations. All rights reserved.
            </div>
        </footer>
    )
}