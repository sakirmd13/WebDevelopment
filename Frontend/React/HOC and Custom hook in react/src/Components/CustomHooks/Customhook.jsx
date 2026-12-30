import useLoading from "../../Hook/useLoading";
import withAuth from "../../utils/withAuth";
function Customhook ()  {
  const { loading, startLoading, stopLoading } = useLoading();

  return (
    <div>
      <h1>Custom Hook: useLoading</h1>
      <p aria-live="polite">{loading ? "Loading..." : "Content loaded."}</p>
      <button onClick={loading ? stopLoading : startLoading}>
        {loading ? "Finish loading" : "Start loading"}
      </button>
    </div>
  );
};

export const AuthCustomhook = withAuth(Customhook);