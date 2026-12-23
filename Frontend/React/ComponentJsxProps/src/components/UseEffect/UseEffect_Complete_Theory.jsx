
/*
===========================================================
       REACT SIDE EFFECT + useEffect + CLEANUP
                  COMPLETE THEORY NOTES
===========================================================


===========================================================
1. REACT COMPONENT LIFECYCLE
===========================================================

DEFINITION:

React Component Lifecycle ka matlab hai component ki
poori journey, yani component kab create hota hai,
kab update hota hai aur kab UI se remove hota hai.

React Component Lifecycle ke 3 main phases hote hain:

1. MOUNTING PHASE
2. UPDATING PHASE
3. UNMOUNTING PHASE


-------------------------
1. MOUNTING PHASE
-------------------------

DEFINITION:

Jab React component pehli baar browser ke UI (DOM) par
appear hota hai, use Mounting kehte hain.

Simple Example:

- User website open karta hai.
- React component create karta hai.
- Component ka UI screen par show hota hai.

IMPORTANT:

- Component first time render hota hai.
- React DOM mein required changes commit karta hai.
- useEffect ka setup function commit ke baad execute hota hai.


-------------------------
2. UPDATING PHASE
-------------------------

DEFINITION:

Jab component ki State ya Props change hoti hain,
React component ko dobara render karta hai.
Is process ko Updating kehte hain.

Common Reasons:

- useState se state update hona.
- Parent component se new props milna.
- Context value change hona.

IMPORTANT:

- Component dobara render hota hai.
- React UI ko update karta hai.
- Dependency change hone par useEffect dobara execute
  ho sakta hai.


-------------------------
3. UNMOUNTING PHASE
-------------------------

DEFINITION:

Jab React kisi component ko UI se completely remove
kar deta hai, use Unmounting kehte hain.

Simple Example:

- User Timer component ko hide karta hai.
- React Timer component ko UI se remove karta hai.
- Uske useEffect ka cleanup execute hota hai.

IMPORTANT:

Unmounting ke samay cleanup function execute hota hai,
agar effect ne cleanup return kiya ho.



===========================================================
2. SIDE EFFECT IN REACT
===========================================================

DEFINITION:

Side Effect ek aisa operation hai jo component ke normal
rendering process ke bahar kisi external system ke saath
interaction karta hai ya external work perform karta hai.

Simple Language:

Component ka main kaam UI banana hai.

Lekin jab component ko API se data lana ho, timer chalana
ho ya browser ke kisi external feature ke saath kaam
karna ho, toh ye Side Effect ke examples hain.


-------------------------
COMMON EXAMPLES OF SIDE EFFECT
-------------------------

1. API CALLING

- Fetch API use karna.
- Axios se server se data lana.
- Backend se products, users ya orders fetch karna.

2. TIMER

- setInterval()
- setTimeout()
- Digital Clock.
- Countdown Timer.

3. EVENT LISTENERS

- Window resize event.
- Scroll event.
- Keyboard event.
- Mouse event.

4. DOM MANIPULATION

- Browser DOM ke saath interaction.
- External DOM elements ko manage karna.

5. BROWSER STORAGE

- localStorage.
- sessionStorage.

6. SUBSCRIPTIONS

- WebSocket connection.
- Real-time notifications.
- External data subscriptions.


-------------------------
SIDE EFFECT KI ZAROORAT KYUN?
-------------------------

React component ka primary responsibility UI render karna
hai, lekin real-world applications mein UI ke alawa bhi
bahut saare operations perform karne padte hain.

Examples:

- Login ke baad user details fetch karna.
- E-commerce website par products lana.
- Chat application mein messages receive karna.
- Timer start aur stop karna.
- Browser events ko listen karna.

In operations ko properly manage karne ke liye
useEffect ka use kiya jata hai.



===========================================================
3. INFINITE RE-RENDERING PROBLEM
===========================================================

DEFINITION:

Infinite Re-rendering ek aisi situation hai jisme component
baar-baar render hota rehta hai kyunki rendering ke andar
state update ho rahi hoti hai.

REASON:

1. Component render hota hai.
2. Component ke andar API call execute hoti hai.
3. API response receive hota hai.
4. Response ke baad state update hoti hai.
5. State update hone se component re-render hota hai.
6. Re-render hone par component body dobara execute hoti hai.
7. API call dobara execute hoti hai.
8. State dobara update hoti hai.

RESULT:

Ye process continuously repeat ho sakta hai.

PROBLEMS:

- Unnecessary API requests.
- Unnecessary component renders.
- Server par extra load.
- Poor application performance.
- Browser slow ya unresponsive ho sakta hai.

SOLUTION:

Side Effects ko component body mein directly execute
karne ke bajaye properly useEffect ke andar manage karna.

IMPORTANT:

Har state update infinite loop create nahi karti.

Infinite loop tab banta hai jab render ke saath aisa
state update cycle repeatedly trigger hota rahe.



===========================================================
4. useEffect HOOK
===========================================================

DEFINITION:

useEffect React ka ek built-in Hook hai jo functional
components mein Side Effects ko manage karne ke liye
use kiya jata hai.

Simple Language:

useEffect React ko batata hai ki component ke UI update
hone ke baad external system ke saath kya kaam karna hai.

COMMON USES:

1. API fetching.
2. Timer start karna.
3. Event listeners add karna.
4. Subscriptions manage karna.
5. Browser APIs ke saath synchronize karna.
6. External systems ko synchronize karna.

IMPORTANT:

useEffect rendering ke baad commit phase mein execute hota
hai. Ye React ke render function ka replacement nahi hai.


-------------------------
useEffect KE THREE PARTS
-------------------------

useEffect ko samajhne ke liye 3 concepts important hain:

1. Effect Callback Function.
2. Dependency Array.
3. Cleanup Function.


-------------------------
1. EFFECT CALLBACK FUNCTION
-------------------------

DEFINITION:

Callback Function ke andar hum apna Side Effect logic
likhte hain.

Examples:

- API call.
- Timer start.
- Event listener register.
- External system synchronize.


-------------------------
2. DEPENDENCY ARRAY
-------------------------

DEFINITION:

Dependency Array ek array hota hai jisme hum un reactive
values ko specify karte hain jin par Effect depend karta hai.

Reactive Values:

- Props.
- State.
- Component ke andar declared variables aur functions
  jo effect ke andar use hote hain.

React dependencies ki previous aur current values ko
Object.is comparison se compare karta hai.

Dependency change hone par previous cleanup execute hota
hai aur uske baad new effect execute hota hai.



===========================================================
5. useEffect KE THREE CASES
===========================================================


-------------------------
CASE 1: WITHOUT DEPENDENCY ARRAY
-------------------------

DEFINITION:

Jab useEffect mein dependency array provide nahi karte,
toh Effect har committed render ke baad execute hota hai.

EXECUTION:

- First render ke baad.
- Har subsequent render ke baad.

USE CASE:

Jab kisi external system ko har committed render ke
baad synchronize karna ho.

WARNING:

Agar Effect ke andar bina condition ke state update
karoge, toh infinite rendering loop ho sakta hai.


-------------------------
CASE 2: EMPTY DEPENDENCY ARRAY
-------------------------

DEFINITION:

Jab useEffect mein empty dependency array provide karte
hain, toh Effect initial mount ke baad execute hota hai.

EXECUTION:

- Component mount hota hai.
- Effect execute hota hai.
- Normal production lifecycle mein dependency change
  hone ki wajah se Effect dobara execute nahi hota.

IMPORTANT:

Agar component unmount hokar dobara mount hota hai,
toh Effect dobara execute hoga.

COMMON USE CASE:

- Initial data fetching.
- Component initialization.
- Initial external system synchronization.

IMPORTANT STRICT MODE NOTE:

React StrictMode development mode mein extra
setup-cleanup-setup cycle execute kar sakta hai.

Isliye development console mein Effect ek se zyada
baar execute hota hua dikh sakta hai.


-------------------------
CASE 3: WITH DEPENDENCY ARRAY
-------------------------

DEFINITION:

Jab useEffect mein dependencies provide karte hain,
toh Effect initial mount ke baad aur dependencies ki
value change hone par execute hota hai.

EXECUTION:

1. Component first time mount hota hai.
2. Effect execute hota hai.
3. Dependency ki value change hoti hai.
4. Previous cleanup execute hota hai.
5. New Effect execute hota hai.

EXAMPLE:

Agar dependency name hai:

- Initial name empty hai.
- User Sakir type karta hai.
- Name ki value change hoti hai.
- Effect dobara execute hota hai.

COMMON USE CASE:

- Search functionality.
- Username ke basis par data fetch karna.
- Selected product ke basis par details fetch karna.
- Selected category ke basis par products filter/fetch
  karna.

IMPORTANT:

Dependency Array mein wahi reactive values include
karni chahiye jinhe Effect use karta hai.



===========================================================
6. CLEANUP FUNCTION IN REACT
===========================================================

DEFINITION:

Cleanup Function ek function hai jo useEffect ke andar
return kiya jata hai.

Iska main purpose previous Effect ke dwara create kiye
gaye resources ya external connections ko clean karna hai.

Simple Language:

Jab hum koi kaam start karte hain, toh us kaam ko
properly stop karna bhi zaroori hota hai.

Example:

- Timer start kiya toh timer stop karna.
- Event listener add kiya toh remove karna.
- Subscription start ki toh unsubscribe karna.
- Connection create kiya toh disconnect karna.

In sabhi operations ko manage karne ke liye Cleanup
Function use hota hai.


-------------------------
CLEANUP FUNCTION KYUN USE KARTE HAIN?
-------------------------

1. MEMORY LEAKS KE RISK KO KAM KARNE KE LIYE.

2. UNNECESSARY BACKGROUND OPERATIONS STOP KARNE KE LIYE.

3. EVENT LISTENERS REMOVE KARNE KE LIYE.

4. OLD SUBSCRIPTIONS KO CLOSE KARNE KE LIYE.

5. OLD TIMER KO STOP KARNE KE LIYE.

6. EXTERNAL CONNECTIONS KO PROPERLY CLEAN KARNE KE LIYE.


-------------------------
CLEANUP FUNCTION KAB EXECUTE HOTA HAI?
-------------------------

CLEANUP KE TWO MAIN CASES HAIN:

CASE 1: DEPENDENCY CHANGE

- Previous Effect execute ho chuka hai.
- Dependency ki value change hoti hai.
- Previous Effect ka cleanup execute hota hai.
- New Effect execute hota hai.

CASE 2: COMPONENT UNMOUNT

- Component UI se remove hota hai.
- Us Effect ka cleanup execute hota hai.

IMPORTANT:

Cleanup initial Effect setup se pehle execute nahi hota.

Lekin React StrictMode development mein extra
setup-cleanup-setup cycle perform karta hai.


-------------------------
CLEANUP FUNCTION KA EXECUTION ORDER
-------------------------

Maan lo Effect name par depend karta hai.

Initial Render:

1. Effect execute.
2. Name ki initial value read hoti hai.

Name Change:

3. Previous cleanup execute.
4. Previous Effect ka resource clean hota hai.
5. New Effect execute.
6. New name ki value read hoti hai.

Component Unmount:

7. Last cleanup execute.
8. Effect ke resources release hote hain.


===========================================================
7. setInterval() IN JAVASCRIPT
===========================================================

DEFINITION:

setInterval() JavaScript ka built-in timer function hai.

Ye kisi function ko specified time interval ke baad
baar-baar execute karta hai.

EXAMPLE USE CASES:

- Digital Clock.
- Countdown Timer.
- Live Dashboard.
- Repeated polling.
- Periodic background tasks.

IMPORTANT:

setInterval() milliseconds mein interval accept karta hai.

TIME CONVERSION:

- 1000 milliseconds = 1 second.
- 2000 milliseconds = 2 seconds.
- 5000 milliseconds = 5 seconds.

setInterval() ek interval ID return karta hai.

Isi ID ki help se hum baad mein us interval ko stop
kar sakte hain.


-------------------------
setInterval() KI PROBLEM
-------------------------

Agar component ke andar timer start kiya jaye aur
component re-render ya unmount hone par timer ko stop
na kiya jaye, toh multiple timers ya unnecessary
background execution ho sakta hai.

ISKA SOLUTION:

Timer ko useEffect ke andar manage karna aur cleanup
function ke andar stop karna.



===========================================================
8. clearInterval() IN JAVASCRIPT
===========================================================

DEFINITION:

clearInterval() JavaScript ka built-in function hai.

Iska use setInterval() ke through start kiye gaye
repeating timer ko stop karne ke liye hota hai.

IMPORTANT:

- setInterval() timer start karta hai.
- setInterval() ek ID return karta hai.
- clearInterval() us ID ko accept karta hai.
- clearInterval() timer ko stop kar deta hai.

WHY USE IT IN REACT?

Jab Timer component unmount hota hai, toh uska running
timer bhi stop hona chahiye.

Agar timer stop nahi kiya gaya toh unnecessary
background work continue ho sakta hai.

BEST PRACTICE:

setInterval() ko useEffect mein start karo aur
clearInterval() ko cleanup function mein execute karo.



===========================================================
9. REACT MEIN API FETCHING
===========================================================

DEFINITION:

API Fetching ka matlab hai kisi external server ya
backend se data request karna aur response receive karna.

React mein API fetching ke liye common options:

1. Fetch API.
2. Axios.

FETCH API PROCESS:

STEP 1:

Server ko HTTP request bhejna.

STEP 2:

Server se response receive karna.

STEP 3:

Response ko JSON format mein convert karna.

STEP 4:

Received data ko React state mein store karna.

STEP 5:

State update hone par React UI ko update karta hai.


-------------------------
WHY USE useEffect FOR API FETCHING?
-------------------------

Agar API call component body mein directly likhenge,
toh har render par API request execute ho sakti hai.

Agar API response state update karta hai, toh additional
renders aur repeated requests ho sakti hain.

useEffect API request ko controlled lifecycle ke saath
manage karne mein help karta hai.

IMPORTANT:

useEffect khud API call nahi karta.

Hum uske andar fetch ya Axios jaise tools ka use
karke API request perform karte hain.


-------------------------
API FETCHING MEIN COMMON MISTAKES
-------------------------

1. API call component body mein directly likhna.

2. Unnecessary dependencies provide karna.

3. Incorrect dependency array use karna.

4. Error handling na karna.

5. Loading state manage na karna.

6. Duplicate API requests create karna.

7. Component unmount hone ke baad stale response
   ko handle na karna.

8. API response ko galat state variable mein store karna.


===========================================================
10. useEffect VS SIDE EFFECT VS CLEANUP
===========================================================

SIDE EFFECT:

External system ke saath interaction ya external work.

useEffect:

React Hook jo Effect ko component lifecycle ke saath
synchronize karne mein help karta hai.

CLEANUP FUNCTION:

Effect ke dwara create kiye gaye resources ko clean
karne wala function.

setInterval:

Repeated timer start karne wala JavaScript function.

clearInterval:

Running interval ko stop karne wala JavaScript function.


===========================================================
11. REAL-WORLD EXAMPLES
===========================================================

1. E-COMMERCE WEBSITE

- Component mount hone par products fetch karna.
- Category change hone par new products fetch karna.
- Previous request ko cancel ya ignore karna.

2. CHAT APPLICATION

- Messages receive karne ke liye subscription.
- Component unmount hone par subscription close karna.

3. DIGITAL CLOCK

- setInterval se time update karna.
- Cleanup mein clearInterval use karna.

4. SEARCH APPLICATION

- User ke input change hone par search request.
- Previous request cancel karna ya stale result ignore karna.

5. RESPONSIVE APPLICATION

- Window resize event listen karna.
- Component unmount hone par event listener remove karna.


===========================================================
12. IMPORTANT INTERVIEW DIFFERENCES
===========================================================

1. RENDER VS SIDE EFFECT

Render:
Component ka UI calculate karna.

Side Effect:
External system ke saath interaction karna.

2. useEffect VS useState

useState:
Component mein state manage karta hai.

useEffect:
External systems ke saath synchronization manage karta hai.

3. MOUNTING VS UNMOUNTING

Mounting:
Component UI mein appear hota hai.

Unmounting:
Component UI se remove hota hai.

4. setInterval VS clearInterval

setInterval:
Repeating timer start karta hai.

clearInterval:
Repeating timer stop karta hai.

5. EFFECT VS CLEANUP

Effect:
External operation start ya synchronize karta hai.

Cleanup:
Previous operation ko clean ya stop karta hai.


===========================================================
13. IMPORTANT RULES TO REMEMBER
===========================================================

1. React Hooks ko component ke top level par call karo.

2. Hooks ko conditions, loops ya nested functions ke
   andar call mat karo.

3. useEffect ka dependency array correctly maintain karo.

4. Effect mein use hone wali reactive dependencies
   ko include karo.

5. Timer ko cleanup ke bina chhodna nahi chahiye.

6. Event listeners ko properly remove karo.

7. Subscriptions ko properly unsubscribe karo.

8. API requests ke stale responses ko handle karo.

9. State updates ko unnecessarily repeat mat karo.

10. StrictMode development behavior ko samjho.


===========================================================
14. COMPLETE CONCEPT SUMMARY
===========================================================

SIDE EFFECT:

External system ke saath interaction.

INFINITE RE-RENDERING:

Render ke andar state update se repeated render cycle.

useEffect:

Side Effects ko manage aur synchronize karne wala Hook.

DEPENDENCY ARRAY:

Effect ki reactive dependencies define karta hai.

EMPTY DEPENDENCY ARRAY:

Effect initial mount ke baad execute hota hai.

NO DEPENDENCY ARRAY:

Effect har committed render ke baad execute hota hai.

DEPENDENCY CHANGE:

Previous cleanup ke baad new Effect execute hota hai.

CLEANUP FUNCTION:

Previous Effect ke resources ko clean karta hai.

setInterval:

Repeated timer start karta hai.

clearInterval:

Repeated timer stop karta hai.

MOUNTING:

Component UI par appear hota hai.

UPDATING:

Component state ya props change hone par update hota hai.

UNMOUNTING:

Component UI se remove hota hai.


===========================================================
                 END OF NOTES
===========================================================
*/
