
export default function FilterButtons({filterHandler, filter}) {
  return (
    <div className='filterbuttons'>
        <button className={filter === 'all' ? "activeBtn" : undefined} onClick={()=> filterHandler('all')}>All</button>
        <button className={filter === 'active' ? "activeBtn" : undefined} onClick={()=> filterHandler('active')}>Active</button>
        <button className={filter === 'completed' ? "activeBtn" : undefined} onClick={()=> filterHandler('completed')}>Completed</button>
    </div>
  )
}
