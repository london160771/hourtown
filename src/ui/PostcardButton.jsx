import { useState } from "react";
import { makePostcard } from "./postcard/makePostcard.js";
import { POSTCARD_TEXT } from "../copy.js";

export default function PostcardButton({ snapshot, summary, month }) {
  const [state, setState] = useState("idle");
  const make = async () => {
    setState("making");
    try {
      await makePostcard({ snapshot, summary, month });
      setState("idle");
    } catch {
      setState("failed");
    }
  };
  return (
    <>
      <button type="button" className="btn" onClick={make} disabled={state === "making"}>
        {state === "making" ? POSTCARD_TEXT.making : POSTCARD_TEXT.button}
      </button>
      {state === "failed" && <p className="tag notice" role="alert">{POSTCARD_TEXT.failed}</p>}
    </>
  );
}
