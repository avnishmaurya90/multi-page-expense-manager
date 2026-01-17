import { Routes, Route, useNavigate } from 'react-router-dom';
import './App.css';
import Dashboard from './components/Dashboard';
import AddExpense from './components/AddExpense';
import ExpenseList from './components/ExpenseList';
import Settings from './components/Settings';
import { useEffect, useState } from 'react';
import LayOut from './components/LayOut';
import EditExpense from './components/EditExpense';
import NotFound from './components/NotFound';

function App() {
  const [expenses, setExpenses] = useState(() => {
    const saved = localStorage.getItem("expenses");
    return saved ? JSON.parse(saved) : [];
  });
const [budget, setBudget] = useState(() => {
  const saved = localStorage.getItem("budget");
  return saved ? Number(saved) : 0;
});
  const navigate = useNavigate()
  const expenseHandler = (title, amount, category, date) => {
    if (!budget || budget <= 0) {
      alert("Please enter a valid budget");
      navigate('/settings');
    }
    setExpenses((prevExp) => {
      return [...prevExp, { title, amount: Number(amount), category, date, id: Math.random.apply().toString() }]
    })

  }
  useEffect(() => {
    localStorage.setItem('expenses', JSON.stringify(expenses));
  }, [expenses]);
  useEffect(()=>{
    localStorage.setItem('budget', budget)
  },[budget])
  useEffect(() => {
    const saveData = localStorage.getItem('expenses');
    if (saveData) {
      setExpenses(JSON.parse(saveData));
    }
  }, [])

  useEffect(()=>{
    const timer = setTimeout(()=> {
      localStorage.removeItem('expenses');
      localStorage.removeItem('budget');

    },10000)
    return ()=> clearTimeout(timer)
  },[])
  const deleteExpHandler = (id) => {
    setExpenses((prevExp) => {
      return prevExp.filter(exp => exp.id !== id);
    })
  }

  const budgetHandler = (val) => {
    setBudget(Number(val));
  };
  const updateExpenseHandler = (id, updateData) => {
    setExpenses(prev =>
      prev.map(exp =>
        exp.id === id ? { ...exp, ...updateData } : exp
      )
    )
  }
  return (
    <>
      <LayOut />
      <Routes>
        <Route path='/' element={<Dashboard budget={budget} expenList={expenses} />} />
        <Route path='/add' element={<AddExpense addExpense={expenseHandler} />} />
        <Route path='/expenses' element={<ExpenseList expList={expenses} deleteHandler={deleteExpHandler} />} />
        <Route path='/expenses/:id' element={<EditExpense expenses={expenses} updateHandler={updateExpenseHandler} />} />
        <Route path='/settings' element={<Settings addbudget={budgetHandler} />} />
        <Route path='*' element={<NotFound />} />
      </Routes>
    </>

  );
}

export default App;
