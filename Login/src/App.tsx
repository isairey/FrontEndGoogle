import React, { useState } from "react";

export default function GoogleLoginClone() {
  const [step, setStep] = useState(1);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleNext = () => {
    if (email.trim()) {
      setStep(2);
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const response = await fetch(
        "http://localhost:8081/api/usuarios/register",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email,
            password,
          }),
        }
      );

      const data = await response.json();

      console.log(data);

      localStorage.setItem("token", data.token);

      alert("Inicio de sesión exitoso");
    } catch (error) {
      console.log(error);
      alert("Error al iniciar sesión");
    }
  };

  return (
    <div className="min-h-screen bg-[#f0f4f9] flex items-center justify-center px-4">
      <div className="w-full max-w-[1040px] bg-white rounded-[28px] shadow-[0_2px_10px_rgba(0,0,0,0.08)] px-6 md:px-12 py-10 flex flex-col md:flex-row gap-12">

        {/* Left */}
        <div className="flex-1">
          <img
            src="https://www.gstatic.com/images/branding/googlelogo/2x/googlelogo_color_92x30dp.png"
            alt="Google"
            className="w-[75px] mb-10"
          />

          <h1 className="text-[48px] leading-[52px] font-normal text-[#1f1f1f] tracking-[-1px]">
            {step === 1
              ? "Inicia sesión"
              : "Te damos la bienvenida"}
          </h1>

          <p className="text-[#444746] text-[16px] mt-5">
            {step === 1
              ? "Usa tu Cuenta de Google"
              : ""}
          </p>

          {step === 2 && (
            <div className="mt-8 inline-flex items-center border border-[#dadce0] rounded-full px-3 py-1.5">
              <div className="w-7 h-7 rounded-full bg-[#5f6368] text-white flex items-center justify-center text-sm font-medium">
                {email.charAt(0).toUpperCase()}
              </div>

              <span className="ml-3 text-[14px] text-[#3c4043]">
                {email}
              </span>

              <svg
                className="ml-3"
                xmlns="http://www.w3.org/2000/svg"
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#5f6368"
                strokeWidth="2"
              >
                <path d="m6 9 6 6 6-6" />
              </svg>
            </div>
          )}
        </div>

        {/* Right */}
        <div className="flex-1">
          <form onSubmit={handleLogin}>

            {/* STEP 1 */}
            {step === 1 && (
              <>
                <div className="relative">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Correo electrónico o teléfono"
                    className="w-full h-[56px] border border-[#dadce0] rounded-md px-4 text-[16px] outline-none focus:border-[#1a73e8] focus:ring-1 focus:ring-[#1a73e8] transition"
                  />
                </div>

                <button
                  type="button"
                  className="mt-3 text-[#0b57d0] text-[14px] font-medium hover:bg-[#f6fafe] px-3 py-2 rounded-full transition"
                >
                  ¿Olvidaste tu correo electrónico?
                </button>

                <p className="mt-10 text-[14px] text-[#5f6368] leading-6">
                  ¿No es tu computadora? Usa el modo Invitado para iniciar
                  sesión de forma privada.
                </p>

                <button
                  type="button"
                  className="mt-2 text-[#0b57d0] text-[14px] font-medium hover:underline"
                >
                  Más información para usar el modo Invitado
                </button>

                <div className="flex items-center justify-between mt-14">
                  <button
                    type="button"
                    className="text-[#0b57d0] text-[14px] font-medium hover:bg-[#f6fafe] px-4 py-2 rounded-full transition"
                  >
                    Crear cuenta
                  </button>

                  <button
                    type="button"
                    onClick={handleNext}
                    className="bg-[#0b57d0] hover:bg-[#0842a0] text-white px-7 py-2.5 rounded-full text-[14px] font-medium transition"
                  >
                    Siguiente
                  </button>
                </div>
              </>
            )}

            {/* STEP 2 */}
            {step === 2 && (
              <>
                <div>
                  <input
                    type="password"
                    placeholder="Ingresa tu contraseña"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full h-[56px] border border-[#dadce0] rounded-md px-4 text-[16px] outline-none focus:border-[#1a73e8] focus:ring-1 focus:ring-[#1a73e8] transition"
                  />
                </div>

                <button
                  type="button"
                  className="mt-3 text-[#0b57d0] text-[14px] font-medium hover:bg-[#f6fafe] px-3 py-2 rounded-full transition"
                >
                  ¿Olvidaste tu contraseña?
                </button>

                <div className="flex items-center justify-between mt-14">
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="text-[#0b57d0] text-[14px] font-medium hover:bg-[#f6fafe] px-4 py-2 rounded-full transition"
                  >
                    Atrás
                  </button>

                  <button
                    type="submit"
                    className="bg-[#0b57d0] hover:bg-[#0842a0] text-white px-7 py-2.5 rounded-full text-[14px] font-medium transition"
                  >
                    Siguiente
                  </button>
                </div>
              </>
            )}
          </form>
        </div>
      </div>
    </div>
  );
}