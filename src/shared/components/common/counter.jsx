"use client"

import { useState } from "react";
import Button from "../ui/button/page";

export default function Counter() {
  const [count, setCount] = useState(0);

  const handleCount = () => {
    setCount((prev) => prev + 1)
  }
    return (
        <>
            <span>{count}</span>
            <Button onClick={handleCount} value="+1"/>
        </>
    )
}