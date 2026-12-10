"use client";

import { useEffect } from "react";
import { useAuth } from "@/store/auth";

export default function AuthBootstrap() {
  const refresh = useAuth((s) => s.refresh);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  return null;
}