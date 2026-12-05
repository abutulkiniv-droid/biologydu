import Link from "next/link";
import { LeafMark } from "@/components/brand/logo";
import { buttonStyles } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="container-page flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
      <LeafMark className="h-14 w-14" />
      <p className="eyebrow mt-6">404</p>
      <h1 className="mt-2 text-3xl font-semibold text-ink sm:text-4xl">Sahifa topilmadi</h1>
      <p className="mt-3 max-w-md text-sm leading-relaxed text-muted">
        Siz izlagan sahifa mavjud emas yoki boshqa manzilga ko‘chirilgan. The page you are looking for does not exist.
      </p>
      <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
        <Link href="/uz" className={buttonStyles({ variant: "primary" })}>
          Bosh sahifa
        </Link>
        <Link href="/uz/library" className={buttonStyles({ variant: "secondary" })}>
          Kutubxona
        </Link>
      </div>
    </div>
  );
}
