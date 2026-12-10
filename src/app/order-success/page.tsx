import { Suspense } from "react";
import SuccessContent from "./SuccessContent";

export default function OrderSuccessPage() {
  return (
    <Suspense fallback={null}>
      <SuccessContent />
    </Suspense>
  );
}