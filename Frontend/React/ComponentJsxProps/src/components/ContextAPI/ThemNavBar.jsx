import { use } from "react";
import { ThemeContext } from "./ThemeContext";

const ThemNavBar = () => {
  const { theme } = use(ThemeContext);
  return (
    <div>
      <p>{theme}</p>
    </div>
  );
};

export default ThemNavBar;
