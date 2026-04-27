const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Quiz = require('../models/Quiz');
const Resource = require('../models/Resource');

dotenv.config();
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/student-life-companion';

const sampleQuizzes = [
  {
    subject: 'JavaScript',
    title: 'JavaScript Weekly Quiz',
    questions: [
      { question: 'What does DOM stand for?', options: ['Document Object Model', 'Data Object Management', 'Display Object Model', 'Document Order Mapping'], answer: 'Document Object Model' },
      { question: 'Which keyword declares a constant?', options: ['var', 'let', 'const', 'static'], answer: 'const' },
      { question: 'What is a closure?', options: ['Function scope', 'Function that returns itself', 'Function paired with its lexical environment', 'A loop type'], answer: 'Function paired with its lexical environment' },
      { question: 'How do you create an array?', options: ['{}', '[]', '()', '<>'], answer: '[]' },
      { question: 'Which method converts JSON to object?', options: ['JSON.stringify', 'JSON.parse', 'JSON.object', 'JSON.convert'], answer: 'JSON.parse' },
      { question: 'What is event bubbling?', options: ['Capture phase', 'Direct DOM mutation', 'Propagation from child to parent', 'CSS layout flow'], answer: 'Propagation from child to parent' },
      { question: 'Which is a truthy value?', options: ['0', 'null', '""', '"student"'], answer: '"student"' },
      { question: 'What does === compare?', options: ['Value only', 'Type only', 'Value and type', 'Reference only'], answer: 'Value and type' },
      { question: 'Which array method returns a new array?', options: ['forEach', 'map', 'push', 'splice'], answer: 'map' },
      { question: 'How do you write a comment in JS?', options: ['<!-- -->', '//', '##', ';;'], answer: '//' },
    ],
  },
  {
    subject: 'React',
    title: 'React Weekly Quiz',
    questions: [
      { question: 'What hook manages local state?', options: ['useEffect', 'useState', 'useMemo', 'useRef'], answer: 'useState' },
      { question: 'How do you pass data from parent to child?', options: ['Props', 'State', 'Context', 'Refs'], answer: 'Props' },
      { question: 'What is JSX?', options: ['A CSS syntax', 'A JavaScript XML syntax', 'A database query', 'A bundler'], answer: 'A JavaScript XML syntax' },
      { question: 'Which hook runs after render?', options: ['useLayoutEffect', 'useState', 'useReducer', 'useEffect'], answer: 'useEffect' },
      { question: 'What is a key used for?', options: ['Styling elements', 'Unique list identity', 'Handling events', 'Component state'], answer: 'Unique list identity' },
      { question: 'How to create a component?', options: ['function My() {}', 'const My = () => {}', 'class My extends React', 'All of the above'], answer: 'All of the above' },
      { question: 'What does prop drilling mean?', options: ['Passing props through intermediate components', 'A network call', 'Debugging props', 'Rendering HTML'], answer: 'Passing props through intermediate components' },
      { question: 'Which hook is for context?', options: ['useContext', 'useState', 'useCallback', 'useMemo'], answer: 'useContext' },
      { question: 'What is a fragment?', options: ['A CSS module', 'A wrapper without extra DOM', 'A state value', 'A router'], answer: 'A wrapper without extra DOM' },
      { question: 'How do you style inline?', options: ['style={{}}', 'className', 'css', 'styled'], answer: 'style={{}}' },
    ],
  },
];

const sampleResources = [
  {
    subject: 'JavaScript',
    title: 'JavaScript Essentials by Traversy Media',
    url: 'https://www.youtube.com/watch?v=hdI2bqOjy3c',
    description: 'Beginner-friendly JS crash course.',
    tags: ['JavaScript', 'Beginner', 'Crash Course'],
  },
  {
    subject: 'React',
    title: 'React JS Tutorial for Beginners',
    url: 'https://www.youtube.com/watch?v=Ke90Tje7VS0',
    description: 'Official React tutorial walkthrough.',
    tags: ['React', 'Tutorial', 'JSX'],
  },
];

const seed = async () => {
  await mongoose.connect(MONGODB_URI, { useNewUrlParser: true, useUnifiedTopology: true });
  await Quiz.deleteMany({});
  await Resource.deleteMany({});
  await Quiz.create(sampleQuizzes);
  await Resource.create(sampleResources);
  console.log('Seeded quizzes and resources');
  process.exit();
};

seed().catch((error) => {
  console.error(error);
  process.exit(1);
});
