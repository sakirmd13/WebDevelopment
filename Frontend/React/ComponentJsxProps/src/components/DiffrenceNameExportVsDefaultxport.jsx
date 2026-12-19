const DiffrenceNameExportVsDefaultxport = () => {
  return (
    // Ye component named aur default export ke difference ko HTML table mein dikhata hai.
    // border, cellPadding aur cellSpacing attributes table ke HTML appearance ko directly control karte hain.
    <div>
      <h1>Name Export Vs Default Export</h1>

      <table border="1" cellPadding="10" cellSpacing="0">
        <thead>
          <tr>
            <th>Feature</th>
            <th>Named Export</th>
            <th>Default Export</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>
              <strong>Kitne Export?</strong>
            </td>
            <td>
              Ek file se <strong>multiple (kai saare)</strong> export kar sakte
              hain.
            </td>
            <td>
              Ek file se sirf <strong>ek hi</strong> default export kar sakte
              hain.
            </td>
          </tr>
          <tr>
            <td>
              <strong>Export Syntax</strong>
            </td>
            <td>
              <code>export const name = "Sakir";</code>
            </td>
            <td>
              <code>export default App;</code>
            </td>
          </tr>
          <tr>
            <td>
              <strong>Import Syntax</strong>
            </td>
            <td>
              Curly braces <code>{`{ }`}</code> zaroori hain: <br />
              <code>{`import { name } from './file';`}</code>
            </td>
            <td>
              Curly braces nahi lagte: <br />
              <code>import App from './file';</code>
            </td>
          </tr>
          <tr>
            <td>
              <strong>Naam (Naming)</strong>
            </td>
            <td>
              Exact naam likhna padta hai. Naam badalne ke liye <code>as</code>{" "}
              use hota hai: <br />
              <code>{`import { name as userName } from './file';`}</code>
            </td>
            <td>
              Bina <code>as</code> ke direct koi bhi naam rakh sakte hain:{" "}
              <br />
              <code>import MyCustomApp from './file';</code>
            </td>
          </tr>
        </tbody>
      </table>

      <h3>
        <code>as</code> Keyword Example (Renaming):
      </h3>
      <p>
        Agar do alag files se ek hi naam ka function/variable import karna ho,
        toh <code>as</code> use karte hain:
      </p>
      <pre>
        <code>
          {`// File 1: user.js
export const getData = () => "User Data";

// File 2: product.js
export const getData = () => "Product Data";

// App.js (Import karte waqt naam badalna)
import { getData as getUserData } from './user';
import { getData as getProductData } from './product';`}
        </code>
      </pre>
    </div>
  );
};

export default DiffrenceNameExportVsDefaultxport;
