import "./index.css";

// import client.js
//      FROM:
//          node_modules/react-dom/client (it was installed from Node Pacakage Manager
//          when we did npm create vite@latest and npm install)
//          ./client automatically/secretly routes to client.js
//       HOW:
//          iniside node_modules/react-dom/package.json the hidden config file package.json has an export map written
//              "exports": {
//               "./client": "./client.js"
//              }
//      FOR:
//          injecting the React code to into standard HTML page.
import ReactDOM from "react-dom/client";
// Starts with a dot/slash (./src/App):local file you wrote in your project folder.
// Starts with plain text (react-dom/client): Instantly jump into the node_modules folder and look there.

import emailjs from "@emailjs/browser";

// Initialize globally at the root of your app

import App from "./App";

//(documentdocument.getElementById("root")):
//      <!— Inside your index.html —>
//      <body>
//        <!-- 1. The Target element React is searching for -->
//        <div id="root"></div>

//        <!-- 2. The script tag that pulls in your main.jsx file -->
//        <script type="module" src="/src/main.jsx"></script>
//      </body>
ReactDOM.createRoot(document.getElementById("root")).render(<App />);
// ReactDOM.createRoot:
//    Using client Renderer(ReactDOM) take complete management control(.createRoot) over this HTML div element.
//    Special background manager is created called React Root.
// .render(<App />):
//      take main react component <App /> and physically paint it in the "root" <div>.

// DEFINITION OF MODULE:
// A single Javascript or JSX file.
// independent file that do one specific job (but is part of a larger file).
// One file = One module.
// A file named button.jsx is module.
// A file named Navbar.jsx is module.
// A file named userService.jsx is module.
//     Variables, functions, or components created inside that file are private. They cannot be seen or used
// by other part of your apps unless explicitly used through "export" and "import" keywords to share them.

// The Universal Definition of a Module:
//   It is a directory (a folder) containing dozens, sometimes hundreds, of interconnected
//      - JavaScript files,
//      - code configurations,
//      - CSS files,
//      - and metadata
// that is presented as a single entity which provide a clean toolset for the outisde world to use.
// Whether a single.jsx/ a massive node_modules folder/ an isolated .module.css stylesheet
// they all share three strict rules that make them modules:
//  Encapsulation:
//      Everything inside them is hidden and private by default.
//  Explicit Sharing:
//      They must choose what they reveal to the outside world using exports.
//  Immutability from the outside:
//      Other files can use them, but they cannot reach inside and rewrite their internal source code.

emailjs.init(import.meta.env.VITE_APP_EMAILJS_PUBLIC_KEY);
