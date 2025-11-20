import Image from 'next/image';

export default function Footer() {
    return (
        <footer className="py-16">
            <div className="max-w-[1200px] mx-auto px-4 md:px-6 lg:px-0">

                <div className="flex flex-col sm:flex-row justify-between content-start sm:gap-0 gap-10">

                    {/* Left: Logo */}
                    <div className="">
                        <Image
                            src="/logo.svg"
                            alt="Dylan Reymer"
                            width={80}
                            height={80}
                            className="object-contain"
                        />
                    </div>

                    {/* Right: Info */}
                    <div className="sm:w-110 w-full">
                        <div className="flex justify-between content-center border-t-white border-t-1 py-1">
                            <p>Location</p>
                            <p>Toronto, ON</p>
                        </div>
                        <div className="flex justify-between content-center border-t-white border-t-1 py-1">
                            <p>Services</p>
                            <p>Film Editing • Color Grading</p>
                        </div>
                        <div className="flex justify-between content-center border-t-white border-t-1 py-1">
                            <p>Contact</p>
                            <p>Reymerdylan@gmail.com</p>
                        </div>
                        <div className="flex justify-between content-center border-t-white border-y-1 py-1">
                            <p>Copy</p>
                            <p>© 2025</p>
                        </div>
                        <div className="py-2 w-[196px]">
                            <p>Every frame a feeling — I cut stories with precision, turning raw footage into unforgettable cinematic experiences.</p>
                        </div>
                    </div>

                </div>

            </div>
        </footer>
    );
}