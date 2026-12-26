import { use } from "react";
import { ThemeContext } from "./ThemeContext";

const ThemeChnage = () => {
  const { setTheme } = use(ThemeContext);
  return (
    <div>
      <h3>Chnage Theme</h3>
      <select onChange={(e) => setTheme(e.target.value)}>
        <option value="Light">Light</option>
        <option value="Dark">Dark</option>
        <option value="System">System</option>
      </select>
    </div>
  );
};

export default ThemeChnage;
