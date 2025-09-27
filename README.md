1.What is JSX, and why is it used?
Ans: JSX is kind of like HTML inside JavaScript. It’s not really HTML, but it looks like it, and it lets us write UI stuff in a way that feels natural. Instead of using a bunch of createElement() calls, we can just type out what the UI should look like, and React figures it out behind the scenes. It's used because... well, it just makes building interfaces in React easier and cleaner. Less messy, more readable.
2.What is the difference between State and Props?
Ans: Props is like the stuff we pass into a function – they're inputs. A parent component gives props to a child, and the child just uses them. It doesn't change them.
State, on the other hand, is like internal memory – it's stuff a component keeps track of and can update on its own. So if something changes in your component (like a button being clicked), we'd usually update the state.
What is the useState hook, and how does it work?
Ans: useState is this thing React gives us so that a component can remember things. we give it an initial value, and it gives us back a pair(the current value and a function to change it).

How can you share state between components in React?
Ans: Ehh, there are a few ways. The most basic way is to lift the state up to a common parent and pass it down as props. That way, multiple components can use or update the same piece of state. 
How is event handling done in React?
Ans: Pretty similar to regular JavaScript, but there is slight different. We attach event handlers like onClick, onChange, etc.React takes care of the actual event wiring under the hood. You just write functions and attach them like props.