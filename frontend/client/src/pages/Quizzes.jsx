import { useEffect, useState } from 'react';
import { apiFetch } from '../utils/auth';

const subjects = ['JavaScript', 'React'];

function Quizzes() {
  const [subject, setSubject] = useState('JavaScript');
  const [quizzes, setQuizzes] = useState([]);
  const [activeQuiz, setActiveQuiz] = useState(null);
  const [answers, setAnswers] = useState({});
  const [result, setResult] = useState(null);

  const load = async () => {
    const data = await apiFetch(`/quizzes/${subject}`);
    setQuizzes(data || []);
  };

  useEffect(() => { load(); }, [subject]);

  const startQuiz = (quiz) => {
    setActiveQuiz(quiz);
    setAnswers({});
    setResult(null);
  };

  const submit = async () => {
    const answerArray = activeQuiz.questions.map((question) => ({ questionId: question._id, answer: answers[question._id] || '' }));
    const res = await apiFetch(`/quizzes/${activeQuiz._id}/submit`, { method: 'POST', body: { answers: answerArray } });
    setResult(res);
  };

  return (
    <div className="px-6 py-8">
      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold">Quizzes</h1>
          <p className="text-slate-400">Test your knowledge with weekly MCQs.</p>
        </div>
      </div>
      <div className="grid gap-6 xl:grid-cols-[0.9fr_0.7fr]">
        <div className="rounded-3xl border border-slate-800 bg-slate-900 p-6">
          <div className="mb-4 flex flex-wrap items-center gap-3">
            <span className="text-slate-400">Subject</span>
            <select value={subject} onChange={(e) => setSubject(e.target.value)} className="rounded-2xl bg-slate-950 px-4 py-3">
              {subjects.map((sub) => <option key={sub}>{sub}</option>)}
            </select>
          </div>
          <div className="space-y-4">
            {quizzes.map((quiz) => (
              <div key={quiz._id} className="rounded-3xl border border-slate-800 bg-slate-950 p-4 flex items-center justify-between">
                <div>
                  <h2 className="text-lg font-semibold">{quiz.title}</h2>
                  <p className="text-slate-400 text-sm">{quiz.questions.length} questions</p>
                </div>
                <button onClick={() => startQuiz(quiz)} className="rounded-2xl bg-brand px-4 py-3 text-white hover:bg-indigo-500">Start</button>
              </div>
            ))}
          </div>
        </div>
        <div className="rounded-3xl border border-slate-800 bg-slate-900 p-6">
          {activeQuiz ? (
            <div>
              <h2 className="text-xl font-semibold mb-4">{activeQuiz.title}</h2>
              <div className="space-y-5">
                {activeQuiz.questions.map((question, index) => (
                  <div key={question._id} className="rounded-3xl border border-slate-800 bg-slate-950 p-4">
                    <p className="font-medium">{index + 1}. {question.question}</p>
                    <div className="mt-3 space-y-2">
                      {question.options.map((option) => (
                        <label key={option} className="flex items-center gap-3 text-sm text-slate-200">
                          <input
                            type="radio"
                            name={question._id}
                            value={option}
                            checked={answers[question._id] === option}
                            onChange={(e) => setAnswers({ ...answers, [question._id]: e.target.value })}
                          />
                          {option}
                        </label>
                      ))}
                    </div>
                  </div>
                ))}
                <button onClick={submit} className="w-full rounded-2xl bg-brand px-4 py-3 text-white hover:bg-indigo-500">Submit Quiz</button>
              </div>
            </div>
          ) : (
            <div className="text-slate-400">Select a quiz to start. Results will show after submission.</div>
          )}
          {result && (
            <div className="mt-6 rounded-3xl border border-slate-800 bg-slate-950 p-4">
              <h3 className="text-lg font-semibold">Result</h3>
              <p className="mt-2 text-slate-200">Score: {result.score}%</p>
              <p className="text-slate-400">Correct: {result.correctCount} / {result.total}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Quizzes;
