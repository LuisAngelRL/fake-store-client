import { BrowserRouter, Routes, Route } from 'react-router';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<h1 className='text-3xl font-bold underline'>Home</h1>} />

      </Routes>
    </BrowserRouter>
  )
}