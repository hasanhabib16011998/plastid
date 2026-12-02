import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const PrimaryButton = ({ url, label }: { url: string; label: string }) => {
  return (
    <Link
      href={url}
      className="group inline-flex items-center justify-center gap-x-2 px-6 py-3 rounded-full font-medium text-sm transition-transform duration-500 ease-in-out hover:rounded-lg text-gray-900 bg-white"
    >
      <span className="relative overflow-hidden">
        <span className="transition inline-flex items-center gap-1 group-hover:-translate-y-6 font-medium">
          {label} <ArrowUpRight className="w-3.5 h-3.5" />
        </span>
        <span className="absolute top-0 left-0 inline-flex items-center gap-1 translate-y-6 group-hover:translate-y-0 transition font-medium">
          {label} <ArrowUpRight className="w-3.5 h-3.5" />
        </span>
      </span>
    </Link>
  );
};

export default PrimaryButton;