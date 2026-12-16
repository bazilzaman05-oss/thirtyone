import { useState } from "react";
import { X, Eye, EyeOff } from "lucide-react";

export default function AuthModal({ onClose }) {

  const [register, setRegister] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [message, setMessage] = useState("");

  function handleSubmit(event) {

    event.preventDefault();

    setMessage(
      "Authentication will be available after the Django API is connected."
    );

  }

  function changeMode() {
    setRegister(!register);
    setMessage("");
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-5"
      onClick={onClose}
    >

      <div
        role="dialog"
        aria-modal="true"
        aria-label={register ? "Registration" : "Sign in"}
        onClick={(event) => event.stopPropagation()}
        className="max-h-[90vh] w-full max-w-[440px] overflow-y-auto bg-[#191919] p-8 text-white"
      >

        <div className="mb-10 flex items-center justify-between">

          <h2 className="text-lg uppercase tracking-wider">
            {register ? "Create an account" : "Sign in"}
          </h2>

          <button aria-label="Close" onClick={onClose}>
            <X size={23} />
          </button>

        </div>

        <p className="mb-8 text-sm leading-6 text-white/65">
          {register
            ? "Become part of thirtyone."
            : "Welcome back to thirtyone."}
        </p>

        <form onSubmit={handleSubmit} className="space-y-6">

          {register && (
            <div>

              <label htmlFor="auth-name" className="mb-2 block text-sm">
                Full name
              </label>

              <input
                id="auth-name"
                name="name"
                required
                maxLength={150}
                autoComplete="name"
                type="text"
                placeholder="Enter your name"
                className="w-full border border-white/40 bg-black p-4 text-sm outline-none focus:border-white"
              />

            </div>
          )}

          <div>

            <label htmlFor="auth-email" className="mb-2 block text-sm">
              Email
            </label>

            <input
              id="auth-email"
              name="email"
              required
              type="email"
              autoComplete="email"
              placeholder="Email address"
              className="w-full border border-white/40 bg-black p-4 text-sm outline-none focus:border-white"
            />

          </div>

          <div>

            <label htmlFor="auth-password" className="mb-2 block text-sm">
              Password
            </label>

            <div className="relative">

              <input
                id="auth-password"
                name="password"
                required
                minLength={register ? 8 : undefined}
                autoComplete={register ? "new-password" : "current-password"}
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                className="w-full border border-white/40 bg-black p-4 pr-12 text-sm outline-none focus:border-white"
              />

              <button
                type="button"
                aria-label="Toggle password visibility"
                className="absolute right-4 top-4"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
              </button>

            </div>

            {register && (
              <p className="mt-2 text-xs text-white/50">
                Use at least 8 characters.
              </p>
            )}

          </div>

          <button
            type="submit"
            className="w-full bg-[#f5f3ed] py-4 text-sm uppercase tracking-widest text-black hover:bg-white"
          >
            {register ? "Create account" : "Sign in"}
          </button>

          {message && (
            <p role="status" className="text-sm leading-6 text-white/70">
              {message}
            </p>
          )}

        </form>

        <div className="mt-8 text-center text-xs">

          <span className="text-white/60">
            {register
              ? "Already have an account? "
              : "New to thirtyone? "}
          </span>

          <button onClick={changeMode} className="underline">
            {register ? "Sign in" : "Register"}
          </button>

        </div>

      </div>

    </div>
  );
}