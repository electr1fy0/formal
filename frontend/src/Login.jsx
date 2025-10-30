import { useState } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowRight01Icon } from "@hugeicons/core-free-icons";
import "./Login.css";
import { useNavigate } from "react-router-dom";

function Login() {
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    console.log("submitted:", { name });
    const data = {
      username: name,
      password: password,
    };

    const res = await fetch("http://localhost:8082/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },

      body: JSON.stringify(data),
    });

    if (res.ok) {
      const result = await res.json();
      navigate("/protected");
      console.log(result);
    } else {
      console.log("login failed");
    }
  }

  return (
    <>
      <div className="px-4">
        <form
          className="md:max-w-1/2 mx-auto pt-8 py-4 px-8  border-neutral-200  text-black border m-2 rounded-md  "
          onSubmit={handleSubmit}
        >
          <h1 className="text-3xl font-semibold my-2 text-neutral-800">
            Login Details
          </h1>

          <h2 className="text-sm font-medium  text-neutral-800">
            Please provide your login details.
          </h2>

          <hr className="border-neutral-200 my-3" />

          <div className="my-6">
            <label htmlFor="name" className="required">
              Username
            </label>
            <div className="text-sm text-neutral-400 text-light pt-1.5 pb-2">
              Your username.
            </div>
            <input
              type="text"
              placeholder="electr1fy0"
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className="border border-neutral-200 text-sm font-medium shadow-neutral-100 shadow-sm bg-neutral-50 w-full py-2 px-2 rounded-md"
            />
          </div>
          <div className="my-6">
            <label htmlFor="password" className="required">
              Password
            </label>
            <div className="text-sm text-neutral-400 text-light pt-1.5 pb-2">
              Your secret password.
            </div>
            <input
              type="password"
              placeholder="meowforever"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="border border-neutral-200 text-sm font-medium shadow-neutral-100 shadow-sm bg-neutral-50 w-full py-2 px-2 rounded-md"
            ></input>
          </div>

          <div className="flex items-center justify-end">
            <button
              type="submit"
              className="mt-6 mb-4 bg-blue-500 flex pl-4 items-center gap-2 hover:bg-blue-600 rounded-md pr-2 py-2 text-sm text-white"
            >
              Login
              <HugeiconsIcon
                icon={ArrowRight01Icon}
                size={18}
                color="white"
              />{" "}
            </button>
          </div>
        </form>
      </div>
    </>
  );
}

export default Login;
