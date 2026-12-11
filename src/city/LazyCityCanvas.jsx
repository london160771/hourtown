import { lazy, Suspense } from "react";

const CityCanvas = lazy(() => import("./CityCanvas.jsx"));

export default function LazyCityCanvas(props) {
  return (
    <Suspense fallback={null}>
      <CityCanvas {...props} />
    </Suspense>
  );
}
