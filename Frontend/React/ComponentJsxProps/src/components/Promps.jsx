/*
  ============================================
  REACT PROPS (PROPERTIES)
  ============================================

  Props ka full form Properties hai.

  React mein Props ka use Parent Component se
  Child Component tak data bhejne ke liye hota hai.

  Data flow:
  Parent Component  --->  Child Component

  Props read-only hote hain. Child Component
  inhe directly modify nahi kar sakta.
*/

// Promps ek Functional Component hai.

// prop ek parameter hai jisme Parent Component
// se bheja gaya saara Props data receive hota hai.

// const Promps = (props) => {
//   return (
//     <>
//       {/*
//         React Fragment:
//         Multiple JSX elements ko group karta hai.
//         Ye actual DOM mein extra HTML element create nahi karta.
//       */}

//       <div className="max-w-sm bg-white border border-gray-200 rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300 m-4 overflow-hidden">
//         {/* Card Header: Name aur Roll Number */}
//         <div className="bg-slate-800 px-5 py-4 flex items-center justify-between">
//           <h3 className="text-lg font-bold text-white tracking-wide">
//             {props.name}
//           </h3>
//           <span className="bg-indigo-500 text-white text-xs font-semibold px-2.5 py-1 rounded-full">
//             Roll: {props.roll}
//           </span>
//         </div>

//         {/* Card Body: Email aur City */}
//         <div className="p-5 space-y-3 text-sm text-gray-600">
//           <div className="flex items-center justify-between border-b border-gray-100 pb-2">
//             <span className="font-semibold text-gray-700">Email:</span>
//             <span className="text-gray-600 truncate ml-2">{props.email}</span>
//           </div>

//           <div className="flex items-center justify-between">
//             <span className="font-semibold text-gray-700">City:</span>
//             <span className="bg-gray-100 text-gray-800 font-medium px-2.5 py-0.5 rounded">
//               {props.city}
//             </span>
//           </div>
//         </div>
//       </div>
//     </>
//   );
// };

// // Default Export:
// // Is component ko doosri file mein import karke use kar sakte hain.
// export default Promps;

//object destruchring
const Promps = ({name,roll,email,city}) => {
  // Props object ko destructure karne se name, roll, email aur city seedhe available ho jaate hain.
  return (
    <>
      {/*
        React Fragment:
        Multiple JSX elements ko group karta hai.
        Ye actual DOM mein extra HTML element create nahi karta.
      */}

      {/* Tailwind ke max-width, border, shadow, spacing aur hover classes student card ki visual design banati hain. */}
      <div className="max-w-sm bg-white border border-gray-200 rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300 m-4 overflow-hidden">
        {/* Card Header: Name aur Roll Number */}
        {/* JSX curly braces ke andar variables ko read aur render kiya gaya hai. */}
        <div className="bg-slate-800 px-5 py-4 flex items-center justify-between">
          <h3 className="text-lg font-bold text-white tracking-wide">
            {name}
          </h3>
          <span className="bg-indigo-500 text-white text-xs font-semibold px-2.5 py-1 rounded-full">
            Roll: {roll}
          </span>
        </div>

        {/* Card Body: Email aur City */}
        <div className="p-5 space-y-3 text-sm text-gray-600">
          <div className="flex items-center justify-between border-b border-gray-100 pb-2">
            <span className="font-semibold text-gray-700">Email:</span>
            <span className="text-gray-600 truncate ml-2">{email}</span>
          </div>

          <div className="flex items-center justify-between">
            <span className="font-semibold text-gray-700">City:</span>
            <span className="bg-gray-100 text-gray-800 font-medium px-2.5 py-0.5 rounded">
              {city}
            </span>
          </div>
        </div>
      </div>
    </>
  );
};

// Default Export:
// Is component ko doosri file mein import karke use kar sakte hain.
export default Promps;
