"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAdmin } from "@/context/AdminContext";

export default function AdminIndex() {
  const router = useRouter();
  const { isLoggedIn } = useAdmin();

  useEffect(() => {
    if (isLoggedIn) router.replace("/admin/dashboard");
    else router.replace("/admin/login");
  }, [isLoggedIn, router]);

  return null;
}
