
/*
========================================================
       CONTROLLED VS UNCONTROLLED COMPONENT
             WHERE AND WHEN TO USE?
========================================================


1. CONTROLLED COMPONENT KYA HOTA HAI?
--------------------------------------------------------

DEFINITION:

Controlled Component React ka aisa form element hota hai
jiski current value React State ke through control hoti hai.

Simple language mein:

Input ki value ka control React ke paas hota hai.

HOW IT WORKS:

Step 1: useState() se input ki initial value store karte hain.

Step 2: value prop ko React state se connect karte hain.

Step 3: onChange event user ke input ko detect karta hai.

Step 4: setState() input ki value update karta hai.

Step 5: React updated state ko input mein display karta hai.


EXAMPLE:

const [name, setName] = useState("");

<input
  type="text"
  value={name}
  onChange={(e) => setName(e.target.value)}
/>


========================================================
2. CONTROLLED COMPONENT KAHAN USE KARTE HAIN?
========================================================

Real-world projects mein Controlled Component tab use
karte hain jab humein input ki value par React ke
through control chahiye hota hai.

1. LOGIN FORM:

   - Email input manage karna.
   - Password input manage karna.
   - Empty fields check karna.
   - Login button enable/disable karna.

2. SIGNUP / REGISTRATION FORM:

   - Name, email, password manage karna.
   - Password confirmation check karna.
   - Email format validate karna.
   - Password strength check karna.

3. SEARCH BAR:

   - User jo type kar raha hai usko track karna.
   - Search results dynamically filter karna.
   - Search suggestions display karna.

4. LIVE FORM VALIDATION:

   - User ke type karte hi error show karna.
   - Valid aur invalid input identify karna.
   - Error messages dynamically update karna.

5. FILTERING SYSTEM:

   - Product category select karna.
   - Price range filter karna.
   - Product list dynamically update karna.

6. DYNAMIC UI:

   - Checkbox select hone par content show karna.
   - Radio button ke according UI change karna.
   - Dropdown selection ke according data display karna.

7. MULTI-STEP FORMS:

   - Personal information store karna.
   - Next step par data carry karna.
   - Previous step par data preserve karna.


========================================================
3. UNCONTROLLED COMPONENT KYA HOTA HAI?
========================================================

DEFINITION:

Uncontrolled Component React ka aisa form element hota hai
jiski current value React State ke through control nahi hoti.

Simple language mein:

Input ki value DOM khud manage karta hai.

React har typing par state update nahi karta.


HOW IT WORKS:

Step 1: Input field create karte hain.

Step 2: User input mein value enter karta hai.

Step 3: DOM input ki current value manage karta hai.

Step 4: Form submit hone par FormData ya useRef se
        input ki value access karte hain.


EXAMPLE:

<input
  type="text"
  name="name"
/>

function handleSubmit(e) {
  e.preventDefault();

  const formData = new FormData(e.target);

  const data = Object.fromEntries(formData.entries());

  console.log(data);
}


========================================================
4. UNCONTROLLED COMPONENT KAHAN USE KARTE HAIN?
========================================================

Real-world projects mein Uncontrolled Component tab use
kar sakte hain jab humein input ki value sirf zaroorat
padne par read karni ho, har typing par React state
update karne ki zaroorat na ho.

1. SIMPLE CONTACT FORM:

   - Name, email aur message collect karna.
   - Submit hone par FormData se values read karna.
   - Har keystroke par state update karne ki zaroorat nahi.

2. FILE UPLOAD:

   - User se image select karwana.
   - PDF ya document select karwana.
   - File input ki value ko DOM se access karna.
   - File object ko useRef ya event se access karna.

3. SIMPLE FEEDBACK FORM:

   - User se feedback lena.
   - Rating aur comments collect karna.
   - Submit hone par form data read karna.

4. THIRD-PARTY FORM INTEGRATION:

   - Aise external form libraries ya tools ke saath
     kaam karna jo DOM-based input management use karte hain.
   - React Hook Form jaise tools mein uncontrolled
     inputs ka approach commonly use hota hai.

5. LEGACY HTML FORMS:

   - Existing HTML form ko React application mein integrate karna.
   - FormData ke through submitted values collect karna.


========================================================
5. CONTROLLED VS UNCONTROLLED
========================================================

FEATURE              CONTROLLED       UNCONTROLLED

Value Control        React State      DOM
useState             Usually Yes      Not Required
value Prop           Yes              Usually No
onChange             State Update     Not Required
Data Access          React State      FormData / useRef
Live Validation      Easy             Additional Handling
Typing par State     Update Hoty Hai  Update Nahi Hoti
Best For             Dynamic Forms    Simple Forms


========================================================
6. REAL PROJECT EXAMPLES
========================================================

CONTROLLED COMPONENT:

Project: E-commerce Website

Example:

- Product Search Bar
- Product Category Filter
- Price Range Filter
- Login Form
- Signup Form
- Checkout Form
- Address Form
- Payment Method Selection

Reason:

In sabhi cases mein input values ko track karna,
validate karna aur UI ko dynamically update karna
important ho sakta hai.


UNCONTROLLED COMPONENT:

Project: Simple Contact Website

Example:

- Contact Form
- Feedback Form
- Simple Enquiry Form
- File Upload Input

Reason:

Agar humein user ki information sirf form submit
hone par chahiye, toh DOM se FormData ke through
values read kar sakte hain.


========================================================
7. DONO MEIN SE KYA CHOOSE KAREN?
========================================================

CONTROLLED COMPONENT CHOOSE KARO JAB:

- Real-time validation chahiye.
- Input ke according UI update karna ho.
- Input values ko React state mein manage karna ho.
- Form ke data par continuous control chahiye.

UNCONTROLLED COMPONENT CHOOSE KARO JAB:

- Simple form ho.
- Data sirf submit hone par read karna ho.
- Har typing par React state update nahi karni ho.
- DOM ya FormData se values access karna convenient ho.


========================================================
8. IMPORTANT: KYA UNCONTROLLED COMPONENT BETTER HAI?
========================================================

Nahi.

Controlled aur Uncontrolled mein koi ek universally
better nahi hai.

Dono ke apne use cases hain.

Project ki requirement ke according approach select karte hain.

NOTE:

React Hook Form jaise libraries uncontrolled inputs
aur refs ka use karke form handling ko efficient bana
sakte hain. Ye library ke implementation aur configuration
par depend karta hai.


========================================================
FINAL CONCLUSION
========================================================

CONTROLLED COMPONENT:

React input ki value ko control karta hai.

Use when:
Real-time validation, dynamic UI, search, filters,
login, signup aur complex forms.


UNCONTROLLED COMPONENT:

DOM input ki value ko control karta hai.

Use when:
Simple forms, submit-time data collection,
file inputs aur DOM-based form handling.


REMEMBER:

Controlled = React State controls the input.

Uncontrolled = DOM controls the input.

Dono React mein valid form-handling approaches hain.

======================================================
VALUE vs DEFAULTVALUE
======================================================

1. value KYA HOTA HAI?
value ka use Controlled Component mein hota hai.

Jab hum input ke andar value={state} lagate hain,
tab input ki value React State se control hoti hai.

Example:
const [name, setName] = useState("Sakir");

<input
  type="text"
  value={name}
  onChange={(e) => setName(e.target.value)}
/>

Yahan:
value={name} input ko React State ki current value deta hai.
onChange input mein change hone par State update karta hai.

Flow:
User Input -> onChange -> setName() -> State Update -> UI Update

IMPORTANT:
Controlled input mein value ke saath onChange bhi dena chahiye.
Sirf value dene par input read-only ho sakta hai.


======================================================
2. defaultValue KYA HOTA HAI?
======================================================

defaultValue ka use Uncontrolled Component mein hota hai.

Iska kaam input ko starting ya initial value dena hai.
Iske baad input ki current value DOM manage karta hai.

Example:

<input
  type="text"
  name="name"
  defaultValue="Sakir"
/>

Yahan:
Input shuru mein Sakir show karega.
User is value ko change kar sakta hai.
React State har keystroke ko control nahi karti.

Current value ko FormData ya useRef se read kar sakte hain.


======================================================
3. VALUE vs DEFAULTVALUE DIFFERENCE
======================================================

value:
- Controlled Component mein use hota hai.
- React State input ki current value control karti hai.
- value update karne ke liye onChange ke through State update karte hain.

defaultValue:
- Uncontrolled Component mein use hota hai.
- Input ko initial value deta hai.
- Baad mein DOM input ki current value manage karta hai.


======================================================
4. REAL-WORLD EXAMPLE
======================================================

Controlled Component:
- Login form
- Signup form
- Search bar
- Live form validation
- Dynamic filters
- Multi-step forms

Uncontrolled Component:
- Simple contact form
- Feedback form
- Enquiry form
- File upload
- Aise forms jahan submit hone par data read karna ho.


======================================================
5. FINAL RULE: KAB KYA USE KAREIN?
======================================================

Agar input ki value React State se control karni hai:
USE value + onChange

Agar input ko sirf initial value deni hai aur
current value DOM se manage karwani hai:
USE defaultValue

YAAD RAKHO:

value        = React controls current value
defaultValue = Initial value only; DOM manages current value
========================================================
*/
