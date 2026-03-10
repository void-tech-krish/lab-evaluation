# Understanding Global State Requirements for Authentication

While local state (via `useState`) and lifted state (passing state to a common parent) are sufficient for smaller applications or isolated authentication pages like this experiment, real-world web applications often require **Global State Management** (using tools like Redux, Zustand, React Context API, or Recoil) for authentication.

Here are scenarios where global state is necessary:

## 1. Deeply Nested Component Trees (Prop Drilling)
When creating functional dashboards, user profile settings, or navigation bars, the `user` or `isAuthenticated` state needs to be accessed by components deep down the component tree. Passing this state down manually as props through every intermediate component (prop drilling) becomes unmanageable and verbose. Global state allows any component, regardless of its position in the tree, to directly access and subscribe to the authentication state.

## 2. Protected Routes Across the Application
In larger apps using React Router, multiple routes (pages) must check the authentication status before deciding whether to render the page or redirect the user to a login page. Storing this authentication status globally ensures that the router can easily access the truth of whether a user is logged in, without needing to lift the state to the root router configuration manually.

## 3. Real-time Authentication State Synchronization
When the application needs to handle complex authentication behaviors—such as silent token refreshes, automatic logouts on token expiry, or synchronization of auth state across multiple browser tabs—global state management libraries provide mechanisms and middleware (like Redux Thunks or Redux Saga) to handle these asynchronous side effects cleanly. 

## 4. Derived State for Role-Based Access Control (RBAC)
Enterprise applications often have different user roles (Admin, Editor, Viewer). The UI needs to adapt based on these roles (e.g., hiding an "Edit" button if the user is a Viewer). Global state makes it easier to compute derived state (e.g., `isAdmin`, `canEdit`) that can be consumed instantly by any component across the app to conditionally render UI elements based on the global user profile.
