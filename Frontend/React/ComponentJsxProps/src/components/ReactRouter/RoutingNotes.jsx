
/*
============================================================
                  REACT ROUTER DOM
               COMPLETE LEARNING NOTES
============================================================

TOPICS COVERED:
01. Introduction to Routing
02. What is Routing?
03. Why do we need Routing?
04. Traditional Routing vs React Routing
05. Manual Routing in React
06. Problems with Manual Routing
07. React Router DOM Introduction
08. Installation
09. BrowserRouter
10. Routes
11. Route
12. Path and Element Props
13. Link Component
14. NavLink Component
15. Difference between Link and NavLink
16. Nested Routing
17. Parent Route and Child Route
18. Outlet Component
19. Index Route
20. Dynamic Routing
21. useParams Hook
22. useNavigate Hook
23. useLocation Hook
24. useSearchParams Hook
25. Navigate Component
26. 404 Not Found Page
27. Protected Routes (Introduction)
28. Common Errors
29. Best Practices
30. Practice Projects


============================================================
01. INTRODUCTION TO ROUTING
============================================================

Definition:
Routing is the process of navigating from one page or
component to another based on the URL.

Simple Example:
Imagine ek website hai jisme 3 pages hain:

1. Home Page
2. Product Page
3. About Us Page

Jab user Home par click karega, Home Page open hoga.
Jab user Product par click karega, Product Page open hoga.
Jab user About Us par click karega, About Us Page open hoga.

Isi process ko Routing kehte hain.

Real Life Example:
Ek school mein alag-alag rooms hain:

Room 1 = Home
Room 2 = Product
Room 3 = About Us

Har room ka apna address hai.
Isi tarah website ke har route ka apna URL hota hai.

Examples:

https://example.com/
https://example.com/product-page
https://example.com/about-us


============================================================
02. WHAT IS URL?
============================================================

Full Form:
URL = Uniform Resource Locator

Definition:
URL ek web address hota hai jo internet par kisi
particular resource ya page ki location batata hai.

Example:

https://www.example.com/product-page

Is URL ke parts:

https://       = Protocol
www            = Subdomain
example.com    = Domain Name
/product-page  = Path

Important:
URL browser ke address bar mein dikhai deta hai.


============================================================
03. WHY DO WE NEED ROUTING?
============================================================

Maan lo hum ek E-commerce website bana rahe hain.

Website mein multiple pages hain:

1. Home
2. Products
3. Product Details
4. About Us
5. Contact Us
6. Login
7. Signup
8. Cart
9. Profile

Ab user ko ek page se dusre page par navigate karna hai.

Routing ki help se hum URL ke according
particular component display kar sakte hain.

Benefits:

1. Multiple URLs manage kar sakte hain.
2. Different components display kar sakte hain.
3. Browser Back aur Forward navigation support.
4. Direct URL access support.
5. Nested layouts create kar sakte hain.
6. Dynamic routes create kar sakte hain.
7. Single Page Application navigation manage kar sakte hain.


============================================================
04. TRADITIONAL ROUTING VS REACT ROUTING
============================================================

Traditional Routing:

Traditional multi-page website mein ek page se dusre page
par navigate karne ke liye browser generally server se
naya HTML document request karta hai.

Example:

Home.html
Product.html
About.html

Navigation par browser naya document load kar sakta hai.

React Routing:

React application mein React Router URL ke according
matching React component render karta hai.

Ismein normal client-side navigation ke dauran
full document reload nahi hota.

Difference:

Traditional Routing:
1. Multiple HTML documents ho sakte hain.
2. Navigation par full page request ho sakti hai.

React Routing:
1. React components ke through pages manage hote hain.
2. Client-side navigation hoti hai.
3. Matching component render hota hai.


IMPORTANT:
React Router use karne ka matlab ye nahi hai ki
kabhi bhi page reload nahi hoga.

Direct URL reload ke liye server configuration bhi
sahi honi chahiye.


============================================================
05. MANUAL ROUTING IN REACT
============================================================

Definition:

Jab hum useState aur conditional rendering ki help se
different components ko manually switch karte hain,
use Manual Routing keh sakte hain.

Example:

import { useState } from "react";

import HomeComponent from "./HomeComponent";
import ProductComponent from "./ProductComponent";
import AboutUsComponent from "./AboutUsComponent";

const Routing = () => {

  const [page, setPage] = useState("home");

  return (
    <div>

      <ul>
        <li onClick={() => setPage("home")}>Home</li>

        <li onClick={() => setPage("productPage")}>
          Product Page
        </li>

        <li onClick={() => setPage("aboutus")}>
          About Us
        </li>
      </ul>

      {page === "home" && <HomeComponent />}
      {page === "productPage" && <ProductComponent />}
      {page === "aboutus" && <AboutUsComponent />}

    </div>
  );
};

export default Routing;


How does it work?

Step 1:
useState se page naam ka state variable create kiya.

Step 2:
Initially page ki value "home" rakhi.

Step 3:
User Home par click karta hai toh setPage("home") execute hota hai.

Step 4:
React state update karta hai.

Step 5:
Conditional rendering ke through matching component render hota hai.


PROBLEMS WITH MANUAL ROUTING:

Problem 1: URL Change Problem

setPage() sirf React state change karta hai.
Browser ka URL change nahi karta.

Problem 2: Reload Problem

Browser reload hone par component dobara execute hota hai.
useState("home") initial value set karta hai.
Isliye Home component dobara render ho sakta hai.

Problem 3: Browser Navigation

Browser ke Back aur Forward buttons ke saath
manually selected page ki state automatically synchronize nahi hoti.

Problem 4: Scalability

Bahut saare pages hone par manually state aur
conditional rendering manage karna difficult ho sakta hai.

SOLUTION:
React Router DOM


============================================================
06. WHAT IS REACT ROUTER DOM?
============================================================

Definition:

React Router DOM ek routing library hai jo React
applications mein browser-based navigation manage karti hai.

Iski help se hum:

1. URL change kar sakte hain.
2. URL ke according components render kar sakte hain.
3. Nested Routing implement kar sakte hain.
4. Dynamic Routing implement kar sakte hain.
5. Browser Back aur Forward support kar sakte hain.
6. Programmatically navigate kar sakte hain.
7. URL parameters read kar sakte hain.

Official Website:
https://reactrouter.com/


============================================================
07. INSTALLATION
============================================================

Step 1:
VS Code mein apna React project open karo.

Step 2:
Terminal open karo.

Step 3:
Installation command run karo:

npm install react-router-dom

Step 4:
Installation complete hone ke baad
React Router DOM ke components aur hooks import kar sakte hain.

Example:

import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  NavLink,
  Outlet
} from "react-router-dom";


NOTE:
React Router ke latest versions mein kuch APIs aur
imports version ke according differ kar sakte hain.
Apne installed version ki documentation check karo.


============================================================
08. BROWSERROUTER
============================================================

Definition:

BrowserRouter ek router component hai jo browser ki
History API ka use karke client-side routing enable karta hai.

Syntax:

import { BrowserRouter } from "react-router-dom";

<BrowserRouter>
  <App />
</BrowserRouter>

Example: App.jsx

import { BrowserRouter } from "react-router-dom";
import ReactRoutingDOM from "./ReactRoutingDOM";

const App = () => {
  return (
    <BrowserRouter>
      <ReactRoutingDOM />
    </BrowserRouter>
  );
};

export default App;


BrowserRouter ka kaam:

1. Browser URL ko track karna.
2. Navigation history manage karna.
3. React Router ko routing context provide karna.
4. URL change hone par matching route update karna.


IMPORTANT:
BrowserRouter ko generally application mein ek baar
root level par wrap karna chahiye.

Agar already App.jsx mein BrowserRouter laga hai,
toh kisi child component mein dobara BrowserRouter mat lagao.


============================================================
09. ROUTES COMPONENT
============================================================

Definition:

Routes component ke andar hum apne saare Route components
define karte hain.

Syntax:

<Routes>
  <Route path="/" element={<HomeComponent />} />
  <Route path="/about" element={<AboutComponent />} />
</Routes>

Example:

import { Routes, Route } from "react-router-dom";

const ReactRoutingDOM = () => {
  return (
    <Routes>
      <Route path="/" element={<HomeComponent />} />
      <Route path="/about" element={<AboutComponent />} />
    </Routes>
  );
};

Routes ka kaam:

URL ke according matching Route select karna.
Matching route ka element render karna.


============================================================
10. ROUTE COMPONENT
============================================================

Definition:

Route component ek particular URL path ko
kisi React component ke saath connect karta hai.

Syntax:

<Route
  path="/about"
  element={<AboutUsComponent />}
/>

Route ke important props:

1. path
2. element

PATH:

path batata hai ki kis URL par route match hona chahiye.

Example:

path="/about-us"

ELEMENT:

element batata hai ki matching URL par
kaunsa React component render hoga.

Example:

element={<AboutUsComponent />}


COMPLETE EXAMPLE:

<Routes>
  <Route path="/" element={<HomeComponent />} />
  <Route path="/products" element={<ProductComponent />} />
  <Route path="/about" element={<AboutUsComponent />} />
</Routes>


============================================================
11. LINK COMPONENT
============================================================

Definition:

Link component ka use ek route se dusre route par
navigate karne ke liye hota hai.

Import:

import { Link } from "react-router-dom";

Syntax:

<Link to="/about-us">About Us</Link>

Example:

<ul>
  <li>
    <Link to="/">Home</Link>
  </li>

  <li>
    <Link to="/product-page">Product Page</Link>
  </li>

  <li>
    <Link to="/about-us">About Us</Link>
  </li>
</ul>

Link ka kaam:

1. URL change karna.
2. Client-side navigation provide karna.
3. Normal navigation mein full document reload avoid karna.


IMPORTANT:

HTML ke <a> tag ki jagah React Router navigation ke liye
Link use karte hain.

Example:

<a href="/about-us">About Us</a>

Ye normal browser navigation trigger kar sakta hai.

<Link to="/about-us">About Us</Link>

Ye React Router ki client-side navigation use karta hai.


============================================================
12. NAVLINK COMPONENT
============================================================

Definition:

NavLink bhi Link ki tarah navigation ke liye use hota hai.
Lekin ye active route ko identify karne ki facility bhi deta hai.

Import:

import { NavLink } from "react-router-dom";

Syntax:

<NavLink to="/">Home</NavLink>

Example:

<ul>
  <li>
    <NavLink to="/">Home</NavLink>
  </li>

  <li>
    <NavLink to="/product-page">Products</NavLink>
  </li>

  <li>
    <NavLink to="/about-us">About Us</NavLink>
  </li>
</ul>


ACTIVE CLASS:

NavLink active route par automatically "active" class
provide kar sakta hai.

Example:

<NavLink
  to="/about-us"
  className={({ isActive }) =>
    isActive ? "active-link" : "normal-link"
  }
>
  About Us
</NavLink>


CSS:

.active-link {
  color: red;
  font-weight: bold;
}

.normal-link {
  color: black;
}


IMPORTANT:

Root path "/" ko match karte waqt NavLink generally
root route ko exact match karta hai.
isActive aur end prop ka behaviour samajhna important hai.


============================================================
13. DIFFERENCE BETWEEN LINK AND NAVLINK
============================================================

LINK:

1. Navigation ke liye use hota hai.
2. Active route styling automatically provide nahi karta.
3. Simple navigation ke liye useful hai.

NAVLINK:

1. Navigation ke liye use hota hai.
2. Active route identify kar sakta hai.
3. Active navigation styling ke liye useful hai.

Example:

<Link to="/products">Products</Link>

<NavLink to="/products">Products</NavLink>

USE CASE:

Navbar, Sidebar aur Navigation menu mein NavLink useful hai.
Normal navigation ke liye Link useful hai.


============================================================
14. NESTED ROUTING
============================================================

Definition:

Jab ek Parent Route ke andar multiple Child Routes
define karte hain, use Nested Routing kehte hain.

Simple Example:

E-commerce Website:

Parent Component = Dashboard

Child Components:
1. Profile
2. Orders
3. Settings

Dashboard ka common layout har child route par visible rahega.
Child component apni jagah par render hoga.

Nested Routing ka structure:

BrowserRouter
     |
   Routes
     |
   Route (Parent)
     |
     |------ Route (Home)
     |
     |------ Route (Products)
     |
     |------ Route (About Us)


EXAMPLE:

<Routes>
  <Route path="/" element={<NavBarComponent />}>

    <Route index element={<HomeComponent />} />

    <Route
      path="product-page"
      element={<ProductComponent />}
    />

    <Route
      path="about-us"
      element={<AboutUsComponent />}
    />

  </Route>
</Routes>


============================================================
15. PARENT ROUTE AND CHILD ROUTE
============================================================

PARENT ROUTE:

Parent Route common layout ya common component provide karta hai.

Example:

<Route path="/" element={<NavBarComponent />}>

Yahan NavBarComponent Parent Component hai.

CHILD ROUTE:

Child Route Parent Route ke andar define hota hai.

Example:

<Route index element={<HomeComponent />} />

<Route path="product-page" element={<ProductComponent />} />

<Route path="about-us" element={<AboutUsComponent />} />


FINAL URL:

/               = Home
/product-page   = Product
/about-us       = About Us

Parent component child routes ke saath render hota rahega,
agar child route matching ho aur Outlet present ho.


============================================================
16. OUTLET COMPONENT
============================================================

Definition:

Outlet ek placeholder hai jahan matching Child Route ka
component render hota hai.

Import:

import { Outlet } from "react-router-dom";

Syntax:

<Outlet />

Example: NavBarComponent.jsx

import { NavLink, Outlet } from "react-router-dom";

const NavBarComponent = () => {
  return (
    <>
      <nav>
        <NavLink to="/">Home</NavLink>
        <NavLink to="/product-page">Products</NavLink>
        <NavLink to="/about-us">About Us</NavLink>
      </nav>

      <Outlet />
    </>
  );
};

export default NavBarComponent;


OUTLET KA WORKING:

Step 1:
Parent Component render hota hai.

Step 2:
Parent component ke andar Outlet hota hai.

Step 3:
User kisi Child Route par navigate karta hai.

Step 4:
React Router matching Child Component ko Outlet ki
position par render karta hai.


IMPORTANT:

Outlet khud navigation nahi karta.
Navigation ke liye Link, NavLink ya useNavigate use hota hai.

Outlet sirf Child Route ko render karne ki jagah provide karta hai.


============================================================
17. INDEX ROUTE
============================================================

Definition:

Index Route Parent Route ka default Child Route hota hai.

Syntax:

<Route index element={<HomeComponent />} />

Example:

<Routes>
  <Route path="/" element={<NavBarComponent />}>

    <Route index element={<HomeComponent />} />

    <Route path="products" element={<ProductComponent />} />

  </Route>
</Routes>

Working:

URL "/" hone par HomeComponent render hoga.
URL "/products" hone par ProductComponent render hoga.

IMPORTANT:

Index Route ka apna path nahi hota.
Ye Parent Route ke URL par render hota hai.

Difference:

<Route index element={<HomeComponent />} />

AND

<Route path="" element={<HomeComponent />} />

Index route parent ka default child route define karne
ka recommended tarika hai.


============================================================
18. DYNAMIC ROUTING
============================================================

Definition:

Dynamic Routing mein URL ka kuch part fixed nahi hota.
Uski jagah dynamic value hoti hai.

Example:

/products/1
/products/2
/products/3

Har product ke liye alag route likhne ki zaroorat nahi hoti.

Syntax:

<Route path="/products/:id" element={<ProductDetails />} />

Yahan :id ek dynamic route parameter hai.

Examples:

/products/101
/products/102
/products/103

Teeno URLs same ProductDetails component render kar sakte hain.

USE CASE:

1. Product Details
2. User Profile
3. Blog Details
4. Course Details
5. Category Details


============================================================
19. useParams HOOK
============================================================

Definition:

useParams ek React Router hook hai jo URL ke dynamic
parameters ko read karne ke liye use hota hai.

Import:

import { useParams } from "react-router-dom";

Route:

<Route path="/products/:id" element={<ProductDetails />} />

Component:

import { useParams } from "react-router-dom";

const ProductDetails = () => {

  const { id } = useParams();

  return (
    <div>
      <h1>Product ID: {id}</h1>
    </div>
  );
};

export default ProductDetails;


WORKING:

URL = /products/101

const { id } = useParams();

Output:
id = "101"

IMPORTANT:

useParams se milne wali URL parameter values strings hoti hain.
Agar number ki tarah use karna hai toh conversion kar sakte hain.

Example:

const productId = Number(id);


============================================================
20. useNavigate HOOK
============================================================

Definition:

useNavigate ek React Router hook hai jo programmatically
ek route se dusre route par navigate karne ke liye use hota hai.

Import:

import { useNavigate } from "react-router-dom";

Syntax:

const navigate = useNavigate();

Example:

const LoginComponent = () => {

  const navigate = useNavigate();

  const handleLogin = () => {
    // Login successful hone par Home page par navigate karenge.
    navigate("/");
  };

  return (
    <button onClick={handleLogin}>
      Login
    </button>
  );
};

OTHER EXAMPLES:

navigate("/about-us");

navigate("/product-page");

navigate(-1);  // Previous history entry

navigate(1);   // Next history entry


REPLACE OPTION:

navigate("/login", { replace: true });

replace: true current history entry ko replace karta hai,
jisse current entry ko Back button se revisit nahi kiya ja sakta.

USE CASE:

1. Login ke baad redirect.
2. Form submission ke baad redirect.
3. Logout ke baad login page.
4. Button click par navigation.


============================================================
21. useLocation HOOK
============================================================

Definition:

useLocation ek React Router hook hai jo current URL
ki location information provide karta hai.

Import:

import { useLocation } from "react-router-dom";

Example:

const LocationComponent = () => {

  const location = useLocation();

  return (
    <div>
      <h2>Current Path: {location.pathname}</h2>
      <h2>Search: {location.search}</h2>
      <h2>Hash: {location.hash}</h2>
    </div>
  );
};

IMPORTANT PROPERTIES:

location.pathname
Current URL ka pathname provide karta hai.

location.search
URL ka query string provide karta hai.

location.hash
URL ka hash part provide karta hai.

location.state
Navigation ke through pass kiya gaya state provide kar sakta hai.


EXAMPLE:

URL:
https://example.com/products?page=2#details

pathname = "/products"
search   = "?page=2"
hash     = "#details"


============================================================
22. useSearchParams HOOK
============================================================

Definition:

useSearchParams URL ke query parameters ko read aur
update karne ke liye use hota hai.

Import:

import { useSearchParams } from "react-router-dom";

Example:

const ProductComponent = () => {

  const [searchParams, setSearchParams] = useSearchParams();

  const page = searchParams.get("page");

  return (
    <div>
      <h2>Current Page: {page}</h2>

      <button
        onClick={() => setSearchParams({ page: "2" })}
      >
        Go to Page 2
      </button>
    </div>
  );
};

URL:

/products?page=2

searchParams.get("page")

Output:
"2"

USE CASE:

1. Search filters
2. Pagination
3. Sorting
4. Search keywords
5. Category filters


============================================================
23. NAVIGATE COMPONENT
============================================================

Definition:

Navigate component ka use declarative navigation ya
redirect ke liye hota hai.

Import:

import { Navigate } from "react-router-dom";

Syntax:

<Navigate to="/login" replace />

Example:

const ProtectedRoute = ({ isAuthenticated, children }) => {

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return children;
};

WORKING:

Agar user authenticated nahi hai,
toh usko Login page par redirect karenge.

IMPORTANT:

Navigate component aur useNavigate hook mein difference:

Navigate = Component ke through navigation.
useNavigate = Function ke through navigation.


============================================================
24. 404 NOT FOUND PAGE
============================================================

Definition:

Jab user aisa URL enter karta hai jo application mein
available nahi hai, toh 404 Not Found page display karte hain.

Syntax:

<Route path="*" element={<NotFoundComponent />} />

Example:

<Routes>

  <Route path="/" element={<HomeComponent />} />

  <Route path="/about" element={<AboutUsComponent />} />

  <Route path="*" element={<NotFoundComponent />} />

</Routes>

path="*" unmatched routes ko catch karta hai.

IMPORTANT:

Wildcard route ko application ke routing structure mein
sahi jagah define karna chahiye.


============================================================
25. PROTECTED ROUTES
============================================================

Definition:

Protected Route ek aisa route hota hai jise access karne
se pehle authentication ya authorization check kiya jata hai.

Example:

Login page = Public Route
Dashboard  = Protected Route
Profile    = Protected Route

Basic Example:

import { Navigate } from "react-router-dom";

const ProtectedRoute = ({ children }) => {

  const isAuthenticated = true;

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return children;
};

Usage:

<Route
  path="/dashboard"
  element={
    <ProtectedRoute>
      <DashboardComponent />
    </ProtectedRoute>
  }
/>

IMPORTANT:

Ye sirf frontend navigation protection ka example hai.
Real application mein backend par bhi authentication
aur authorization validate karna zaroori hai.

Frontend route protection backend security ka replacement nahi hai.


============================================================
26. COMMON ERRORS IN REACT ROUTER DOM
============================================================

ERROR 1:
useNavigate may be used only in the context of a Router.

REASON:
BrowserRouter ke bahar useNavigate use kiya gaya hai.

SOLUTION:
Component ko BrowserRouter ke andar render karo.


ERROR 2:
You cannot render a <Router> inside another <Router>.

REASON:
Application mein nested BrowserRouter create kar diya.

SOLUTION:
Root level par ek hi BrowserRouter rakho.


ERROR 3:
Child component render nahi ho raha.

POSSIBLE REASONS:
1. Parent component mein Outlet missing hai.
2. Child route ka path incorrect hai.
3. URL match nahi ho raha.
4. Routes ka nesting incorrect hai.


ERROR 4:
Link click karne par navigation nahi ho raha.

POSSIBLE REASONS:
1. Link ka to prop incorrect hai.
2. BrowserRouter missing hai.
3. Route define nahi kiya gaya.


ERROR 5:
Direct URL reload karne par 404 aa raha hai.

REASON:
Production server requested route ke liye index.html
serve nahi kar raha.

SOLUTION:
Hosting platform par SPA fallback configuration set karo.


ERROR 6:
Home route aur child route mein confusion.

SOLUTION:

Parent route:
<Route path="/" element={<NavBarComponent />}>

Default child:
<Route index element={<HomeComponent />} />


============================================================
27. BEST PRACTICES
============================================================

1. BrowserRouter ko root level par rakho.

2. Routes ke andar Route define karo.

3. Navigation ke liye Link ya NavLink use karo.

4. Active navigation ke liye NavLink use karo.

5. Nested Routing mein Outlet use karo.

6. Default child page ke liye index route use karo.

7. Dynamic URL values ke liye useParams use karo.

8. Programmatic navigation ke liye useNavigate use karo.

9. Current URL information ke liye useLocation use karo.

10. Query parameters ke liye useSearchParams use karo.

11. Unknown URLs ke liye 404 page create karo.

12. Authentication aur authorization backend par bhi validate karo.

13. Production deployment mein SPA fallback configure karo.

14. Route paths ko consistent naming convention mein rakho.

15. Unnecessary full page reload avoid karo.


============================================================
28. ROUTING COMPONENTS AND HOOKS REVISION
============================================================

COMPONENTS:

BrowserRouter = Browser-based routing enable karta hai.

Routes = Matching routes select karta hai.

Route = URL aur component connect karta hai.

Link = Navigation provide karta hai.

NavLink = Navigation + active route information.

Outlet = Child Route render karta hai.

Navigate = Declarative redirect.


HOOKS:

useNavigate = Programmatic navigation.

useParams = Dynamic URL parameters read karta hai.

useLocation = Current URL location information deta hai.

useSearchParams = Query parameters read/update karta hai.


============================================================
29. PRACTICE PROJECTS
============================================================

PROJECT 1: BASIC MULTI-PAGE WEBSITE

Required Pages:
1. Home
2. About
3. Contact

Concepts:
BrowserRouter, Routes, Route, Link


PROJECT 2: E-COMMERCE WEBSITE

Required Pages:
1. Home
2. Products
3. Product Details
4. Cart
5. About

Concepts:
Link, NavLink, useParams, useNavigate


PROJECT 3: ADMIN DASHBOARD

Required Pages:
1. Dashboard
2. Profile
3. Users
4. Settings

Concepts:
Nested Routing, Parent Route, Child Route, Outlet


PROJECT 4: STUDENT MANAGEMENT SYSTEM

Required Pages:
1. Home
2. Students
3. Student Details
4. Add Student
5. Edit Student

Concepts:
Dynamic Routing, useParams, useNavigate


PROJECT 5: AUTHENTICATION SYSTEM

Required Pages:
1. Login
2. Signup
3. Dashboard
4. Profile

Concepts:
Protected Routes, Navigate, useNavigate


============================================================
30. FINAL REVISION - ROUTING FLOW
============================================================

Step 1: Install React Router DOM.

Step 2: BrowserRouter ko App.jsx mein wrap karo.

Step 3: Routes component import karo.

Step 4: Route components define karo.

Step 5: Har Route mein path aur element set karo.

Step 6: Link ya NavLink se navigation implement karo.

Step 7: Nested Routing ke liye Parent aur Child Routes banao.

Step 8: Parent Component mein Outlet add karo.

Step 9: Dynamic Routing ke liye URL parameters use karo.

Step 10: Hooks se navigation aur URL information manage karo.

Step 11: 404 aur Protected Routes implement karo.

Step 12: Complete application test karo.


============================================================
                    END OF NOTES
============================================================

*/
