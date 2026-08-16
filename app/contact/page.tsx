export default function ContactPage() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-center gap-6 py-32 px-16 bg-white dark:bg-black">
        <h1 className="text-3xl font-semibold tracking-tight text-black dark:text-zinc-50">
          Contact
        </h1>
        <p className="max-w-md text-center text-lg leading-8 text-zinc-600 dark:text-zinc-400">
          Get in touch at{" "}
          <a
            href="mailto:operations@devvys.com"
            className="font-medium text-zinc-950 dark:text-zinc-50"
          >
            operations@devvys.com
          </a>
          .
        </p>
      </main>
    </div>
  );
}
