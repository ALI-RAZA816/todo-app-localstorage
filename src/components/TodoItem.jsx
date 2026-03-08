import React from 'react'
import { RxCross2 } from "react-icons/rx";
import { MdModeEdit } from "react-icons/md";
import Empty from './Empty';

export default function TodoItem({filterItems, deleteItemHandler, edit, completeTaskHandler}) {
  return (
    <div className='todo-item'>
        {filterItems?.length === 0 ? <Empty/> :<ul>
            {filterItems?.map((item, index) => {
                return <li key={index} className={filterItems.isComplete === true ? "completed" : undefined}>
                <span><input onChange={(event)=>completeTaskHandler(event, index)} style={{marginRight:".5rem"}} type="checkbox" />{item.text}</span><span><MdModeEdit onClick={() => edit(index)}  style={{cursor:"pointer",marginRight:".8rem",color:"royalblue",fontSize:"1.3rem"}} /><RxCross2 onClick={()=>deleteItemHandler(item.id)} style={{cursor:"pointer",marginRight:".8rem",color:"red",fontSize:"1.3rem"}} /></span>
            </li> 
            })}
        </ul>}
    </div>
  )
}
