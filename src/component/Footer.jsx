import './Footer.css'

export const Footer = ({totalTodos,completedTodos}) => {
  return (
    <div className='footer'>
        <div> completedTodos is :
            <span>{completedTodos}</span>
        </div>
         <div> Total todos  is :
            <span>{totalTodos}</span>
        </div>
    </div>
  )
}
