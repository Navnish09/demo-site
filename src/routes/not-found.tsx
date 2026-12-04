import { data } from "react-router";

// Splat route: real 404 status, rendered by the root ErrorBoundary.
export const clientLoader = () => {
  throw data(null, { status: 404 });
};

export default function NotFound() {
  return null;
}
