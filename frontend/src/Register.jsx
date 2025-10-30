import "./Login.css";
import { useState } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowRight01Icon } from "@hugeicons/core-free-icons";
import { useNavigate } from "react-router-dom";

const Register = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [job, setJob] = useState("");
  const navigate = useNavigate();
  const [password, setPassword] = useState("");
  const url = "http://localhost:8082/register";

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        username: name,
        email,
        job,
        password,
      }),
    });

    if (res.ok) {
      const data = await res.json();
      console.log(data);
      navigate("/login");
    } else {
      console.log("registration failed");
    }
  };

  return (
    <div className="px-4">
      <form
        onSubmit={handleSubmit}
        className="md:max-w-1/2 mx-auto pt-8 py-4 px-8 border-neutral-200 text-black border m-2 rounded-md"
      >
        <h1 className="text-3xl font-semibold my-2 text-neutral-800">
          Personal Details
        </h1>

        <h2 className="text-sm font-medium text-neutral-800">
          Please provide your personal details.
        </h2>
        <hr className="border-neutral-200 my-3" />

        <div className="my-6">
          <label htmlFor="username">Username</label>
          <div className="text-sm text-neutral-400 text-light pt-1.5 pb-2">
            Your username.
          </div>
          <input
            type="text"
            onChange={(e) => setName(e.target.value)}
            placeholder="electr1fy0"
            value={name}
            className="border border-neutral-200 text-sm font-medium shadow-neutral-100 shadow-sm bg-neutral-50 w-full py-2 px-2 rounded-md"
          />
        </div>

        <div className="my-6">
          <label htmlFor="email">Email</label>
          <div className="text-sm text-neutral-400 text-light pt-1.5 pb-2">
            Your email address.
          </div>
          <input
            type="email"
            onChange={(e) => setEmail(e.target.value)}
            placeholder="me@ayushpandey.xyz"
            value={email}
            className="border border-neutral-200 text-sm font-medium shadow-neutral-100 shadow-sm bg-neutral-50 w-full py-2 px-2 rounded-md"
          />
        </div>

        <div className="my-6">
          <label htmlFor="password">Password</label>
          <div className="text-sm text-neutral-400 text-light pt-1.5 pb-2">
            Choose a strong password.
          </div>
          <input
            type="password"
            onChange={(e) => setPassword(e.target.value)}
            placeholder="meow4ever"
            value={password}
            className="border border-neutral-200 text-sm font-medium shadow-neutral-100 shadow-sm bg-neutral-50 w-full py-2 px-2 rounded-md"
          />
        </div>

        <div className="my-6">
          <label htmlFor="job">Job</label>
          <div className="text-sm text-neutral-400 text-light pt-1.5 pb-2">
            Your occupation.
          </div>
          <input
            type="text"
            onChange={(e) => setJob(e.target.value)}
            placeholder="unemployed"
            value={job}
            className="border border-neutral-200 text-sm font-medium shadow-neutral-100 shadow-sm bg-neutral-50 w-full py-2 px-2 rounded-md"
          />
        </div>
        <div className="flex items-center justify-end">
          <button
            className="mt-6 mb-4 bg-blue-500 flex pl-2 items-center gap-2 hover:bg-blue-600 rounded-md pr-3 py-2 text-sm text-white"
            type="submit"
          >
            <HugeiconsIcon
              icon={ArrowRight01Icon}
              size={18}
              color="white"
            ></HugeiconsIcon>
            Signup
          </button>
        </div>
      </form>
    </div>
  );
};

export default Register;
