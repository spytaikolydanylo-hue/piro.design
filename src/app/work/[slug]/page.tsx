import Image from "next/image";
import Link from "next/link";
import { getProjectBySlug } from "@/lib/projects";

interface Props {
  params: Promise<{
    slug: string;
  }>;
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return (
      <main className="min-h-screen px-6 py-24 text-[#252723] sm:px-10">
        <div className="mx-auto max-w-3xl border border-[#53684f]/25 bg-[#f5f1e7]/78 p-10 text-center shadow-[0_20px_60px_rgba(69,50,42,0.08)]">
          <h1 className="font-serif text-5xl font-bold text-[#252723]">Project not found</h1>
          <p className="mt-4 text-[#5f6259]">The project you’re looking for doesn’t exist or has moved.</p>
          <Link href="/" className="mt-8 inline-flex border border-[#53684f] bg-[#53684f] px-6 py-3 text-sm uppercase tracking-[0.32em] text-[#f7f3e9] transition hover:bg-[#394b38]">
            Return home
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen px-6 py-20 text-[#252723] sm:px-10">
      <div className="mx-auto max-w-6xl space-y-12">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="space-y-3">
            <p className="text-sm uppercase tracking-[0.35em] text-[#53684f]">{project.category}</p>
            <h1 className="font-serif text-6xl font-bold tracking-[-0.04em] text-[#252723] sm:text-7xl">{project.title}</h1>
            <p className="max-w-3xl text-base leading-8 text-[#5f6259]">{project.style}</p>
          </div>
          <div className="space-y-1 text-sm text-[#5f6259]">
            <p>{project.year}</p>
            <p>{project.area}</p>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1.6fr_0.9fr]">
          <div className="space-y-6">
            {project.images.map((image, index) => (
              <div key={image} className="group relative overflow-hidden rounded-sm bg-[#eee9dc] shadow-[0_20px_40px_rgba(69,50,42,0.08)]" style={{ aspectRatio: "1.5" }}>
                <Image
                  src={image}
                  alt={`${project.title} image`}
                  fill
                  sizes="(min-width: 1280px) 60vw, 100vw"
                  priority={index === 0}
                  className="object-cover transition duration-700 ease-out group-hover:scale-[1.025]"
                />
              </div>
            ))}
          </div>

          <div className="border border-[#53684f]/25 bg-[#f5f1e7]/78 p-8 text-[#252723] backdrop-blur-sm">
            <h2 className="font-serif text-5xl font-bold tracking-[-0.03em] text-[#252723]">Project details</h2>
            <p className="mt-6 leading-8 text-[#5f6259]">{project.description}</p>
            <div className="mt-8 space-y-4 text-sm text-[#5f6259]">
              <div>
                <p className="font-semibold text-[#252723]">Category</p>
                <p>{project.category}</p>
              </div>
              <div>
                <p className="font-semibold text-[#252723]">Style</p>
                <p>{project.style}</p>
              </div>
              <div>
                <p className="font-semibold text-[#252723]">Year</p>
                <p>{project.year}</p>
              </div>
              <div>
                <p className="font-semibold text-[#252723]">Area</p>
                <p>{project.area}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
