import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
const root = ReactDOM.createRoot(document.getElementById('root'));


const firstParagraph = <p> map() example: </p>;

function NumberList(props) {
  const numbers = props.numbers;
  const listItems = numbers.map((number) =>
    <li key={number.id}>
      {number}
    </li>
  );
  return (
    <ul>{listItems}</ul>
  );
}

const secondParagraph = <p> key usage example: </p>;

function Blog(props) {
  const sidebar = (
    <ul>
      {props.posts.map((post) =>
        <li key={post.id}>
          {post.title}
        </li>
      )}
    </ul>
  );

  const content = props.posts.map((post) =>
    <div key={post.id}>
      <h3> {post.title} </h3>
      <p> {post.content} </p>
    </div>
  );

  return (
    <div>
      {sidebar}
      <hr />
      {content}
    </div>
  )
}


const numbers = [1, 2, 3, 4, 5];
const posts = [
  { id: 1, title: 'How to cook candies', content: 'Greetings. I`m Walther White, and today we will cook blue crystal candies.' },
  { id: 2, title: 'How to sell candies', content: 'Hello again. This time we will learn, how to sell blue crystal candies.' }
];

root.render(
  <>
    {firstParagraph}
    <NumberList numbers={numbers} />
    {secondParagraph}
    <Blog posts={posts} />
  </>
);