import React from "react";

// STEP 1: Define the type of props
interface GreetingProps {
  name: string;
}

// STEP 2: Type the functional component
const Greeting: React.FC<GreetingProps> = ({ name }) => {
  return <div>Hello, {name}!</div>;
};

export default Greeting;
