import Link from "next/link";
import Image from "next/image";

export default function Logo({ className = "" }) {
  return (
    <Link href="/" className={`flex items-center gap-3 ${className}`}>
      <div className="w-8 h-8 md:w-10 md:h-10 flex items-center justify-center">
        <Image 
          src="/Vector.png" 
          alt="DishaCareer Logo" 
          width={32} 
          height={32} 
          className="w-8 h-8 md:w-10 md:h-10 object-contain"
        />
      </div>
      <div className="font-bold text-2xl md:text-3xl lg:text-4xl" style={{ fontFamily: 'Poppins, sans-serif' }}>
        <span className="text-[#926AE4]">Disha</span>
        <span className="text-white">Career</span>
      </div>
    </Link>
  );
}
