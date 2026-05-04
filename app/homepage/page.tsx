export default function Homepage() {
  return (
    <main className="relative min-h-screen bg-black flex items-center justify-center px-6">
      <section className="flex items-center justify-center">
        <h1 className="text-center text-6xl font-medium text-white sm:text-8xl" style={{ fontFamily: 'Roboto, Arial, sans-serif' }}>
          Get Ranked in ChatGPT
        </h1>
      </section>
      <p className="absolute bottom-8 left-1/2 -translate-x-1/2 text-center text-base text-white" style={{ fontFamily: 'Roboto, Arial, sans-serif' }}>
        Contact Us: hello@riveoai.com
      </p>
    </main>
  );
}
