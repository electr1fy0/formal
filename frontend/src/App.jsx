import { useState } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowRight01Icon } from "@hugeicons/core-free-icons";

import "./App.css";

function App() {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [job, setJob] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    console.log("submitted:", { email, name });
  }

  return (
    <>
      <div className="">
        <form
          className="md:max-w-1/2 mx-auto py-8 px-8  border-neutral-200  text-black border m-2 rounded-md shadow-sm"
          onSubmit={handleSubmit}
        >
          <h1 className="text-3xl font-semibold my-2 text-neutral-800">
            Personal Details
          </h1>

          <h2 className="text-sm font-medium  text-neutral-800">
            Please provide your personal details.
          </h2>

          <hr className="border-neutral-200 my-3" />
          <div className="my-6">
            <label htmlFor="username" className="required">
              Full name
            </label>
            <div className="text-sm text-neutral-400 text-light pt-1.5 pb-2">
              Your full name.
            </div>
            <input
              type="text"
              placeholder="John Doge"
              id="username"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="border border-neutral-200 text-sm font-medium shadow-neutral-100 shadow-sm bg-neutral-100 w-full py-2 px-2 rounded-md"
            />
          </div>
          <div className="my-6">
            <label htmlFor="email" className="required">
              Email address
            </label>
            <div className="text-sm text-neutral-400 text-light pt-1.5 pb-2">
              Your email address.
            </div>
            <input
              type="email"
              placeholder="me@ayushpandey.xyz"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="border border-neutral-200 text-sm font-medium shadow-neutral-100 shadow-sm bg-neutral-100 w-full py-2 px-2 rounded-md"
            />
          </div>
          <div>
            <label htmlFor="email" className="required">
              Job
            </label>
            <div className="text-sm text-neutral-400 text-light pt-1.5 pb-2">
              Your current employment.
            </div>
            <input
              type="text"
              placeholder="unemployed"
              id="job"
              value={job}
              onChange={(e) => setJob(e.target.value)}
              className="border border-neutral-200 text-sm font-medium shadow-neutral-100 shadow-sm bg-neutral-100 w-full py-2 px-2 rounded-md"
            />
          </div>
          <div className="flex items-center justify-end">
            <button
              type="submit"
              className="my-6 bg-blue-500 flex items-center gap-2 hover:bg-blue-600 rounded-md px-2 py-2 text-sm text-white"
            >
              Submit
              <HugeiconsIcon
                icon={ArrowRight01Icon}
                size={18}
                color="white"
              ></HugeiconsIcon>
            </button>
          </div>
        </form>
      </div>
    </>
  );
}

export default App;
