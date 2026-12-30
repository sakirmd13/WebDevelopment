import { useState } from "react";

function useLoading() {
  const [loading, setLoding] = useState(true);
  const startLoading = () => setLoding(true);
  const stopLoading = () => setLoding(false);
  return {
    loading,
    startLoading,
    stopLoading,
  };
}
export default useLoading;
