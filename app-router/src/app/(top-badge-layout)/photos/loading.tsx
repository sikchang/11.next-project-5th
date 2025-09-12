function loading() {
  return (
    <div className='p-2'>
      <ul className='grid grid-cols-2 gap-2 mt-2'>
        {
          Array.from({ length: 8}).map((_,i) => (
            <li key={i} className='p-2 animate-pulse'>
              <div className='w-full h-40 bg-slate-600 rounded mt-2'></div>
              <div className='w-3/4 h-4 bg-slate-600 rounded'></div>
            </li>
          ))
        }
      </ul>
    </div>
  )
}
export default loading
