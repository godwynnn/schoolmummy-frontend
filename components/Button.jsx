
function Button({text, backgroundColor, hoverBackgroundColor, textColor,icon ,className, onClick}) {
  return (
    <button onClick={()=>onClick?.()} className={`${className} ${backgroundColor} hover:${hoverBackgroundColor}  hover:bg-blue-800 text-sm flex-1 h-10 flex-row flex 
    ${textColor} py-2 px-10 rounded-lg justify-center items-center`}>{text}
      {icon && <span className="ml-2">{icon}</span> }
    </button> 
  )
}

export default Button