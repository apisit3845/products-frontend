import Image from "next/image";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-purple-400 via-pink-300 to-purple-600 font-sans dark:bg-gradient-to-br dark:from-slate-900 dark:via-purple-900 dark:to-slate-900">
      <main className="flex min-h-screen w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white/95 backdrop-blur dark:bg-slate-800/80 rounded-3xl shadow-2xl dark:shadow-purple-900/50 sm:items-start">
        <Image
          className="dark:invert"
          src="/next.svg"
          alt="Next.js logo"
          width={100}
          height={20}
          priority
        />
        <div className="flex flex-col items-center gap-6 text-center sm:items-start sm:text-left">
          <h1 className="max-w-xs text-3xl font-bold leading-10 tracking-tight bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent dark:from-purple-300 dark:to-pink-300">
           
          </h1>
          <p className="max-w-md text-lg leading-8 text-gray-700 dark:text-gray-300">
            Looking for a starting point or more instructions? Head over to{" "}
            <a
              href="/product"
              className="font-bold text-purple-600 dark:text-purple-300 hover:text-pink-600 dark:hover:text-pink-300"
            >
             
            </a>{" "}
            {" "}
            <a
              href="/product/create"
              className="font-bold text-purple-600 dark:text-purple-300 hover:text-pink-600 dark:hover:text-pink-300"
            >
              Learning
            </a>{" "}
            center.
          </p>
        </div>
        <div className="flex flex-col gap-4 text-base font-medium sm:flex-row">
          <a
            className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-foreground px-5 text-background transition-colors hover:bg-[#383838] dark:hover:bg-[#ccc] md:w-[158px]"
            href="https://vercel.com/new?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Image
              className="dark:invert"
              src="/vercel.svg"
              alt="Vercel logomark"
              width={16}
              height={16}
            />
            Deploy Now
          </a>
          <a
            className="flex h-12 w-full items-center justify-center rounded-full border border-solid border-black/[.08] px-5 transition-colors hover:border-transparent hover:bg-black/[.04] dark:border-white/[.145] dark:hover:bg-[#1a1a1a] md:w-[158px]"
            href="https://nextjs.org/docs?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
            target="_blank"
            rel="noopener noreferrer"
          >
           
          </a>
        </div>
      </main>
    </div>
  );
}
