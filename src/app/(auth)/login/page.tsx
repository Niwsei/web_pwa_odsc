// app/(auth)/login/page.tsx
import Link from 'next/link';

export default function LoginPage() {
  return (
    // Container หลัก คลุมทั้งหน้าจอ พร้อมภาพพื้นหลัง
    <div className="relative flex min-h-screen w-full items-center justify-center bg-cover bg-center bg-[url('/images/bg-login.jpg')]">
      {/* Overlay สีเข้มทับบนภาพพื้นหลัง */}
      <div className="absolute inset-0 bg-gray-900/60 backdrop-blur-sm"></div>

      {/* Main content container อยู่เหนือ Overlay */}
      <main className="relative z-10 w-full max-w-md rounded-2xl bg-[#1A233A]/80 p-8 shadow-2xl">
        {/* Header */}
        <div className="text-center">
          <h1 className="text-3xl font-bold text-white">Smart ODSC</h1>
          <p className="mt-2 text-sm text-gray-300">
            please enter email and password to log in
          </p>
        </div>

        {/* Form */}
        <form className="mt-8 space-y-6">
          {/* Email Input */}
          <div>
            <input
              type="email"
              name="email"
              id="email"
              placeholder="Email address"
              required
              className="w-full rounded-lg border-none bg-white/10 px-4 py-3 text-white placeholder-gray-400 ring-1 ring-inset ring-white/20 transition duration-300 focus:outline-none focus:ring-2 focus:ring-cyan-400"
            />
          </div>

          {/* Password Input & Forgot Password Link */}
          <div>
            <input
              type="password"
              name="password"
id="password"
              placeholder="Password"
              required
              className="w-full rounded-lg border-none bg-white/10 px-4 py-3 text-white placeholder-gray-400 ring-1 ring-inset ring-white/20 transition duration-300 focus:outline-none focus:ring-2 focus:ring-cyan-400"
            />
            <div className="mt-2 text-right">
              <Link
                href="#"
                className="text-sm font-medium text-cyan-400 hover:text-cyan-300"
              >
                Forgot Password?
              </Link>
            </div>
          </div>

          {/* Login Button */}
          <div>
            <Link href="/services">
             <button
              type="submit"
              className="w-full rounded-lg bg-cyan-400 px-4 py-3 text-lg font-bold text-white shadow-lg shadow-cyan-500/20 transition-all duration-300 hover:bg-cyan-500 hover:scale-105"
            >
              Log in
            </button>
            </Link>
           
          </div>
        </form>

        {/* Sign Up Link */}
        <div className="mt-8 text-center text-sm text-gray-300">
          <p>
            Don&apos;t have an account?{' '}
            <Link
              href="#"
              className="font-semibold text-cyan-400 hover:text-cyan-300"
            >
              Sign Up
            </Link>
          </p>
        </div>
      </main>
    </div>
  );
}