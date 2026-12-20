
import React from 'react'
import { useState } from 'react'

// Todo ek React Component hai.
// Component ko ek chhoti machine samjho jo UI banati hai.
// Is component ke andar hum Todo App ka poora logic likhenge.
const Todo = () => {

    // PEHLE HUM NORMAL VARIABLE USE KAR RAHE THE:
    // let value = ""

    // Lekin normal variable mein problem thi:
    // Jab React component re-render hota tha,
    // toh value dobara empty ho jaati thi.
    //
    // Isliye ab hum useState use kar rahe hain.

    // useState React ka Hook hai.
    // Hook ka matlab: React ke special features use karne ka function.

    // value = input box mein user jo text likhega.
    // setValue = value ko update karne ka function.
    // useState("") = shuru mein value empty string hogi.
    let [value,setValue]=useState("")

    // todos = hamari Todo list.
    // setTodos = Todo list ko update karne ka function.
    // useState([]) = shuru mein empty array hogi.
    //
    // Example:
    // todos = []
    // Baad mein todos = ["day1", "day2"]
    let [todos,setTodos]=useState([])
   
    // Ye function tab chalega jab input box mein
    // user kuch type karega ya text change karega.
    function printValue(e){

        // e ka matlab Event Object.
        // Browser hume batata hai ki user ne kya action kiya.

        // console.log(e.target)
        // KYA HAI:
        // target batata hai ki event kis HTML element par hua.
        //
        // ABHI KYUN USE NAHI KAR RAHE:
        // Hume poora HTML element dekhne ki zarurat nahi hai.
        // Hume sirf input ke andar likha hua text chahiye.

        // console.log(e.currentTarget)
        // KYA HAI:
        // currentTarget batata hai ki jis element par
        // event handler lagaya gaya hai, woh kaunsa element hai.
        //
        // target aur currentTarget alag ho sakte hain.
        //
        // ABHI KYUN USE NAHI KAR RAHE:
        // Hume input ka current element nahi,
        // balki uske andar ki value chahiye.

        // console.log(e.target.value)
        // KYA HAI:
        // e.target = input element.
        // .value = input ke andar likha hua text.
        //
        // Example:
        // Agar user Sakir likhega,
        // toh e.target.value = "Sakir" milega.
        //
        // ABHI KYUN COMMENT HAI:
        // Hum isi value ko neeche setValue() mein use kar rahe hain.
        // Console mein print karne ki zarurat nahi hai.

        // value=e.target.value
        // PEHLE HUM AISA KAR RAHE THE.
        //
        // Ismein normal variable ki value change hoti thi.
        // Lekin React ko normal variable change hone par
        // re-render karne ka pata nahi chalta.
        //
        // Isliye ab setValue() use kar rahe hain.

        // setValue() React State ko update karta hai.
        // e.target.value input ka latest text deta hai.
        //
        // Example:
        // User ne "Learn React" likha.
        // setValue("Learn React") execute hoga.
        // Ab value = "Learn React" ho jayegi.
        setValue(e.target.value)
    }

    // Ye function tab execute hoga jab user Add button click karega.
    // Form submit hone par React event object e is function ko deta hai.
    function addTodo(e){

        // preventDefault() browser ka default form behavior rokta hai.
        //
        // Agar ise nahi lagayenge:
        // Form submit hone par browser page reload kar sakta hai.
        //
        // Hume page reload nahi chahiye.
        // Hume sirf Todo list update karni hai.
        e.preventDefault();

        // todos.push(value)
        // PEHLE HUM YE KARNE KI SOCH RAHE THE.
        //
        // push() array ke end mein naya item add karta hai.
        //
        // Example:
        // todos = ["day1", "day2"]
        // todos.push("day3")
        // Result = ["day1", "day2", "day3"]
        //
        // LEKIN ABHI KYUN USE NAHI KAR RAHE:
        // push() original array ko directly change karta hai.
        // React State ko directly mutate nahi karna chahiye.
        // React ko nayi array deni chahiye.
        // Isliye neeche setTodos() aur spread operator use kar rahe hain.

        // trim() string ke starting aur ending ke extra spaces hatata hai.
        //
        // Example:
        // "   Sakir   ".trim() = "Sakir"
        // "     ".trim() = ""
        //
        // ! ka matlab NOT hota hai.
        //
        // Agar input empty hai ya sirf spaces hain,
        // toh condition true ho jayegi.
        //
        // return ka matlab:
        // Function ko yahin rok do.
        // Empty Todo list mein add nahi hoga.
        if(!value.trim()){
            return;
        }

        // setTodos() hamari Todo list ki State update karta hai.
        //
        // prev ka matlab previous State.
        // Yaani Todo list ki purani value.
        //
        // React hume purani State deta hai,
        // taaki hum uske basis par nayi State bana sakein.
        setTodos((prev)=>{

            // ...prev ko Spread Operator kehte hain.
            //
            // Ye purani array ke saare items ko copy karta hai.
            //
            // value = naya Todo jo user ne input mein likha hai.
            //
            // Example:
            // prev = ["day1", "day2"]
            // value = "day3"
            //
            // [...prev, value]
            // Result = ["day1", "day2", "day3"]
            //
            // Hum purani array ko change nahi kar rahe.
            // Hum ek nayi array bana kar React ko de rahe hain.
            return [...prev,value]
        })

        // Todo add hone ke baad input box ko empty karna hai.
        //
        // setValue("") ka matlab:
        // value State ko empty string bana do.
        //
        // Isse input box bhi clear ho jayega,
        // kyunki input ka value={value} se connection hai.
        setValue("")
    }

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg border border-gray-200 p-6">

        {/* Ye Todo ka heading hai. */}

        <h1 className="text-2xl font-bold text-gray-800 text-center mb-6">Todo</h1>

        {/* FORM LOGIC:
            onSubmit ka matlab:
            Jab form submit hoga toh addTodo function chalega.

            Hum button par alag se onClick nahi laga rahe,
            kyunki form ka onSubmit button click aur Enter
            dono situations mein form submit handle kar sakta hai.
        */}
        <form onSubmit={addTodo} className="flex gap-2 mb-6">

          {/* PEHLE HUM onInput EVENT USE KAR RAHE THE:

              <input type="text" onInput={printValue}/>

              onInput bhi input mein text change hone par chalta hai.
              Iska use karke bhi input ki value read kar sakte hain.

              ABHI KYUN USE NAHI KAR RAHE:
              Humne onChange use kiya hai.
              React ke controlled input mein onChange commonly use hota hai.
              Isliye abhi dono ek saath use karne ki zarurat nahi hai.
          */}

          {/* value={value}:
              Input box ko React State ke saath connect karta hai.

              Agar value = "Sakir" hai,
              toh input box mein Sakir dikhai dega.

              onChange={printValue}:
              Jab user input change karega,
              printValue function execute hoga.

              type="text":
              Input box mein text likhne ke liye.
          */}
          <input 
            value={value} 
            type="text" 
            onChange={printValue} 
            className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 text-gray-700"
          />

          {/* Button ka default type form ke andar submit hota hai.
              Isliye click karne par form ka onSubmit execute hoga.
          */}
          <button className="px-5 py-2 bg-indigo-600 hover:bg-indigo-700 active:scale-95 text-white font-medium rounded-lg transition cursor-pointer">
            Add
          </button>
        </form>

        {/* UL ka matlab Unordered List.
            Iske andar hum saare Todo items dikhayenge.
        */}
        <ul className="space-y-2">
            {
                // map() array ke har item par ek baar kaam karta hai.
                //
                // Example:
                // todos = ["day1", "day2", "day3"]
                //
                // Pehli baar todo = "day1"
                // Dusri baar todo = "day2"
                // Teesri baar todo = "day3"
                //
                // Har baar ek naya li element return hoga.
                todos.map((todo)=>{

                    // return ka matlab:
                    // Jo Todo item mila hai usko UI mein dikhao.
                    //
                    // {todo} JavaScript expression hai.
                    // Iske andar current Todo ka text show hoga.
                    //
                    // NOTE:
                    // Yahan key prop nahi diya gaya hai.
                    // Isliye React console mein unique key ki warning de sakta hai.
                    return (
                      <li className="px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-gray-800 font-medium">
                        {todo}
                      </li>
                    )
                })
            }
        </ul>
      </div>
    </div>
  )
}

// export default ka matlab:
// Is Todo component ko doosri files mein import karke use kar sakte hain.
export default Todo
